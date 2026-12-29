import { Skeleton } from 'kalki-ui';
export const SkeletonPreviews = {
  basic: (
    <div className="flex w-full max-w-[230px] items-center gap-3.5">
      <Skeleton className="h-12 w-12 shrink-0 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-4/5" />
        <Skeleton className="h-3 w-3/5" />
      </div>
    </div>
  ),
};
