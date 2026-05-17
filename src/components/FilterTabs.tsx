'use client'

import { ProjectCategory } from '@/types'
import { motion } from 'framer-motion'

interface FilterTabsProps {
  categories: ProjectCategory[]
  activeCategory: ProjectCategory
  onCategoryChange: (cat: ProjectCategory) => void
}

export default function FilterTabs({
  categories,
  activeCategory,
  onCategoryChange,
}: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const isActive = cat === activeCategory
        return (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors focus:outline-none ${
              isActive ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="activeFilterTab"
                className="absolute inset-0 bg-purple-600 rounded-full"
                style={{ zIndex: -1 }}
              />
            )}
            <span className="relative z-10">{cat}</span>
          </button>
        )
      })}
    </div>
  )
}
