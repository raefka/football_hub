import AddRoomPoll from "@/components/shared/AddRoomPoll";
import Navbar from "@/components/shared/Navbar";
import RoomChat from "@/components/shared/RoomChat";
import RoomPollCard from "@/components/shared/RoomPollCard";
import RoomPrediction from "@/components/shared/RoomPrediction";
import TeamBadge from "@/components/shared/TeamBadge";
import { Button } from "@/components/ui/button";
import { useOpenRoom, useRoom } from "@/hooks/RoomHook";
import { formatDate, isAuthenticated } from "@/lib/utils";
import { createFileRoute, Link } from "@tanstack/react-router";
import axios from "axios";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  ChartBar,
  Clock3,
  Loader2,
  Trophy,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/room/$fixtureId")({
  loader: () => isAuthenticated(),
  component: RouteComponent,
});

const liveStatuses = new Set(["1H", "HT", "2H", "ET", "BT", "P", "LIVE"]);
const finishedStatuses = new Set(["FT", "AET", "PEN"]);

function statusLabel(status: string) {
  if (finishedStatuses.has(status)) return "Finished";
  if (liveStatuses.has(status)) return "Live";
  return "Upcoming";
}

function pickLabel(pick: string, homeTeam: string, awayTeam: string) {
  if (pick === "home") return homeTeam;
  if (pick === "away") return awayTeam;
  return "Draw";
}

