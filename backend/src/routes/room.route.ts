import { Hono } from "hono";
import axios from "axios";
import { PrismaClient } from "../../generated/prisma/index.js";
import { getAuthUserId } from "../middleware/apiAuth.js";

const room = new Hono();
const prisma = new PrismaClient();

const FINISHED_STATUSES = new Set(["FT", "AET", "PEN"]);
const ALLOWED_REACTIONS = ["\u{1F525}", "\u26BD", "\u{1F631}", "\u{1F602}", "\u{1F44F}", "\u{1F49A}"];
const SYNC_INTERVAL_MS = 30_000;
const PUBLIC_USER = { id: true, first_Name: true, last_Name: true, image: true } as const;

const isFinished = (status: string) => FINISHED_STATUSES.has(status);

type FixtureInfo = {
  homeTeam: string;
  awayTeam: string;
  homeLogo: string | null;
  awayLogo: string | null;
  league: string | null;
  kickoff: Date | null;
  status: string;
  homeScore: number | null;
  awayScore: number | null;
};

async function fetchFixture(fixtureId: number): Promise<FixtureInfo | null> {
  if (!process.env.API_KEY) return null;

  try {
    const response = await axios.get("https://v3.football.api-sports.io/fixtures", {
      params: { id: fixtureId },
      headers: { "x-apisports-key": process.env.API_KEY },
      timeout: 8000,
    });

    const fixture = response.data?.response?.[0];
    if (!fixture?.teams?.home?.name || !fixture?.teams?.away?.name) return null;

    return {
      homeTeam: fixture.teams.home.name,
      awayTeam: fixture.teams.away.name,
      homeLogo: fixture.teams.home.logo ?? null,
      awayLogo: fixture.teams.away.logo ?? null,
      league: fixture.league?.name ?? null,
      kickoff: fixture.fixture?.date ? new Date(fixture.fixture.date) : null,
      status: fixture.fixture?.status?.short ?? "NS",
      homeScore: fixture.goals?.home ?? null,
      awayScore: fixture.goals?.away ?? null,
    };
  } catch (error) {
    console.error("Failed to fetch fixture", fixtureId, error);
    return null;
  }
}

function serializeRoom(roomRow: {
  id: number;
  fixtureId: number;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string | null;
  awayLogo: string | null;
  league: string | null;
  kickoff: Date | null;
  status: string;
  homeScore: number | null;
  awayScore: number | null;
  created_At: Date;
}) {
  return {
    id: roomRow.id,
    fixtureId: roomRow.fixtureId,
    homeTeam: roomRow.homeTeam,
    awayTeam: roomRow.awayTeam,
    homeLogo: roomRow.homeLogo,
    awayLogo: roomRow.awayLogo,
    league: roomRow.league,
    kickoff: roomRow.kickoff,
    status: roomRow.status,
    homeScore: roomRow.homeScore,
    awayScore: roomRow.awayScore,
    created_At: roomRow.created_At,
  };
}

async function settlePredictions(roomId: number, homeScore: number, awayScore: number) {
  const actual = homeScore > awayScore ? "home" : homeScore < awayScore ? "away" : "draw";

  await prisma.$transaction([
    prisma.matchPrediction.updateMany({
      where: { roomId, settled: false, pick: actual },
      data: { settled: true, points: 3 },
    }),
    prisma.matchPrediction.updateMany({
      where: { roomId, settled: false },
      data: { settled: true, points: 0 },
    }),
    prisma.poll.updateMany({
      where: { roomId, expire: false },
      data: { expire: true },
    }),
  ]);
}

