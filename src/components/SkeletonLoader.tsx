interface SkeletonLoaderProps {
  count?: number
}

export default function SkeletonLoader({ count = 6 }: SkeletonLoaderProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl overflow-hidden animate-pulse"
        >
          <div className="h-48 bg-gray-700/50" />
          <div className="p-5 space-y-3">
            <div className="h-3 bg-gray-700/50 rounded w-1/4" />
            <div className="h-5 bg-gray-700/50 rounded w-3/4" />
            <div className="h-4 bg-gray-700/50 rounded w-full" />
            <div className="h-4 bg-gray-700/50 rounded w-2/3" />
            <div className="flex gap-2 mt-2">
              <div className="h-5 w-16 bg-gray-700/50 rounded" />
              <div className="h-5 w-16 bg-gray-700/50 rounded" />
              <div className="h-5 w-16 bg-gray-700/50 rounded" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
