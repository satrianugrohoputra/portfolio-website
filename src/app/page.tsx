import { Suspense } from 'react'
import { fetchGitHubRepos, GITHUB_USERNAME } from '@/lib/github'
import { projects } from '@/data/projects'
import ProjectShowcase from '@/components/ProjectShowcase'
import SkeletonLoader from '@/components/SkeletonLoader'
import HeroSection from '@/components/HeroSection'

async function ProjectShowcaseSection() {
  const repos = await fetchGitHubRepos(GITHUB_USERNAME)
  return <ProjectShowcase initialProjects={projects} githubRepos={repos} />
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Suspense
        fallback={
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <SkeletonLoader count={6} />
          </section>
        }
      >
        <ProjectShowcaseSection />
      </Suspense>
    </>
  )
}
