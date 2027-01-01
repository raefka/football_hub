import Friends from "@/components/shared/Friends";
import Navbar from "@/components/shared/Navbar";
import RoomLeaderboard from "@/components/shared/RoomLeaderboard";
import TeamBadge from "@/components/shared/TeamBadge";
import UserInfo from "@/components/shared/UserInfo";
import { Button } from "@/components/ui/button";
import { useActiveRooms, useFixtures, useOpenRoom } from "@/hooks/RoomHook";
import { formatDate, isAuthenticated } from "@/lib/utils";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  BotMessageSquare,
  CalendarDays,
  ChartBar,
  Check,
  Clock3,
  Loader2,
  MessageCircle,
  MessagesSquare,
  Radio,
  Sparkles,
  Star,
  Trophy,
  UserPen,
  Users,
  Volleyball,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { League, Welcome } from "types/match.type";

export const Route = createFileRoute("/rooms")({
  loader: () => isAuthenticated(),
  component: RouteComponent,
});

const navItems = [
  { to: "/matches", label: "Matches", icon: Volleyball },
  { to: "/editProfile", label: "Profile", icon: UserPen },
  { to: "/posts", label: "Posts", icon: BookOpen },
  { to: "/footballAi", label: "Football AI", icon: BotMessageSquare },
  { to: "/polls", label: "Polls", icon: ChartBar },
  { to: "/rooms", label: "Rooms", icon: MessagesSquare },
] as const;

const tickerWords = [
  "Matchday rooms",
  "Watch together",
  "Call the result",
  "Live fan chat",
  "Quick polls",
  "Bragging rights",
];

const liveStatuses = new Set(["1H", "HT", "2H", "ET", "BT", "P", "LIVE"]);
const finishedStatuses = new Set(["FT", "AET", "PEN"]);

function statusLabel(status: string) {
  if (finishedStatuses.has(status)) return "Finished";
  if (liveStatuses.has(status)) return "Live";
  return "Upcoming";
}