async function maybeSyncRoom(roomRow: { id: number; fixtureId: number; status: string; lastSyncedAt: Date }) {
  if (isFinished(roomRow.status) || !process.env.API_KEY) return;
  if (Date.now() - roomRow.lastSyncedAt.getTime() < SYNC_INTERVAL_MS) return;

  const fixture = await fetchFixture(roomRow.fixtureId);

  if (!fixture) {
    await prisma.matchRoom.update({
      where: { id: roomRow.id },
      data: { lastSyncedAt: new Date() },
    });
    return;
  }

  await prisma.matchRoom.update({
    where: { id: roomRow.id },
    data: {
      homeTeam: fixture.homeTeam,
      awayTeam: fixture.awayTeam,
      homeLogo: fixture.homeLogo,
      awayLogo: fixture.awayLogo,
      league: fixture.league,
      kickoff: fixture.kickoff,
      status: fixture.status,
      homeScore: fixture.homeScore,
      awayScore: fixture.awayScore,
      lastSyncedAt: new Date(),
    },
  });

  if (isFinished(fixture.status) && fixture.homeScore !== null && fixture.awayScore !== null) {
    await settlePredictions(roomRow.id, fixture.homeScore, fixture.awayScore);
  }
}

function cleanText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > maxLength) return null;
  return trimmed;
}

function cleanScore(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 ? value : null;
}

room.post("/open", async (c) => {
  const userId = await getAuthUserId(c);
  if (!userId) return c.json({ message: "Unauthorized" }, 401);

  const body = (await c.req.json().catch(() => null)) as Record<string, unknown> | null;
  const fixtureId = Number(body?.fixtureId);

  if (!body || !Number.isInteger(fixtureId) || fixtureId <= 0) {
    return c.json({ message: "A valid fixtureId is required" }, 400);
  }

  const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true } });
  if (!user) return c.json({ message: "Unauthorized" }, 401);

  let roomRow = await prisma.matchRoom.findUnique({ where: { fixtureId } });

  if (!roomRow) {
    const fixture = await fetchFixture(fixtureId);
    const homeTeam = fixture?.homeTeam ?? cleanText(body.homeTeam, 80);
    const awayTeam = fixture?.awayTeam ?? cleanText(body.awayTeam, 80);

    if (!homeTeam || !awayTeam) {
      return c.json({ message: "Could not load match details for this fixture" }, 404);
    }

    const kickoffValue =
      fixture?.kickoff ??
      (typeof body.kickoff === "string" && !Number.isNaN(Date.parse(body.kickoff))
        ? new Date(body.kickoff)
        : null);

    roomRow = await prisma.matchRoom.create({
      data: {
        fixtureId,
        homeTeam,
        awayTeam,
        homeLogo: fixture?.homeLogo ?? cleanText(body.homeLogo, 500),
        awayLogo: fixture?.awayLogo ?? cleanText(body.awayLogo, 500),
        league: fixture?.league ?? cleanText(body.league, 120),
        kickoff: kickoffValue,
        status: fixture?.status ?? cleanText(body.status, 10) ?? "NS",
        homeScore: fixture?.homeScore ?? cleanScore(body.homeScore),
        awayScore: fixture?.awayScore ?? cleanScore(body.awayScore),
      },
    });
  }

  await prisma.roomMember.upsert({
    where: { roomId_userId: { roomId: roomRow.id, userId } },
    update: { lastSeenAt: new Date() },
    create: { roomId: roomRow.id, userId },
  });

  await maybeSyncRoom(roomRow);

  const fresh = await prisma.matchRoom.findUnique({ where: { id: roomRow.id } });
  return c.json({ room: serializeRoom(fresh ?? roomRow) });
});

room.get("/active", async (c) => {
  try {
    const rooms = await prisma.matchRoom.findMany({
      orderBy: { created_At: "desc" },
      take: 12,
      include: {
        _count: { select: { messages: true, members: true } },
      },
    });

    return c.json(
      rooms.map((item) => ({
        ...serializeRoom(item),
        messageCount: item._count.messages,
        participants: item._count.members,
      }))
    );
  } catch (error) {
    console.error(error);
    return c.json({ message: "Error fetching active rooms" }, 500);
  }
});

