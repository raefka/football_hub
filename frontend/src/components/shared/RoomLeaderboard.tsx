import { useLeaderboard } from "@/hooks/RoomHook";
import { Loader2, Trophy } from "lucide-react";

export default function RoomLeaderboard() {
  const { data, isLoading } = useLeaderboard();

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_24px_60px_-48px_rgba(5,46,22,0.3)]">
      <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-4">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#EAF8D8] text-emerald-700">
          <Trophy className="size-4" />
        </span>
        <div>
          <p className="font-Smooch text-lg font-bold leading-none">
            Prediction leaderboard
          </p>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            Top callers
          </p>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center gap-2 px-5 py-8 text-sm font-semibold text-slate-400">
          <Loader2 className="size-4 animate-spin" />
          Loading standings...
        </div>
      ) : !data || data.length === 0 ? (
        <p className="px-5 py-8 text-center text-sm leading-relaxed text-slate-400">
          No settled predictions yet. Be the first to call it right.
        </p>
      ) : (
        <ol className="divide-y divide-slate-100">
          {data.map((entry, index) => (
            <li key={entry.user.id} className="flex items-center gap-3 px-5 py-3">
              <span
                className={
                  index === 0
                    ? "grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#0A110D] text-xs font-extrabold text-[#C8FF3D]"
                    : "grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-slate-100 text-xs font-extrabold text-slate-500"
                }
              >
                {index + 1}
              </span>
              <img
                src={entry.user.image || "/loginimage.jpg"}
                alt={`${entry.user.first_Name} ${entry.user.last_Name}`}
                className="size-8 shrink-0 rounded-full object-cover ring-2 ring-[#EAF8D8]"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-slate-800">
                  {entry.user.first_Name} {entry.user.last_Name}
                </p>
                <p className="text-[11px] font-semibold text-slate-400">
                  {entry.correct}/{entry.total} correct · {entry.accuracy}%
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-[#EAF8D8] px-2.5 py-1 text-xs font-extrabold text-emerald-700">
                {entry.points} pts
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
