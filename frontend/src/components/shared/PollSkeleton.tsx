import { Skeleton } from "@/components/ui/skeleton";

const PollCardSkeleton = () => {
  return (
    <div className="flex flex-col gap-3 p-6 max-w-[850px] bg-white shadow-sm shadow-slate-400 rounded-3xl">
      
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Skeleton className="size-9 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-5 w-44" />
            <Skeleton className="h-4 w-36" />
          </div>
        </div>
        <Skeleton className="size-9 rounded-2xl" />
      </div>

      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-[90%]" />
      </div>

      <Skeleton className="h-4 w-32" />

      <div className="flex flex-col gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <div className="flex justify-between">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-10" />
            </div>
            <Skeleton className="h-3 w-full rounded-full" />
          </div>
        ))}
      </div>

      <div className="flex gap-3 mt-3">
        <Skeleton className="h-9 w-32 rounded-2xl" />
        <Skeleton className="h-9 w-24 rounded-2xl" />
      </div>
    </div>
  );
};

export default PollCardSkeleton;
