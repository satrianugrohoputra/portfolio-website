'use client'

import { Project, GitHubRepo, ProjectCategory } from '@/types'
import { CATEGORIES } from '@/data/projects'
import FilterTabs from './FilterTabs'
import ProjectCard from './ProjectCard'
import { useState } from 'react'
import { motion } from 'framer-motion'

interface ProjectShowcaseProps {
  initialProjects: Project[]
  githubRepos: GitHubRepo[]
}

export default function ProjectShowcase({
  initialProjects,
  githubRepos,
}: ProjectShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProjects = initialProjects.filter((project) => {
    const matchesCategory =
      activeCategory === 'All' || project.category === activeCategory
    const query = searchQuery.toLowerCase()
    const matchesSearch =
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  })

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Section header */}
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
        <p className="text-gray-400 mt-2">
          A selection of things I have built recently
        </p>
      </div>

      {/* Controls row */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-8">
        <FilterTabs
          categories={CATEGORIES}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        <input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search projects..."
          className="bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 w-full sm:w-64"
        />
      </div>

      {/* Projects grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8"
      >
        {filteredProjects.length === 0 ? (
          <div className="col-span-full text-center text-gray-500 py-16">
            No projects found matching your criteria.
          </div>
        ) : (
          filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))
        )}
      </motion.div>

      {/* GitHub Activity section */}
      {githubRepos.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-bold text-white mb-2">
            GitHub Activity
          </h2>
          <p className="text-gray-400 mb-6">Latest public repositories</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {githubRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors group"
              >
                <h3 className="text-white font-semibold group-hover:text-purple-400 transition-colors">
                  {repo.name}
                </h3>
                {repo.description && (
                  <p className="text-gray-400 text-sm mt-1 line-clamp-2">
                    {repo.description}
                  </p>
                )}
                <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
                  {repo.language && <span>{repo.language}</span>}
                  <span>★ {repo.stargazers_count}</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
    </section>
  )
}
