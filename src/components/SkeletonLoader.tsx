import { cn } from "@/lib/utils";
import { SkeletonLoaderProps } from "@/types";

function SkeletonPulse({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md bg-surface-border",
        "after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-white/5 after:to-transparent",
        "after:animate-shimmer after:bg-[length:200%_100%]",
        className
      )}
    />
  );
}

function ProjectCardSkeleton() {
  return (
    <div className="rounded-2xl border border-surface-border bg-surface-card overflow-hidden">
      {/* Image area */}
      <SkeletonPulse className="w-full h-48" />

      <div className="p-5 space-y-3">
        {/* Category badge */}
        <SkeletonPulse className="h-5 w-20 rounded-full" />

        {/* Title */}
        <div className="space-y-2">
          <SkeletonPulse className="h-5 w-3/4" />
          <SkeletonPulse className="h-5 w-1/2" />
        </div>

        {/* Description lines */}
        <div className="space-y-1.5 pt-1">
          <SkeletonPulse className="h-3.5 w-full" />
          <SkeletonPulse className="h-3.5 w-full" />
          <SkeletonPulse className="h-3.5 w-2/3" />
        </div>

        {/* Tags */}
        <div className="flex gap-2 pt-1">
          <SkeletonPulse className="h-6 w-16 rounded-full" />
          <SkeletonPulse className="h-6 w-20 rounded-full" />
          <SkeletonPulse className="h-6 w-14 rounded-full" />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <SkeletonPulse className="h-9 flex-1 rounded-lg" />
          <SkeletonPulse className="h-9 w-9 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export default function SkeletonLoader({ count = 6 }: SkeletonLoaderProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProjectCardSkeleton key={i} />
      ))}
    </div>
  );
}
