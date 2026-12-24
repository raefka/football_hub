import { Skeleton } from "@/components/ui/skeleton";

const PostSkeleton = () => {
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
        <Skeleton className="hidden h-6 w-20 rounded-full bg-slate-200/60 sm:block" />
      </div>

      <div className="mt-1 flex flex-col gap-2">
        <Skeleton className="h-3.5 w-full rounded-lg bg-slate-200/70" />
        <Skeleton className="h-3.5 w-[92%] rounded-lg bg-slate-200/70" />
        <Skeleton className="h-3.5 w-[76%] rounded-lg bg-slate-200/70" />
      </div>

      <Skeleton className="h-64 w-full rounded-2xl bg-slate-200/70" />

      <div className="flex items-center gap-2 border-t border-slate-100 pt-4">
        <Skeleton className="h-8 w-20 rounded-full bg-slate-200/70" />
        <Skeleton className="h-8 w-24 rounded-full bg-slate-200/70" />
      </div>
    </div>
  );
};

export default PostSkeleton;
