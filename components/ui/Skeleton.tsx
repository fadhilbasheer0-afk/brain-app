// Simple skeleton component for loading states
export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={`animate-pulse rounded-md bg-gray-200 dark:bg-gray-700 ${className}`} />
  );
}

// Loading skeletons for different components
export const LiveClassCardSkeleton = () => (
  <div className="rounded-xl border border-gray-200 p-6 space-y-4">
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-1/2" />
    <Skeleton className="h-8 w-full" />
  </div>
);

export const RecordedClassCardSkeleton = () => (
  <div className="rounded-xl border border-gray-200 p-6 space-y-4">
    <Skeleton className="h-32 w-full rounded-lg" />
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-1/2" />
  </div>
);

export const AssignmentFormSkeleton = () => (
  <div className="rounded-xl border border-gray-200 p-6 space-y-4">
    <Skeleton className="h-6 w-1/3" />
    <Skeleton className="h-10 w-full" />
    <Skeleton className="h-20 w-full" />
    <Skeleton className="h-10 w-1/4" />
  </div>
);

export const DoubtBoxSkeleton = () => (
  <div className="rounded-xl border border-gray-200 p-6 space-y-4">
    <Skeleton className="h-6 w-1/3" />
    <Skeleton className="h-20 w-full" />
    <Skeleton className="h-10 w-1/4" />
  </div>
);
