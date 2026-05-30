'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Artwork, ServiceCategory } from '@/lib/types'
import { CategoryDock } from './CategoryDock'
import { ArtworkModal } from './ArtworkModal'

const PAGE_SIZE = 8

interface GalleryGridProps {
  artworks: Artwork[]
}

export function GalleryGrid({ artworks }: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCategory>('All')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const sentinelRef = useRef<HTMLDivElement>(null)

  const filtered = activeCategory === 'All'
    ? artworks
    : artworks.filter((a) => a.category === activeCategory)

  const visible = filtered.slice(0, visibleCount)

  const loadMore = useCallback(() => {
    setVisibleCount((c) => Math.min(c + PAGE_SIZE, filtered.length))
  }, [filtered.length])

  // Reset count on category change
  useEffect(() => setVisibleCount(PAGE_SIZE), [activeCategory])

  // Infinite scroll
  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) loadMore() },
      { rootMargin: '200px' }
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [loadMore])

  const handlePrev = () => {
    if (selectedIndex === null) return
    setSelectedIndex((i) => ((i ?? 0) - 1 + visible.length) % visible.length)
  }
  const handleNext = () => {
    if (selectedIndex === null) return
    setSelectedIndex((i) => ((i ?? 0) + 1) % visible.length)
  }

  return (
    <>
      <div className="pb-28">
        {/* Column masonry */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3 p-4 md:p-6">
          <AnimatePresence>
            {visible.map((artwork, i) => (
              <motion.div
                key={artwork.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative break-inside-avoid rounded-xl overflow-hidden bg-surface border border-border cursor-pointer"
                onClick={() => setSelectedIndex(i)}
              >
                <div
                  className="relative"
                  style={{
                    aspectRatio: i % 5 === 0 ? '3/4' : i % 3 === 0 ? '4/5' : i % 7 === 0 ? '1/1' : '16/10',
                  }}
                >
                  <Image
                    src={artwork.image}
                    alt={artwork.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/55 transition-colors duration-300" />
                  <div className="absolute inset-0 p-3 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-accent text-[10px] font-semibold uppercase tracking-widest mb-1">{artwork.category}</p>
                    <p className="text-white font-semibold text-sm leading-tight">{artwork.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Infinite scroll sentinel */}
        {visibleCount < filtered.length && (
          <div ref={sentinelRef} className="h-8" />
        )}

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="flex items-center justify-center h-64 text-text-muted">
            No artworks in this category yet.
          </div>
        )}
      </div>

      {/* CategoryDock — stays above modal */}
      <CategoryDock activeCategory={activeCategory} onCategoryChange={(cat) => setActiveCategory(cat)} />

      {/* Artwork modal */}
      <ArtworkModal
        artwork={selectedIndex !== null ? visible[selectedIndex] : null}
        onClose={() => setSelectedIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </>
  )
}
