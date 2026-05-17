"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Github, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProjectCardProps } from "@/types";

const CATEGORY_COLORS: Record<string, string> = {
  "AI/ML": "bg-violet-500/15 text-violet-300 border-violet-500/30",
  "Data Science": "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  Fullstack: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
};

/** Staggered entrance + continuous anti-gravity float */
const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: index * 0.08,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const floatVariants = {
  rest: { y: 0 },
  float: {
    y: [-4, 4, -4],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const { title, description, category, image_url, tags, live_url, repo_url, featured } =
    project;

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
      className="group relative rounded-2xl border border-surface-border bg-surface-card overflow-hidden cursor-pointer"
      style={{
        boxShadow:
          "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
      }}
    >
      {/* Glassmorphism hover glow overlay */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-brand-500/5 via-transparent to-brand-600/5" />

      {/* Featured badge */}
      {featured && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 backdrop-blur-sm">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span className="text-xs font-medium text-amber-300">Featured</span>
        </div>
      )}

      {/* Image with floating animation on hover */}
      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-surface to-surface-border">
        <motion.div
          variants={floatVariants}
          initial="rest"
          whileHover="float"
          className="h-full"
        >
          <Image
            src={image_url}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </motion.div>
        {/* Gradient fade at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface-card to-transparent" />
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        {/* Category badge */}
        <span
          className={cn(
            "inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full border",
            CATEGORY_COLORS[category] ?? "bg-brand-500/15 text-brand-300 border-brand-500/30"
          )}
        >
          {category}
        </span>

        {/* Title */}
        <h3 className="text-base font-semibold text-white leading-snug line-clamp-2 group-hover:text-brand-300 transition-colors duration-200">
          {title}
        </h3>

        {/* Description */}
        <p className="text-sm text-surface-muted leading-relaxed line-clamp-3">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs rounded-md bg-white/5 text-surface-muted border border-white/10"
            >
              {tag}
            </span>
          ))}
          {tags.length > 4 && (
            <span className="px-2 py-0.5 text-xs rounded-md bg-white/5 text-surface-muted border border-white/10">
              +{tags.length - 4}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2">
          {live_url && (
            <a
              href={live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-brand-600 hover:bg-brand-500 rounded-lg transition-all duration-200 shadow-glow-sm hover:shadow-glow"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          )}
          {repo_url && (
            <a
              href={repo_url}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-surface-muted hover:text-white border border-surface-border hover:border-brand-500/50 rounded-lg transition-all duration-200",
                live_url ? "w-9" : "flex-1"
              )}
              aria-label="View source code"
            >
              <Github className="w-3.5 h-3.5" />
              {!live_url && "Source"}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
