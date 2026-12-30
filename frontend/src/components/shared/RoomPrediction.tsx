import { useSubmitPrediction } from "@/hooks/RoomHook";
import type { RoomPredictionSummary } from "types/room.type";
import { Check, Loader2, Swords, Trophy } from "lucide-react";

type RoomPredictionProps = {
  fixtureId: number;
  prediction: RoomPredictionSummary;
  homeTeam: string;
  awayTeam: string;
  finished: boolean;
};

const picks = [
  { key: "home", label: "Home win" },
  { key: "draw", label: "Draw" },
  { key: "away", label: "Away win" },
] as const;

export default function RoomPrediction({
  fixtureId,
  prediction,
  homeTeam,
  awayTeam,
  finished,
}: RoomPredictionProps) {
  const mutation = useSubmitPrediction(fixtureId);
  const mine = prediction.mine;
  const locked = finished || mutation.isPending;

  const labelFor = (pick: (typeof picks)[number]["key"]) =>
    pick === "home" ? homeTeam : pick === "away" ? awayTeam : "Draw";

  const percent = (count: number) =>
    prediction.total > 0 ? Math.round((count / prediction.total) * 100) : 0;

  return (
    <section className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_-48px_rgba(5,46,22,0.3)]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#EAF8D8] text-emerald-700">
            <Swords className="size-4" />
          </span>
          <div>
            <p className="font-Smooch text-lg font-bold leading-none">
              Match prediction
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              {prediction.total} {prediction.total === 1 ? "pick" : "picks"} in
            </p>
          </div>
        </div>
        {mine?.settled ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF8D8] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">
            <Trophy className="size-3" />
            {mine.points} pts
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            {finished ? "Closed" : "Open"}
          </span>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-2.5">
        {picks.map((pick) => {
          const count = prediction.counts[pick.key];
          const pct = percent(count);
          const selected = mine?.pick === pick.key;
          const isOutcome = prediction.outcome === pick.key;

          return (
            <button
              key={pick.key}
              type="button"
              disabled={locked}
              onClick={() => mutation.mutate(pick.key)}
              className={
                selected
                  ? "group relative w-full overflow-hidden rounded-2xl border-2 border-[#0A110D] bg-white px-4 py-3 text-left transition disabled:cursor-not-allowed"
                  : isOutcome
                    ? "group relative w-full overflow-hidden rounded-2xl border border-emerald-300 bg-emerald-50/60 px-4 py-3 text-left transition hover:border-emerald-500 disabled:cursor-not-allowed"
                    : "group relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-left transition hover:border-emerald-300 hover:bg-white disabled:cursor-not-allowed"
              }
            >
              <div
                className={
                  isOutcome
                    ? "absolute inset-y-0 left-0 bg-emerald-500/15 transition-all duration-500"
                    : "absolute inset-y-0 left-0 bg-slate-900/[0.04] transition-all duration-500"
                }
                style={{ width: `${pct}%` }}
              />
              <div className="relative flex items-center justify-between gap-3">
                <span className="flex min-w-0 items-center gap-2">
                  {selected && (
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#0A110D] text-[#C8FF3D]">
                      <Check className="size-3.5" />
                    </span>
                  )}
                  <span className="truncate text-sm font-bold text-slate-800">
                    {labelFor(pick.key)}
                  </span>
                  {selected && (
                    <span className="rounded-full bg-[#EAF8D8] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-700">
                      Your pick
                    </span>
                  )}
                </span>
                <span className="shrink-0 text-xs font-extrabold text-slate-600">
                  {pct}%{" "}
                  <span className="font-semibold text-slate-400">
                    · {count}
                  </span>
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-400">
        {mutation.isPending ? (
          <>
            <Loader2 className="size-3.5 animate-spin text-emerald-600" />
            Saving your pick...
          </>
        ) : finished ? (
          <>
            <Check className="size-3.5 text-emerald-600" />
            Match finished — correct picks earn 3 points.
          </>
        ) : (
          <>
            <Check className="size-3.5 text-emerald-600" />
            Correct pick earns 3 points once the match ends.
          </>
        )}
      </p>
    </section>
  );
}
