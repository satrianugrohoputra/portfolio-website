import SkeletonLoader from "@/components/SkeletonLoader";

/**
 * Next.js route-level loading UI.
 * Shown via React Suspense while async Server Components resolve.
 * Mirrors the exact grid layout of the Home page project section.
 */
export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
      {/* Hero skeleton */}
      <div className="space-y-5 max-w-2xl">
        <div className="h-5 w-28 rounded-full bg-surface-border animate-pulse" />
        <div className="space-y-3">
          <div className="h-12 w-3/4 rounded-xl bg-surface-border animate-pulse" />
          <div className="h-12 w-1/2 rounded-xl bg-surface-border animate-pulse" />
        </div>
        <div className="space-y-2">
          <div className="h-4 w-full max-w-lg rounded-md bg-surface-border animate-pulse" />
          <div className="h-4 w-4/5 max-w-lg rounded-md bg-surface-border animate-pulse" />
        </div>
        <div className="flex gap-3 pt-2">
          <div className="h-11 w-36 rounded-xl bg-surface-border animate-pulse" />
          <div className="h-11 w-28 rounded-xl bg-surface-border animate-pulse" />
        </div>
      </div>

      {/* Stats row skeleton */}
      <div className="grid grid-cols-3 gap-4 max-w-sm">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="space-y-1">
            <div className="h-7 w-16 rounded-lg bg-surface-border animate-pulse" />
            <div className="h-3 w-12 rounded-md bg-surface-border animate-pulse" />
          </div>
        ))}
      </div>

      {/* Filter tabs skeleton */}
      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-8 rounded-full bg-surface-border animate-pulse"
            style={{ width: `${[56, 72, 100, 80][i]}px` }}
          />
        ))}
      </div>

      {/* Project grid skeleton */}
      <SkeletonLoader count={6} />
    </div>
  );
}
