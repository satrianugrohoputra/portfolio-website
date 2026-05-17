import { Suspense } from 'react'
import { projects } from '@/data/projects'
import ProjectShowcase from '@/components/ProjectShowcase'
import SkeletonLoader from '@/components/SkeletonLoader'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Projects | Portfolio',
  description:
    'Browse all projects across AI/ML, Data Science, and Fullstack categories.',
}

export default function ProjectsPage() {
  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
          All Projects
        </h1>
        <p className="text-gray-400 text-lg mb-12">
          Browse everything I have built, filtered by category or keyword.
        </p>
      </div>
      <Suspense
        fallback={
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
            <SkeletonLoader count={9} />
          </section>
        }
      >
        <ProjectShowcase initialProjects={projects} githubRepos={[]} />
      </Suspense>
    </div>
  )
}
