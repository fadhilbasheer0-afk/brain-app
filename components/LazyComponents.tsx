"use client";

import { Suspense, lazy } from 'react';
import { Skeleton } from '@/components/ui/Skeleton';

// Lazy load heavy components
const LiveClassCard = lazy(() => import('@/components/LiveClassCard').then(mod => ({ default: mod.LiveClassCard })));
const RecordedClassCard = lazy(() => import('@/components/RecordedClassCard').then(mod => ({ default: mod.RecordedClassCard })));
const AssignmentForm = lazy(() => import('@/components/AssignmentForm').then(mod => ({ default: mod.AssignmentForm })));
const DoubtBox = lazy(() => import('@/components/DoubtBox').then(mod => ({ default: mod.DoubtBox })));

// Loading skeletons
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

// Lazy loaded components with fallbacks
export const LazyLiveClassCard = (props: any) => (
  <Suspense fallback={<LiveClassCardSkeleton />}>
    <LiveClassCard {...props} />
  </Suspense>
);

export const LazyRecordedClassCard = (props: any) => (
  <Suspense fallback={<RecordedClassCardSkeleton />}>
    <RecordedClassCard {...props} />
  </Suspense>
);

export const LazyAssignmentForm = (props: any) => (
  <Suspense fallback={<AssignmentFormSkeleton />}>
    <AssignmentForm {...props} />
  </Suspense>
);

export const LazyDoubtBox = (props: any) => (
  <Suspense fallback={<DoubtBoxSkeleton />}>
    <DoubtBox {...props} />
  </Suspense>
);