function RouteComponent() {
  const { fixtureId: fixtureParam } = Route.useParams();
  const fixtureId = Number(fixtureParam);
  const validId = Number.isInteger(fixtureId) && fixtureId > 0;
  const roomQuery = useRoom(validId ? fixtureId : 0);
  const openRoom = useOpenRoom();

  if (!validId) {
    return (
      <div className="flex min-h-screen flex-col bg-[#F4F6F0] font-poppins text-slate-900">
        <Navbar />
        <div className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-5 py-20 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-[1.5rem] bg-[#EAF8D8] text-emerald-700">
            <Trophy className="size-7" />
          </span>
          <h1 className="mt-4 font-Smooch text-3xl font-extrabold">
            Invalid match room
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            That fixture id does not look right. Head back and pick a match
            from the list.
          </p>
          <Button
            asChild
            className="mt-5 h-auto rounded-full bg-[#0A110D] px-5 py-3 text-sm font-bold text-white hover:bg-emerald-600"
          >
            <Link to="/rooms">
              Back to rooms
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  if (roomQuery.isLoading) {
    return (
      <div className="flex min-h-screen flex-col bg-[#F4F6F0] font-poppins text-slate-900">
        <Navbar />
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-20 text-center">
          <div className="relative grid h-20 w-20 place-items-center rounded-[1.75rem] bg-[#0A110D] text-[#C8FF3D] shadow-[0_30px_80px_-40px_rgba(10,17,13,0.8)]">
            <span className="absolute inset-0 animate-ping rounded-[1.75rem] bg-[#C8FF3D]/20" />
            <Loader2 className="relative size-8 animate-spin" />
          </div>
          <div>
            <p className="font-Smooch text-2xl font-extrabold tracking-tight">
              Opening the match room
            </p>
            <p className="mt-1.5 text-sm text-slate-500">
              Loading the chat, picks and polls...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (roomQuery.isError || !roomQuery.data) {
    const error = roomQuery.error;
    const serverMessage =
      axios.isAxiosError(error) &&
      typeof (error.response?.data as { message?: string } | undefined)
        ?.message === "string"
        ? (error.response?.data as { message?: string }).message
        : null;
    const isNotFound = axios.isAxiosError(error) && error.response?.status === 404;

    return (
      <div className="flex min-h-screen flex-col bg-[#F4F6F0] font-poppins text-slate-900">
        <Navbar />
        <div className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-5 py-20 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-[1.5rem] bg-[#EAF8D8] text-emerald-700">
            <Trophy className="size-7" />
          </span>
          <h1 className="mt-4 font-Smooch text-3xl font-extrabold">
            {isNotFound ? "Room not opened yet" : "Could not load the room"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            {isNotFound
              ? "Be the first one in the stands — open this match room and start the chat."
              : serverMessage || "Something went wrong while loading this room."}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {isNotFound && (
              <Button
                type="button"
                onClick={() =>
                  openRoom.mutate(
                    { fixtureId },
                    { onSuccess: () => roomQuery.refetch() }
                  )
                }
                disabled={openRoom.isPending}
                className="h-auto rounded-full bg-[#0A110D] px-5 py-3 text-sm font-bold text-white hover:bg-emerald-600"
              >
                {openRoom.isPending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Opening...
                  </>
                ) : (
                  <>
                    Open this room
                    <ArrowUpRight className="size-4" />
                  </>
                )}
              </Button>
            )}
            <Button
              asChild
              variant="outline"
              className="h-auto rounded-full border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              <Link to="/rooms">
                <ArrowLeft className="size-4" />
                Back to rooms
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const { room, messages, polls, prediction, predictions, participants } =
    roomQuery.data;
  const finished = finishedStatuses.has(room.status);
  const status = statusLabel(room.status);
  const hasScore = room.homeScore !== null && room.awayScore !== null;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F4F6F0] font-poppins text-slate-900">
      <Navbar />

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 transition-colors hover:border-emerald-200 hover:text-emerald-700"
          >
            <ArrowLeft className="size-4" />
            All rooms
          </Link>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-500">
            <Users className="size-3.5 text-emerald-600" />
            {participants} in the room
          </span>
        </div>

        <section className="relative overflow-hidden rounded-[2rem] bg-[#070C09] p-5 text-white shadow-[0_30px_80px_-46px_rgba(7,12,9,0.9)] sm:p-7">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-emerald-500/20 blur-[100px]" />
            <div className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-[#C8FF3D]/15 blur-[100px]" />
          </div>

          <div className="relative flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
              <Trophy className="size-3.5 text-[#C8FF3D]" />
              {room.league || "Match room"}
            </span>
            <span
              className={
                status === "Live"
                  ? "inline-flex items-center gap-1.5 rounded-full bg-red-500/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-red-300"
                  : status === "Finished"
                    ? "inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/70"
                    : "inline-flex items-center gap-1.5 rounded-full bg-[#C8FF3D]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C8FF3D]"
              }
            >
              {status === "Live" && (
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
              )}
              {status}
            </span>
          </div>

          <div className="relative mt-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
            <div className="flex min-w-0 flex-col items-center gap-2.5">
              <TeamBadge name={room.homeTeam} logo={room.homeLogo} size="lg" />
              <span className="max-w-full truncate text-center font-Smooch text-lg font-bold sm:text-2xl">
                {room.homeTeam}
              </span>
            </div>

            <div className="flex flex-col items-center">
              <span className="font-Smooch text-4xl font-extrabold tracking-tight sm:text-5xl">
                {hasScore ? `${room.homeScore} - ${room.awayScore}` : "vs"}
              </span>
              <span className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                <Clock3 className="size-3 text-[#C8FF3D]" />
                {room.kickoff
                  ? formatDate(room.kickoff)
                  : status === "Upcoming"
                    ? "Kick-off soon"
                    : status}
              </span>
            </div>

            <div className="flex min-w-0 flex-col items-center gap-2.5">
              <TeamBadge name={room.awayTeam} logo={room.awayLogo} size="lg" />
              <span className="max-w-full truncate text-center font-Smooch text-lg font-bold sm:text-2xl">
                {room.awayTeam}
              </span>
            </div>
          </div>

          <p className="relative mt-6 flex items-center justify-center gap-1.5 border-t border-white/10 pt-4 text-[11px] font-semibold text-white/45">
            <CalendarDays className="size-3.5 text-[#C8FF3D]" />
            Room refreshes live every few seconds while you watch.
          </p>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="flex min-w-0 flex-col gap-5">
            <RoomChat fixtureId={fixtureId} messages={messages} />
          </div>

          <div className="flex flex-col gap-5">
            <RoomPrediction
              fixtureId={fixtureId}
              prediction={prediction}
              homeTeam={room.homeTeam}
              awayTeam={room.awayTeam}
              finished={finished}
            />

            <section className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                <div>
                  <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Fan polls
                  </span>
                  <h2 className="mt-1.5 font-Smooch text-2xl font-extrabold tracking-tight">
                    Room polls
                  </h2>
                </div>
                <AddRoomPoll fixtureId={fixtureId} disabled={finished} />
              </div>

              {polls.length === 0 ? (
                <div className="flex flex-col items-center rounded-[1.5rem] border border-dashed border-slate-300 bg-white/70 px-5 py-9 text-center">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#EAF8D8] text-emerald-700">
                    <ChartBar className="size-5" />
                  </span>
                  <h3 className="mt-3 font-Smooch text-xl font-bold">
                    No polls in this room
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-500">
                    Ask the fans a question and settle the debate in seconds.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {polls.map((poll) => (
                    <RoomPollCard
                      key={poll.id}
                      fixtureId={fixtureId}
                      poll={poll}
                      finished={finished}
                    />
                  ))}
                </div>
              )}
            </section>

            {predictions.length > 0 && (
              <section className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_-48px_rgba(5,46,22,0.3)]">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#EAF8D8] text-emerald-700">
                    <Trophy className="size-4" />
                  </span>
                  <div>
                    <p className="font-Smooch text-lg font-bold leading-none">
                      Fan picks
                    </p>
                    <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {predictions.length}{" "}
                      {predictions.length === 1 ? "fan" : "fans"} called it
                    </p>
                  </div>
                </div>

                <ul className="mt-4 flex max-h-64 flex-col gap-2 overflow-y-auto">
                  {predictions.map((item) => (
                    <li
                      key={`${item.user.id}-${item.pick}`}
                      className="flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-slate-50/60 px-3 py-2"
                    >
                      <img
                        src={item.user.image || "/loginimage.jpg"}
                        alt={`${item.user.first_Name} ${item.user.last_Name}`}
                        className="size-7 shrink-0 rounded-full object-cover ring-2 ring-white"
                      />
                      <span className="min-w-0 flex-1 truncate text-xs font-bold text-slate-700">
                        {item.user.first_Name} {item.user.last_Name}
                      </span>
                      <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-slate-600 ring-1 ring-slate-200">
                        {pickLabel(item.pick, room.homeTeam, room.awayTeam)}
                      </span>
                      {item.settled && (
                        <span
                          className={
                            item.points > 0
                              ? "shrink-0 text-[10px] font-extrabold text-emerald-700"
                              : "shrink-0 text-[10px] font-extrabold text-slate-400"
                          }
                        >
                          {item.points > 0 ? `+${item.points} pts` : "0 pts"}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