room.get("/leaderboard", async (c) => {
  try {
    const predictions = await prisma.matchPrediction.findMany({
      where: { settled: true },
      include: { user: { select: PUBLIC_USER } },
    });

    const table = new Map<
      number,
      {
        user: { id: number; first_Name: string; last_Name: string; image: string };
        points: number;
        correct: number;
        total: number;
      }
    >();

    for (const prediction of predictions) {
      let entry = table.get(prediction.userId);
      if (!entry) {
        entry = { user: prediction.user, points: 0, correct: 0, total: 0 };
        table.set(prediction.userId, entry);
      }
      entry.points += prediction.points;
      entry.correct += prediction.points > 0 ? 1 : 0;
      entry.total += 1;
    }

    const leaderboard = Array.from(table.values())
      .map((entry) => ({
        ...entry,
        accuracy: entry.total > 0 ? Math.round((entry.correct / entry.total) * 100) : 0,
      }))
      .sort(
        (a, b) =>
          b.points - a.points ||
          b.correct - a.correct ||
          a.total - b.total ||
          a.user.first_Name.localeCompare(b.user.first_Name)
      )
      .slice(0, 20);

    return c.json({ leaderboard });
  } catch (error) {
    console.error(error);
    return c.json({ message: "Error fetching leaderboard" }, 500);
  }
});

room.get("/:fixtureId", async (c) => {
  const userId = await getAuthUserId(c);
  if (!userId) return c.json({ message: "Unauthorized" }, 401);

  const fixtureId = Number(c.req.param("fixtureId"));
  if (!Number.isInteger(fixtureId) || fixtureId <= 0) {
    return c.json({ message: "Invalid fixture id" }, 400);
  }

  try {
    const existing = await prisma.matchRoom.findUnique({ where: { fixtureId } });
    if (!existing) return c.json({ message: "Room not found" }, 404);

    await maybeSyncRoom(existing);

    const now = new Date();
    await prisma.poll.updateMany({
      where: { roomId: existing.id, expire: false, endsAt: { lte: now } },
      data: { expire: true },
    });

    const member = await prisma.roomMember.findUnique({
      where: { roomId_userId: { roomId: existing.id, userId } },
    });

    if (!member) {
      await prisma.roomMember.create({
        data: { roomId: existing.id, userId },
      });
    }

    const [roomRow, messageRows, pollRows, predictionRows, participants] = await Promise.all([
      prisma.matchRoom.findUnique({ where: { id: existing.id } }),
      prisma.roomMessage.findMany({
        where: { roomId: existing.id },
        orderBy: { id: "desc" },
        take: 100,
        include: { author: { select: PUBLIC_USER } },
      }),
      prisma.poll.findMany({
        where: { roomId: existing.id },
        orderBy: { created_At: "desc" },
        take: 20,
        include: {
          votes: true,
          author: { select: PUBLIC_USER },
        },
      }),
      prisma.matchPrediction.findMany({
        where: { roomId: existing.id },
        include: { user: { select: PUBLIC_USER } },
      }),
      prisma.roomMember.count({ where: { roomId: existing.id } }),
    ]);

    const currentRoom = roomRow ?? existing;
    const finished = isFinished(currentRoom.status);
    const outcome =
      finished && currentRoom.homeScore !== null && currentRoom.awayScore !== null
        ? currentRoom.homeScore > currentRoom.awayScore
          ? "home"
          : currentRoom.homeScore < currentRoom.awayScore
            ? "away"
            : "draw"
        : null;

    const polls = pollRows.map((pollRow) => {
      const votesCount: Record<string, number> = {};
      pollRow.options.forEach((option) => {
        votesCount[option] = 0;
      });
      pollRow.votes.forEach((vote) => {
        if (votesCount[vote.option] !== undefined) {
          votesCount[vote.option] += 1;
        }
      });

      return {
        id: pollRow.id,
        content: pollRow.content,
        options: pollRow.options,
        expire: pollRow.expire || (pollRow.endsAt !== null && pollRow.endsAt <= now),
        endsAt: pollRow.endsAt,
        created_At: pollRow.created_At,
        author: pollRow.author,
        votesCount,
        totalVotes: pollRow.votes.length,
        myVote: pollRow.votes.find((vote) => vote.voterId === userId)?.option ?? null,
      };
    });

    const counts = { home: 0, draw: 0, away: 0 };
    for (const prediction of predictionRows) {
      if (prediction.pick === "home" || prediction.pick === "draw" || prediction.pick === "away") {
        counts[prediction.pick] += 1;
      }
    }

    const mine = predictionRows.find((prediction) => prediction.userId === userId) ?? null;

    return c.json({
      room: serializeRoom(currentRoom),
      messages: messageRows.reverse().map((message) => ({
        id: message.id,
        content: message.content,
        type: message.type,
        created_At: message.created_At,
        author: message.author,
      })),
      polls,
      prediction: {
        counts,
        total: predictionRows.length,
        outcome,
        mine: mine
          ? { pick: mine.pick, points: mine.points, settled: mine.settled }
          : null,
      },
      predictions: predictionRows.map((prediction) => ({
        user: prediction.user,
        pick: prediction.pick,
        points: prediction.points,
        settled: prediction.settled,
      })),
      participants,
    });
  } catch (error) {
    console.error(error);
    return c.json({ message: "Error loading room" }, 500);
  }
});

