import SkeletonLoader from '@/components/SkeletonLoader'

export default function Loading() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="h-8 w-48 bg-gray-700/50 rounded animate-pulse mb-8" />
      <SkeletonLoader count={6} />
    </section>
  )
}
