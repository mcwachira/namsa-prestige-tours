import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-md bg-muted/60",
        className
      )}
    />
  );
}

/** Skeleton for a tour card */
export function TourCardSkeleton() {
  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm" aria-hidden="true">
      <Skeleton className="h-56 rounded-none" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-5 w-3/4" />
        <div className="flex gap-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-16" />
        </div>
        <div className="flex justify-between items-center pt-2">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-8 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}

/** Skeleton for a blog card */
export function BlogCardSkeleton() {
  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm" aria-hidden="true">
      <Skeleton className="h-48 rounded-none" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-2/3" />
        <div className="flex gap-3 pt-1">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
    </div>
  );
}

/** Skeleton grid for tours listing */
export function ToursGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
      role="status"
      aria-label="Loading tours…"
    >
      {Array.from({ length: count }).map((_, i) => (
        <TourCardSkeleton key={i} />
      ))}
    </div>
  );
}

/** Skeleton for hero section */
export function HeroSkeleton() {
  return (
    <div className="relative min-h-screen flex items-center justify-center" aria-hidden="true">
      <Skeleton className="absolute inset-0 rounded-none" />
    </div>
  );
}

/** Skeleton for page header banner */
export function PageHeaderSkeleton() {
  return (
    <div className="pt-32 pb-16 bg-muted" aria-hidden="true">
      <div className="container mx-auto text-center space-y-4">
        <Skeleton className="h-3 w-32 mx-auto" />
        <Skeleton className="h-12 w-64 mx-auto" />
        <Skeleton className="h-5 w-80 mx-auto" />
      </div>
    </div>
  );
}

/** Skeleton for a single detail page */
export function DetailPageSkeleton() {
  return (
    <div className="container mx-auto py-12" role="status" aria-label="Loading content…">
      <Skeleton className="h-[50vh] rounded-2xl mb-10" />
      <div className="flex gap-12">
        <div className="flex-1 space-y-4">
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/6" />
        </div>
        <Skeleton className="w-80 h-96 rounded-2xl shrink-0" />
      </div>
    </div>
  );
}