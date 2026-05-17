"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import FilterTabs from "@/components/FilterTabs";
import ProjectCard from "@/components/ProjectCard";
import { Project, ProjectCategory } from "@/types";

interface ProjectShowcaseProps {
  projects: Project[];
}

export default function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory =
        activeCategory === "All" || p.category === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        q === "" ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [projects, activeCategory, searchQuery]);

  const hasActiveFilter = activeCategory !== "All" || searchQuery !== "";

  return (
    <section id="projects" className="space-y-6">
      {/* Controls row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        {/* Filter tabs */}
        <FilterTabs
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Search input */}
        <div className="relative flex-1 w-full sm:max-w-xs ml-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-muted pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects…"
            className="w-full pl-9 pr-8 py-2 text-sm bg-surface-card border border-surface-border rounded-xl text-white placeholder:text-surface-muted focus:outline-none focus:border-brand-500/60 focus:ring-1 focus:ring-brand-500/30 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-surface-muted hover:text-white transition-colors"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-surface-muted">
          <span className="text-white font-medium">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "project" : "projects"} found
          {hasActiveFilter && (
            <button
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="ml-3 inline-flex items-center gap-1 text-brand-400 hover:text-brand-300 transition-colors"
            >
              <X className="w-3 h-3" />
              Clear filters
            </button>
          )}
        </p>
        <SlidersHorizontal className="w-4 h-4 text-surface-muted" />
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        {filtered.length > 0 ? (
          <motion.div
            key={`${activeCategory}-${searchQuery}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 gap-4 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-surface-card border border-surface-border flex items-center justify-center text-2xl">
              🔍
            </div>
            <div>
              <p className="text-white font-medium">No projects found</p>
              <p className="text-sm text-surface-muted mt-1">
                Try a different keyword or category
              </p>
            </div>
            <button
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="px-4 py-2 text-sm font-medium text-brand-400 border border-brand-500/40 rounded-lg hover:bg-brand-500/10 transition-colors"
            >
              Reset filters
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
