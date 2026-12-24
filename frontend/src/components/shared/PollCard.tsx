import { formatDate } from "@/lib/utils";
import type { user } from "types/user.type";
import { useDeletePoll, useExpiration } from "@/hooks/PollHook";
import { UserStore } from "../../../stores/UserStore";
import { Check, Clock3, Loader2, Trash2, Users } from "lucide-react";
import AddVote from "./AddVote";

interface PollCardProps {
  id: number;
  content: string;
  created_At: string;
  expire: boolean;
  author: user;
  options: string[];
  votesCount?: { [key: string]: number };
  totalVotes?: number;
}

export default function PollCard({
  id,
  content,
  created_At,
  expire,
  author,
  options,
  votesCount = {},
  totalVotes = 0,
}: PollCardProps) {
  const expirationMutation = useExpiration({ pollId: id });
  const deleteMutation = useDeletePoll({ pollId: id });
  const { currentUser } = UserStore((state) => state);
  const isAuthor = currentUser.id === author.id;

  const percent = (value: number) =>
    totalVotes > 0 ? Math.ceil((value / totalVotes) * 100) : 0;

  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_-46px_rgba(5,46,22,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-[0_28px_70px_-36px_rgba(5,46,22,0.35)] sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={author.image || "/loginimage.jpg"}
            alt={`${author.first_Name} ${author.last_Name}`}
            className="size-11 shrink-0 rounded-full object-cover ring-2 ring-[#EAF8D8]"
          />
          <div className="min-w-0">
            <p className="truncate font-Smooch text-lg font-bold leading-tight">
              {author.first_Name} {author.last_Name}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-slate-400">
              <Clock3 className="size-3.5" />
              {formatDate(created_At)}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {expire ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              <Check className="size-3" />
              Finished
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              Open
            </span>
          )}
          {!expire && isAuthor && (
            <button
              type="button"
              onClick={() => deleteMutation.mutate()}
              disabled={deleteMutation.isPending}
              aria-label="Delete poll"
              className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-400 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
            >
              {deleteMutation.isPending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Trash2 className="size-4" />
              )}
            </button>
          )}
        </div>
      </div>

      <h3 className="mt-4 font-Smooch text-xl font-bold leading-snug text-slate-900">
        {content}
      </h3>

      {expire ? (
        <div className="mt-5">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
              <Users className="size-3.5 text-emerald-600" />
              Final results
            </span>
            <span className="rounded-full bg-[#EAF8D8] px-3 py-1 text-xs font-bold text-emerald-700">
              {totalVotes} {totalVotes === 1 ? "vote" : "votes"}
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-3.5">
            {options.map((option, index) => {
              const value = votesCount?.[option] ?? 0;
              const pct = percent(value);
              return (
                <div key={`${option}-${index}`} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-semibold text-slate-700">{option}</span>
                    <span className="shrink-0 font-bold text-emerald-700">
                      {pct}%{" "}
                      <span className="font-medium text-slate-400">
                        · {value} {value === 1 ? "vote" : "votes"}
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-[#C8FF3D] transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <>
          <div className="mt-5 flex flex-col gap-2">
            {options.map((opt, index) => (
              <div
                key={`${opt}-${index}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 px-4 py-3"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-[11px] font-extrabold text-emerald-700">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-sm font-semibold text-slate-700">
                  {opt}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <AddVote options={options} pollId={id} />
            {isAuthor && (
              <button
                type="button"
                onClick={() => expirationMutation.mutate()}
                disabled={expirationMutation.isPending}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-bold text-slate-600 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:opacity-50"
              >
                {expirationMutation.isPending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Clock3 className="size-4" />
                )}
                Expire poll
              </button>
            )}
          </div>
        </>
      )}
    </article>
  );
}
