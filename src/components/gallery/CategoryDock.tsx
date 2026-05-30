'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ServiceCategory } from '@/lib/types'

const categories: Array<'All' | ServiceCategory> = [
  'All',
  'Character Design',
  'Environment Art',
  'Concept Art',
  'Illustration',
  'UI/UX Art',
  'Props & Assets',
  'Marketing Art',
  'Spine Animation',
]

interface CategoryDockProps {
  activeCategory: 'All' | ServiceCategory
  onCategoryChange: (cat: 'All' | ServiceCategory) => void
}

export function CategoryDock({ activeCategory, onCategoryChange }: CategoryDockProps) {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30 px-4 w-full flex justify-center pointer-events-none">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 300, damping: 28 }}
        className="pointer-events-auto flex items-center gap-0.5 p-1.5 rounded-2xl overflow-x-auto max-w-full"
        style={{
          scrollbarWidth: 'none',
          background: 'rgba(17,17,17,0.85)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          border: '1px solid rgba(255,255,255,0.06)',
          boxShadow: '0 8px 40px rgba(0,0,0,0.6), 0 0 0 0.5px rgba(255,255,255,0.04) inset, 0 0 24px rgba(255,107,53,0.05)',
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={cn(
              'relative shrink-0 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors duration-150',
              activeCategory === cat ? 'text-white' : 'text-text-muted hover:text-text'
            )}
          >
            {activeCategory === cat && (
              <motion.div
                layoutId="dock-active"
                className="absolute inset-0 rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, #FF6B35 0%, #FF8555 100%)',
                  boxShadow: '0 2px 12px rgba(255,107,53,0.4)',
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{cat}</span>
          </button>
        ))}
      </motion.div>
    </div>
  )
}
