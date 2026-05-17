"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { FilterTabsProps, ProjectCategory } from "@/types";

const CATEGORIES: ProjectCategory[] = ["All", "AI/ML", "Data Science", "Fullstack"];

const CATEGORY_ICONS: Record<ProjectCategory, string> = {
  All: "⚡",
  "AI/ML": "🤖",
  "Data Science": "📊",
  Fullstack: "🏗️",
};

export default function FilterTabs({ activeCategory, onCategoryChange }: FilterTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="flex items-center gap-2 flex-wrap"
    >
      {CATEGORIES.map((category) => {
        const isActive = category === activeCategory;
        return (
          <button
            key={category}
            role="tab"
            aria-selected={isActive}
            onClick={() => onCategoryChange(category)}
            className={cn(
              "relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-brand-400",
              isActive
                ? "text-white"
                : "text-surface-muted hover:text-white hover:bg-white/5"
            )}
          >
            {/* Animated background pill */}
            {isActive && (
              <motion.span
                layoutId="active-tab-pill"
                className="absolute inset-0 rounded-full bg-brand-600 shadow-glow-sm"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative flex items-center gap-1.5">
              <span className="text-xs">{CATEGORY_ICONS[category]}</span>
              {category}
            </span>
          </button>
        );
      })}
    </div>
  );
}
