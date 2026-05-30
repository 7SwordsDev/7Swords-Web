'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Artwork, ServiceCategory } from '@/lib/types'
import { cn } from '@/lib/utils'

const CATEGORIES: Array<ServiceCategory> = [
  'Character Design',
  'Environment Art',
  'Concept Art',
  'Illustration',
  'UI/UX Art',
  'Props & Assets',
  'Marketing Art',
  'Spine Animation',
]

interface GallerySectionProps {
  artworks: Artwork[]
}

export function GallerySection({ artworks }: GallerySectionProps) {
  const [active, setActive] = useState<'All' | ServiceCategory>('All')

  const filtered = active === 'All'
    ? artworks.slice(0, 12)
    : artworks.filter(a => a.category === active).slice(0, 12)

  return (
    <section id="gallery" className="bg-[#080808]">

      {/* Section label */}
      <div className="px-5 md:px-8 py-8 flex items-center justify-between border-b border-white/[0.05]">
        <h2
          className="text-white text-sm font-bold tracking-[0.25em] uppercase"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          Gallery
        </h2>
        <Link href="/gallery"
          className="text-white/35 hover:text-white text-xs font-medium tracking-[0.2em] uppercase transition-colors">
          Explore All
        </Link>
      </div>

      {/* Layout: left gallery + right category tiles */}
      <div className="flex flex-col md:flex-row">

        {/* ── Left: artwork grid ────────────────────────────────── */}
        <div className="flex-1 min-w-0">
          <div className="grid grid-cols-3 md:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((artwork, i) => (
                <motion.div
                  key={artwork.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, delay: i * 0.03 }}
                >
                  <Link href="/gallery" className="group relative block aspect-square overflow-hidden bg-[#111]">
                    <Image
                      src={artwork.image}
                      alt={artwork.title}
                      fill
                      className="object-cover transition-all duration-500 group-hover:scale-[1.08] group-hover:brightness-110"
                      sizes="(max-width: 768px) 33vw, 20vw"
                      loading={i < 4 ? 'eager' : 'lazy'}
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/55 transition-colors duration-300" />
                    <div className="absolute inset-0 flex flex-col justify-end p-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-[8px] font-bold tracking-[0.2em] uppercase mb-0.5" style={{ color: '#FFAE00' }}>
                        {artwork.category}
                      </p>
                      <p className="text-white text-[11px] font-semibold leading-tight line-clamp-2"
                        style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                        {artwork.title}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* ── Right: category tiles — Coffee Stain "family" style ── */}
        <div className="md:w-48 lg:w-56 xl:w-64 shrink-0 flex flex-col border-l border-white/[0.05]">

          {/* "All" tile */}
          <button
            onClick={() => setActive('All')}
            className={cn(
              'group relative flex-1 flex flex-col justify-end p-4 text-left border-b border-white/[0.05] transition-colors duration-200 min-h-[56px]',
              active === 'All' ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
            )}
          >
            {active === 'All' && (
              <motion.div layoutId="cat-bar" className="absolute left-0 top-0 bottom-0 w-[2px]"
                style={{ background: '#FFAE00' }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
            )}
            <span className={cn(
              'text-xs font-bold tracking-[0.15em] uppercase transition-colors',
              active === 'All' ? 'text-white' : 'text-white/40 group-hover:text-white/70'
            )} style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              All Work
            </span>
            <span className="text-[10px] text-white/20 mt-0.5">{artworks.length}</span>
          </button>

          {/* Category tiles — equal height squares */}
          {CATEGORIES.map(cat => {
            const count   = artworks.filter(a => a.category === cat).length
            const isActive = active === cat
            // Sample image from this category
            const sample  = artworks.find(a => a.category === cat)

            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={cn(
                  'group relative flex-1 text-left overflow-hidden border-b border-white/[0.05] transition-all duration-200 min-h-[56px]',
                  isActive ? 'bg-white/[0.06]' : 'hover:bg-white/[0.04]'
                )}
              >
                {/* Background image hint */}
                {sample && (
                  <div className="absolute inset-0">
                    <Image
                      src={sample.image}
                      alt=""
                      fill
                      className={cn('object-cover transition-all duration-500',
                        isActive ? 'opacity-[0.12] scale-105' : 'opacity-0 group-hover:opacity-[0.08] group-hover:scale-105'
                      )}
                      sizes="64px"
                    />
                  </div>
                )}

                {/* Active indicator bar */}
                {isActive && (
                  <motion.div layoutId="cat-bar" className="absolute left-0 top-0 bottom-0 w-[2px]"
                    style={{ background: '#FFAE00' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                )}

                <div className="relative z-10 p-4 flex flex-col justify-end h-full">
                  <span
                    className={cn(
                      'text-[11px] font-bold leading-tight transition-colors',
                      isActive ? 'text-white' : 'text-white/40 group-hover:text-white/75'
                    )}
                    style={{ fontFamily: 'var(--font-space-grotesk)', letterSpacing: '0.05em' }}
                  >
                    {cat}
                  </span>
                  <span className="text-[9px] text-white/20 mt-0.5 tabular-nums">{count}</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Mobile: horizontal category scroll */}
      <div className="md:hidden flex gap-2 overflow-x-auto px-5 py-4 border-t border-white/[0.05]"
        style={{ scrollbarWidth: 'none' }}>
        {(['All', ...CATEGORIES] as Array<'All' | ServiceCategory>).map(cat => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              'shrink-0 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.15em] uppercase border transition-colors whitespace-nowrap',
              active === cat
                ? 'border-[#FFAE00] text-[#FFAE00] bg-[#FFAE00]/10'
                : 'border-white/15 text-white/40 hover:text-white'
            )}
          >
            {cat}
          </button>
        ))}
      </div>
    </section>
  )
}