room.post("/:fixtureId/messages", async (c) => {
  const userId = await getAuthUserId(c);
  if (!userId) return c.json({ message: "Unauthorized" }, 401);

  const fixtureId = Number(c.req.param("fixtureId"));
  if (!Number.isInteger(fixtureId) || fixtureId <= 0) {
    return c.json({ message: "Invalid fixture id" }, 400);
  }

  const body = (await c.req.json().catch(() => null)) as Record<string, unknown> | null;
  const content = cleanText(body?.content, 280);
  const type = body?.type === "reaction" ? "reaction" : "message";

  if (!content) return c.json({ message: "Message must be between 1 and 280 characters" }, 400);
  if (type === "reaction" && !ALLOWED_REACTIONS.includes(content)) {
    return c.json({ message: "Invalid reaction" }, 400);
  }

  try {
    const roomRow = await prisma.matchRoom.findUnique({ where: { fixtureId } });
    if (!roomRow) return c.json({ message: "Room not found" }, 404);

    const recent = await prisma.roomMessage.findFirst({
      where: {
        roomId: roomRow.id,
        authorId: userId,
        created_At: { gt: new Date(Date.now() - 800) },
      },
      orderBy: { id: "desc" },
    });

    if (recent) {
      return c.json({ message: "Slow down - you are sending messages too fast." }, 429);
    }

    const message = await prisma.roomMessage.create({
      data: { content, type, roomId: roomRow.id, authorId: userId },
      include: { author: { select: PUBLIC_USER } },
    });

    return c.json(
      {
        message: {
          id: message.id,
          content: message.content,
          type: message.type,
          created_At: message.created_At,
          author: message.author,
        },
      },
      201
    );
  } catch (error) {
    console.error(error);
    return c.json({ message: "Error sending message" }, 500);
  }
});

room.post("/:fixtureId/prediction", async (c) => {
  const userId = await getAuthUserId(c);
  if (!userId) return c.json({ message: "Unauthorized" }, 401);

  const fixtureId = Number(c.req.param("fixtureId"));
  if (!Number.isInteger(fixtureId) || fixtureId <= 0) {
    return c.json({ message: "Invalid fixture id" }, 400);
  }

  const body = (await c.req.json().catch(() => null)) as Record<string, unknown> | null;
  const pick = body?.pick;

  if (pick !== "home" && pick !== "draw" && pick !== "away") {
    return c.json({ message: "Pick must be home, draw or away" }, 400);
  }

  try {
    const roomRow = await prisma.matchRoom.findUnique({ where: { fixtureId } });
    if (!roomRow) return c.json({ message: "Room not found" }, 404);

    if (isFinished(roomRow.status)) {
      return c.json({ message: "Predictions are closed for this match" }, 409);
    }

    const prediction = await prisma.matchPrediction.upsert({
      where: { roomId_userId: { roomId: roomRow.id, userId } },
      update: { pick },
      create: { roomId: roomRow.id, userId, pick },
    });

    return c.json({
      prediction: { pick: prediction.pick, points: prediction.points, settled: prediction.settled },
    });
  } catch (error) {
    console.error(error);
    return c.json({ message: "Error saving prediction" }, 500);
  }
});