function todayValue() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function HubNav() {
  return (
    <nav className="rounded-[1.75rem] border border-slate-200 bg-white p-4 shadow-[0_24px_60px_-48px_rgba(5,46,22,0.3)]">
      <p className="px-2.5 pb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
        Explore the hub
      </p>
      <div className="flex flex-col gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.to === "/rooms";
          return (
            <Link
              key={item.to}
              to={item.to}
              className={
                isActive
                  ? "flex items-center gap-3 rounded-2xl bg-[#0A110D] px-3.5 py-3 text-sm font-bold text-white"
                  : "flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
              }
            >
              <Icon
                className={
                  isActive ? "size-4 text-[#C8FF3D]" : "size-4 text-slate-400"
                }
              />
              {item.label}
              {isActive && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#C8FF3D]" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function FixtureRow({ fixture }: { fixture: Welcome }) {
  const navigate = useNavigate();
  const openRoom = useOpenRoom();
  const [opening, setOpening] = useState(false);
  const shortStatus = fixture.fixture.status.short;
  const label = statusLabel(shortStatus);
  const hasScore =
    fixture.goals.home !== null && fixture.goals.away !== null;

  const handleOpen = () => {
    setOpening(true);
    openRoom.mutate(
      {
        fixtureId: fixture.fixture.id,
        homeTeam: fixture.teams.home.name,
        awayTeam: fixture.teams.away.name,
        homeLogo: fixture.teams.home.logo,
        awayLogo: fixture.teams.away.logo,
        league: fixture.league.name,
        kickoff: fixture.fixture.date
          ? new Date(fixture.fixture.date).toISOString()
          : null,
        status: shortStatus,
        homeScore: fixture.goals.home,
        awayScore: fixture.goals.away,
      },
      {
        onSuccess: (room) => {
          navigate({
            to: "/room/$fixtureId",
            params: { fixtureId: String(room.fixtureId) },
          });
        },
        onSettled: () => setOpening(false),
      }
    );
  };

  return (
    <li className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <TeamBadge name={fixture.teams.home.name} logo={fixture.teams.home.logo} size="sm" />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-800">
            {fixture.teams.home.name}{" "}
            <span className="text-slate-400">
              {hasScore
                ? `${fixture.goals.home} - ${fixture.goals.away}`
                : "vs"}
            </span>{" "}
            {fixture.teams.away.name}
          </p>
          <p className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-slate-400">
            <Trophy className="size-3 text-emerald-600" />
            {fixture.league.name}
            <span>·</span>
            <Clock3 className="size-3" />
            {new Date(fixture.fixture.date).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
        <TeamBadge name={fixture.teams.away.name} logo={fixture.teams.away.logo} size="sm" />
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span
          className={
            label === "Live"
              ? "inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-red-500"
              : label === "Finished"
                ? "inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500"
                : "inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-700"
          }
        >
          {label === "Live" && (
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
          )}
          {label}
        </span>
        <Button
          type="button"
          onClick={handleOpen}
          disabled={openRoom.isPending}
          className="h-9 rounded-full bg-[#0A110D] px-4 text-xs font-bold text-white hover:bg-emerald-600"
        >
          {opening ? (
            <>
              <Loader2 className="size-3.5 animate-spin" />
              Opening...
            </>
          ) : (
            <>
              Open room
              <ArrowUpRight className="size-3.5" />
            </>
          )}
        </Button>
      </div>
    </li>
  );
}

function RouteComponent() {
  const [date, setDate] = useState(todayValue());
  const activeRooms = useActiveRooms();
  const fixtures = useFixtures(date);

  const rooms = activeRooms.data ?? [];
  const matches = fixtures.data ?? [];

  const groupedMatches = useMemo(() => {
    const groups = new Map<string, { league: League; fixtures: Welcome[] }>();
    for (const fixture of matches) {
      const key = `${fixture.league.id}-${fixture.league.name}`;
      const group = groups.get(key);
      if (group) {
        group.fixtures.push(fixture);
      } else {
        groups.set(key, { league: fixture.league, fixtures: [fixture] });
      }
    }
    return Array.from(groups.values());
  }, [matches]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F4F6F0] font-poppins text-slate-900">
      <Navbar />

      <section className="relative overflow-hidden bg-[#070C09] text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-emerald-500/20 blur-[110px]" />
          <div className="absolute right-[-10%] top-[-20%] h-[34rem] w-[34rem] rounded-full bg-[#C8FF3D]/15 blur-[130px]" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white/80 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C8FF3D] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C8FF3D]" />
                </span>
                Match rooms · watch together
              </div>

              <h1 className="mt-6 font-Smooch text-[2.7rem] font-extrabold leading-[0.98] tracking-tight sm:text-5xl xl:text-6xl">
                Never watch the match{" "}
                <span className="text-[#C8FF3D]">on your own.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65">
                Open a room for any fixture, chat live with the stands, react to
                every moment, call the result and settle quick polls with the
                fans around you.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Live fan chat", "Call the result", "Quick room polls"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white/85 backdrop-blur"
                    >
                      <Check className="size-3.5 text-[#C8FF3D]" />
                      {tag}
                    </span>
                  )
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[#C8FF3D]/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#C8FF3D] text-[#07100A]">
                      <MessagesSquare className="size-4" />
                    </span>
                    <div>
                      <p className="font-Smooch text-lg font-bold leading-none">
                        Matchday room
                      </p>
                      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                        Fans in the stands
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Live
                  </span>
                </div>

                <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-[#0B120E]/90 p-4 shadow-2xl">
                  <div className="flex items-center justify-between text-xs font-bold text-white/75">
                    <span>Real Madrid</span>
                    <span className="font-Smooch text-2xl font-extrabold text-white">
                      2 - 1
                    </span>
                    <span>Barcelona</span>
                  </div>
                  <div className="space-y-2 border-t border-white/10 pt-3">
                    <div className="flex items-start gap-2.5">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10 text-[10px] font-bold text-white/70">
                        RM
                      </span>
                      <p className="rounded-2xl rounded-tl-md bg-white/10 px-3 py-2 text-xs leading-relaxed text-white/80">
                        What a finish! Who saw that coming?
                      </p>
                    </div>
                    <div className="flex items-start justify-end gap-2.5">
                      <p className="rounded-2xl rounded-tr-md bg-[#C8FF3D] px-3 py-2 text-xs font-semibold leading-relaxed text-[#07100A]">
                        Called it — 3 points for me 🔥
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-white/45">
                  <Check className="size-3.5 text-[#C8FF3D]" />
                  Rooms update live while you watch.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="relative overflow-hidden border-y border-white/10 bg-[#C8FF3D] py-3 text-[#07100A]">
          <div className="flex w-max animate-marquee items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex items-center"
                aria-hidden={copy === 1}
              >
                {tickerWords.map((word) => (
                  <span
                    key={word}
                    className="flex items-center gap-6 px-6 text-xs font-extrabold uppercase tracking-[0.28em] sm:text-sm"
                  >
                    {word}
                    <Star className="size-3.5 fill-[#07100A]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 lg:hidden">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.to === "/rooms";
            return (
              <Link
                key={item.to}
                to={item.to}
                className={
                  isActive
                    ? "inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0A110D] px-4 py-2 text-xs font-bold text-white"
                    : "inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600"
                }
              >
                <Icon
                  className={
                    isActive
                      ? "size-3.5 text-[#C8FF3D]"
                      : "size-3.5 text-slate-400"
                  }
                />
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[220px_minmax(0,1fr)_300px]">
          <aside className="hidden lg:block">
            <div className="sticky top-6 flex flex-col gap-4">
              <HubNav />
              <div className="relative overflow-hidden rounded-[1.75rem] bg-[#0A110D] p-5 text-white shadow-[0_24px_60px_-40px_rgba(10,17,13,0.8)]">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#C8FF3D]/20 blur-2xl" />
                <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-[#C8FF3D] text-[#07100A]">
                  <Radio className="size-5" />
                </span>
                <p className="relative mt-3 font-Smooch text-xl font-bold leading-tight">
                  Ninety minutes, one room.
                </p>
                <p className="relative mt-1.5 text-sm leading-relaxed text-white/60">
                  Chat, react and predict with every fan watching the same game.
                </p>
              </div>
            </div>
          </aside>

          <main className="flex min-w-0 flex-col gap-5">
            <div className="flex flex-wrap items-end justify-between gap-4 px-1">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  The stands
                </span>
                <h2 className="mt-2 font-Smooch text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Active rooms
                </h2>
              </div>
              <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-500 sm:inline-flex">
                <Users className="size-3.5 text-emerald-600" />
                {rooms.length} {rooms.length === 1 ? "room" : "rooms"} open
              </span>
            </div>

            {activeRooms.isLoading ? (
              <div className="flex flex-col items-center justify-center gap-3 rounded-[1.75rem] border border-slate-200 bg-white px-6 py-14 text-center">
                <Loader2 className="size-6 animate-spin text-emerald-600" />
                <p className="text-sm font-semibold text-slate-500">
                  Loading fan rooms...
                </p>
              </div>
            ) : activeRooms.isError ? (
              <div className="rounded-[1.75rem] border border-red-100 bg-red-50 px-6 py-10 text-center">
                <p className="font-Smooch text-xl font-bold text-red-700">
                  Could not load rooms
                </p>
                <p className="mt-1 text-sm text-red-500">
                  Please refresh the page and try again.
                </p>
              </div>
            ) : rooms.length === 0 ? (
              <div className="flex flex-col items-center rounded-[1.75rem] border border-dashed border-slate-300 bg-white/70 px-6 py-14 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#EAF8D8] text-emerald-700">
                  <MessagesSquare className="size-6" />
                </span>
                <h3 className="mt-4 font-Smooch text-2xl font-bold">
                  No rooms open yet
                </h3>
                <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-slate-500">
                  Pick a fixture below and open the first match room of the day.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {rooms.map((room) => (
                  <Link
                    key={room.id}
                    to="/room/$fixtureId"
                    params={{ fixtureId: String(room.fixtureId) }}
                    className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_-46px_rgba(5,46,22,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-[0_28px_70px_-36px_rgba(5,46,22,0.35)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        <Trophy className="size-3.5 text-emerald-600" />
                        {room.league || "Match room"}
                      </span>
                      <span
                        className={
                          statusLabel(room.status) === "Live"
                            ? "inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-red-500"
                            : statusLabel(room.status) === "Finished"
                              ? "inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500"
                              : "inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700"
                        }
                      >
                        {statusLabel(room.status) === "Live" && (
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                        )}
                        {statusLabel(room.status)}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                        <TeamBadge name={room.homeTeam} logo={room.homeLogo} />
                        <span className="max-w-full truncate text-center text-xs font-bold text-slate-700">
                          {room.homeTeam}
                        </span>
                      </div>
                      <span className="shrink-0 font-Smooch text-2xl font-extrabold tracking-tight text-slate-900">
                        {room.homeScore !== null && room.awayScore !== null
                          ? `${room.homeScore} - ${room.awayScore}`
                          : "vs"}
                      </span>
                      <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                        <TeamBadge name={room.awayTeam} logo={room.awayLogo} />
                        <span className="max-w-full truncate text-center text-xs font-bold text-slate-700">
                          {room.awayTeam}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-400">
                      <span className="inline-flex items-center gap-1.5">
                        <MessageCircle className="size-3.5 text-emerald-600" />
                        {room.messageCount}{" "}
                        {room.messageCount === 1 ? "message" : "messages"}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="size-3.5 text-emerald-600" />
                        {room.participants} in the room
                      </span>
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                        Enter
                        <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-end justify-between gap-4 px-1">
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Matchday
                </span>
                <h2 className="mt-2 font-Smooch text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Open a room
                </h2>
              </div>
              <label className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 shadow-[0_20px_40px_-36px_rgba(5,46,22,0.4)]">
                <CalendarDays className="size-4 text-emerald-600" />
                <input
                  type="date"
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  className="bg-transparent text-xs font-bold text-slate-700 outline-none"
                />
              </label>
            </div>

            <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_24px_60px_-44px_rgba(5,46,22,0.35)]">
              <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#EAF8D8] text-emerald-700">
                    <Volleyball className="size-4" />
                  </span>
                  <div>
                    <p className="font-Smooch text-lg font-bold leading-none">
                      Fixtures
                    </p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {date ? formatDate(`${date}T12:00:00`).slice(0, 10) : "Today"}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  <Radio className="size-3 text-red-500" />
                  Live scores
                </span>
              </div>

              {fixtures.isLoading ? (
                <div className="flex items-center justify-center gap-2 px-5 py-12 text-sm font-semibold text-slate-400">
                  <Loader2 className="size-4 animate-spin" />
                  Loading fixtures...
                </div>
              ) : fixtures.isError ? (
                <div className="px-5 py-10 text-center">
                  <p className="font-Smooch text-xl font-bold text-slate-700">
                    Fixtures unavailable
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    We could not reach the match feed right now. Try another
                    date.
                  </p>
                </div>
              ) : matches.length === 0 ? (
                <div className="px-5 py-10 text-center">
                  <p className="font-Smooch text-xl font-bold text-slate-700">
                    No fixtures on this date
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Pick another day or open a room from the active list.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-200">
                  {groupedMatches.map((group) => (
                    <section key={`${group.league.id}-${group.league.name}`}>
                      <div className="flex items-center gap-2.5 bg-slate-50/80 px-5 py-3">
                        {group.league.logo ? (
                          <img
                            src={group.league.logo}
                            alt={group.league.name}
                            className="size-6 shrink-0 object-contain"
                          />
                        ) : (
                          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#EAF8D8] text-emerald-700">
                            <Trophy className="size-3.5" />
                          </span>
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-slate-800">
                            {group.league.name}
                          </p>
                          {group.league.country && (
                            <p className="truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                              {group.league.country}
                              {group.league.round ? ` · ${group.league.round}` : ""}
                            </p>
                          )}
                        </div>
                        <span className="ml-auto shrink-0 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                          {group.fixtures.length}{" "}
                          {group.fixtures.length === 1 ? "match" : "matches"}
                        </span>
                      </div>
                      <ul className="divide-y divide-slate-100">
                        {group.fixtures.map((fixture) => (
                          <FixtureRow
                            key={fixture.fixture.id}
                            fixture={fixture}
                          />
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </main>

          <aside className="hidden flex-col gap-5 xl:flex">
            <UserInfo />
            <RoomLeaderboard />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-[#C8FF3D]/60 bg-[#EAF8D8] p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#0A110D] text-[#C8FF3D]">
                <Sparkles className="size-5" />
              </span>
              <h3 className="mt-4 font-Smooch text-2xl font-bold">
                Got a hotter take?
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                Back it up in the fan feed and rally the rest of the stands.
              </p>
              <Button
                asChild
                className="mt-4 h-auto w-fit rounded-full bg-[#0A110D] px-5 py-3 text-sm font-bold text-white hover:bg-emerald-600"
              >
                <Link to="/posts">
                  Open the fan feed
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </div>
            <Friends />
          </aside>
        </div>
      </div>
    </div>
  );
}
