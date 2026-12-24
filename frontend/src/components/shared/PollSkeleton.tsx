import { Skeleton } from "@/components/ui/skeleton";

const PollCardSkeleton = () => {
  return (
    <div className="flex flex-col gap-4 rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_24px_60px_-46px_rgba(5,46,22,0.3)] sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Skeleton className="size-11 rounded-full bg-slate-200/80" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-36 rounded-lg bg-slate-200/80" />
            <Skeleton className="h-3 w-24 rounded-lg bg-slate-200/60" />
          </div>
        </div>
        <Skeleton className="h-6 w-20 rounded-full bg-slate-200/60" />
      </div>

      <Skeleton className="h-5 w-[85%] rounded-lg bg-slate-200/80" />

      <div className="flex flex-col gap-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full rounded-2xl bg-slate-200/60" />
        ))}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <Skeleton className="h-10 w-24 rounded-full bg-slate-200/70" />
        <Skeleton className="h-10 w-28 rounded-full bg-slate-200/60" />
      </div>
    </div>
  );
};

export default PollCardSkeleton;