room.post("/:fixtureId/polls", async (c) => {
  const userId = await getAuthUserId(c);
  if (!userId) return c.json({ message: "Unauthorized" }, 401);

  const fixtureId = Number(c.req.param("fixtureId"));
  if (!Number.isInteger(fixtureId) || fixtureId <= 0) {
    return c.json({ message: "Invalid fixture id" }, 400);
  }

  const body = (await c.req.json().catch(() => null)) as Record<string, unknown> | null;
  const content = cleanText(body?.content, 160);

  if (!content) return c.json({ message: "Poll question is required" }, 400);
  if (!Array.isArray(body?.options)) {
    return c.json({ message: "Poll options are required" }, 400);
  }

  const rawOptions = body.options as unknown[];
  if (rawOptions.length < 2 || rawOptions.length > 6) {
    return c.json({ message: "Polls need between 2 and 6 options" }, 400);
  }

  const options = rawOptions.map((option) => cleanText(option, 60));
  if (options.some((option) => option === null)) {
    return c.json({ message: "Each option must be between 1 and 60 characters" }, 400);
  }

  const uniqueOptions = Array.from(new Set(options as string[]));
  if (uniqueOptions.length !== options.length) {
    return c.json({ message: "Options must be unique" }, 400);
  }

  const rawDuration = Number(body?.durationSeconds);
  const durationSeconds = Number.isFinite(rawDuration)
    ? Math.min(3600, Math.max(30, Math.round(rawDuration)))
    : 120;

  try {
    const roomRow = await prisma.matchRoom.findUnique({ where: { fixtureId } });
    if (!roomRow) return c.json({ message: "Room not found" }, 404);

    if (isFinished(roomRow.status)) {
      return c.json({ message: "Polls are closed for this match" }, 409);
    }

    const pollRow = await prisma.poll.create({
      data: {
        content,
        options: uniqueOptions,
        authorId: userId,
        roomId: roomRow.id,
        endsAt: new Date(Date.now() + durationSeconds * 1000),
      },
      include: { author: { select: PUBLIC_USER } },
    });

    return c.json(
      {
        poll: {
          id: pollRow.id,
          content: pollRow.content,
          options: pollRow.options,
          expire: pollRow.expire,
          endsAt: pollRow.endsAt,
          created_At: pollRow.created_At,
          author: pollRow.author,
          votesCount: Object.fromEntries(pollRow.options.map((option) => [option, 0])),
          totalVotes: 0,
          myVote: null,
        },
      },
      201
    );
  } catch (error) {
    console.error(error);
    return c.json({ message: "Error creating poll" }, 500);
  }
});

room.post("/:fixtureId/polls/:pollId/vote", async (c) => {
  const userId = await getAuthUserId(c);
  if (!userId) return c.json({ message: "Unauthorized" }, 401);

  const fixtureId = Number(c.req.param("fixtureId"));
  const pollId = Number(c.req.param("pollId"));
  if (!Number.isInteger(fixtureId) || fixtureId <= 0 || !Number.isInteger(pollId)) {
    return c.json({ message: "Invalid ids" }, 400);
  }

  const body = (await c.req.json().catch(() => null)) as Record<string, unknown> | null;
  const option = cleanText(body?.option, 60);

  if (!option) return c.json({ message: "Option is required" }, 400);

  try {
    const roomRow = await prisma.matchRoom.findUnique({ where: { fixtureId } });
    if (!roomRow) return c.json({ message: "Room not found" }, 404);

    const pollRow = await prisma.poll.findFirst({
      where: { id: pollId, roomId: roomRow.id },
    });
    if (!pollRow) return c.json({ message: "Poll not found" }, 404);

    if (!pollRow.options.includes(option)) {
      return c.json({ message: "Invalid option" }, 400);
    }

    if (pollRow.expire || (pollRow.endsAt !== null && pollRow.endsAt <= new Date())) {
      if (!pollRow.expire) {
        await prisma.poll.update({ where: { id: pollRow.id }, data: { expire: true } });
      }
      return c.json({ message: "This poll is closed" }, 409);
    }

    await prisma.vote.upsert({
      where: { pollId_voterId: { pollId: pollRow.id, voterId: userId } },
      update: { option },
      create: { option, pollId: pollRow.id, voterId: userId },
    });

    return c.json({ message: "Vote recorded" });
  } catch (error) {
    console.error(error);
    return c.json({ message: "Error recording vote" }, 500);
  }
});

export default room;
