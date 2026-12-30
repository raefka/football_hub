import { useVoteRoomPoll } from "@/hooks/RoomHook";
import { formatDate } from "@/lib/utils";
import type { RoomPoll } from "types/room.type";
import { Check, Clock3, Loader2, Users } from "lucide-react";

type RoomPollCardProps = {
  fixtureId: number;
  poll: RoomPoll;
  finished: boolean;
};

export default function RoomPollCard({
  fixtureId,
  poll,
  finished,
}: RoomPollCardProps) {
  const mutation = useVoteRoomPoll(fixtureId);
  const closed = finished || poll.expire;
  const pendingOption = mutation.isPending ? mutation.variables?.option : null;

  const percent = (count: number) =>
    poll.totalVotes > 0 ? Math.round((count / poll.totalVotes) * 100) : 0;

  return (
    <article className="rounded-[1.5rem] border border-slate-200 bg-white p-4 shadow-[0_20px_50px_-46px_rgba(5,46,22,0.35)] sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <img
            src={poll.author.image || "/loginimage.jpg"}
            alt={`${poll.author.first_Name} ${poll.author.last_Name}`}
            className="size-8 shrink-0 rounded-full object-cover ring-2 ring-[#EAF8D8]"
          />
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-slate-700">
              {poll.author.first_Name} {poll.author.last_Name}
            </p>
            <p className="flex items-center gap-1 text-[10px] font-semibold text-slate-400">
              <Clock3 className="size-3" />
              {formatDate(poll.created_At)}
            </p>
          </div>
        </div>
        {closed ? (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
            <Check className="size-3" />
            Closed
          </span>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Live
          </span>
        )}
      </div>

      <h3 className="mt-3 font-Smooch text-lg font-bold leading-snug text-slate-900">
        {poll.content}
      </h3>

      <div className="mt-4 flex flex-col gap-2">
        {poll.options.map((option) => {
          const count = poll.votesCount[option] ?? 0;
          const pct = percent(count);
          const mine = poll.myVote === option;
          const showResults = closed || poll.myVote !== null;

          return (
            <button
              key={option}
              type="button"
              disabled={closed || mutation.isPending}
              onClick={() => mutation.mutate({ pollId: poll.id, option })}
              className={
                mine
                  ? "relative w-full overflow-hidden rounded-2xl border-2 border-[#0A110D] bg-white px-3.5 py-2.5 text-left transition disabled:cursor-not-allowed"
                  : "relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-left transition hover:border-emerald-300 hover:bg-white disabled:cursor-not-allowed"
              }
            >
              {showResults && (
                <div
                  className="absolute inset-y-0 left-0 bg-emerald-500/15 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              )}
              <div className="relative flex items-center justify-between gap-3">
                <span className="flex min-w-0 items-center gap-2">
                  {pendingOption === option ? (
                    <Loader2 className="size-3.5 shrink-0 animate-spin text-emerald-600" />
                  ) : mine ? (
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[#0A110D] text-[#C8FF3D]">
                      <Check className="size-3" />
                    </span>
                  ) : null}
                  <span className="truncate text-sm font-semibold text-slate-700">
                    {option}
                  </span>
                </span>
                {showResults && (
                  <span className="shrink-0 text-xs font-bold text-emerald-700">
                    {pct}%{" "}
                    <span className="font-medium text-slate-400">· {count}</span>
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Users className="size-3.5 text-emerald-600" />
          {poll.totalVotes} {poll.totalVotes === 1 ? "vote" : "votes"}
        </span>
        <span>
          {poll.endsAt && !closed
            ? `Closes ${formatDate(poll.endsAt)}`
            : poll.myVote
              ? "Your vote is locked in"
              : "Tap an option to vote"}
        </span>
      </div>
    </article>
  );
}
