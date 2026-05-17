import type { Metadata } from "next";
import { Suspense } from "react";
import { CURATED_PROJECTS } from "@/data/projects";
import ProjectShowcase from "@/components/ProjectShowcase";
import SkeletonLoader from "@/components/SkeletonLoader";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "A curated collection of production-grade projects across AI/ML, Data Science, and Fullstack engineering.",
};

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      {/* Page header */}
      <div className="space-y-3 max-w-2xl">
        <p className="text-sm font-medium text-brand-400 uppercase tracking-widest">
          Portfolio
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
          All Projects
        </h1>
        <p className="text-surface-muted leading-relaxed">
          Production-grade work spanning machine learning pipelines, real-time
          data systems, and full-stack web applications. Each project is
          crafted with performance, scalability, and developer ergonomics in mind.
        </p>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-surface-border to-transparent" />

      {/* Project showcase with filter + search */}
      <Suspense fallback={<SkeletonLoader count={6} />}>
        <ProjectShowcase projects={CURATED_PROJECTS} />
      </Suspense>
    </div>
  );
}
