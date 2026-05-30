'use client'

import { useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { Artwork } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'

interface ArtworkModalProps {
  artwork: Artwork | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function ArtworkModal({ artwork, onClose, onPrev, onNext }: ArtworkModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    },
    [onClose, onPrev, onNext]
  )

  useEffect(() => {
    if (artwork) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [artwork, handleKeyDown])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {artwork && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-background/95 backdrop-blur-lg"
            onClick={onClose}
          />

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-surface border border-border text-text-muted hover:text-white hover:border-accent transition-colors flex items-center justify-center"
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>

          {/* Prev */}
          <button
            onClick={onPrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-surface border border-border text-text-muted hover:text-white hover:border-accent transition-colors flex items-center justify-center"
            aria-label="Previous"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M11 4L6 9L11 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Next */}
          <button
            onClick={onNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-surface border border-border text-text-muted hover:text-white hover:border-accent transition-colors flex items-center justify-center"
            aria-label="Next"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M7 4L12 9L7 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Content */}
          <motion.div
            className="relative z-10 flex flex-col lg:flex-row gap-0 max-w-6xl w-full mx-6 max-h-[90vh] rounded-2xl overflow-hidden bg-surface border border-border"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            <div className="relative flex-1 min-h-[300px] lg:min-h-[500px] bg-background">
              <Image
                src={artwork.image}
                alt={artwork.title}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 75vw"
                priority
              />
            </div>

            {/* Metadata */}
            <div className="lg:w-72 xl:w-80 shrink-0 p-8 flex flex-col">
              <Badge variant="accent" className="self-start mb-4">{artwork.category}</Badge>
              <h2 className="text-white font-bold text-xl mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                {artwork.title}
              </h2>
              <p className="text-text-muted text-sm leading-relaxed mb-6">{artwork.description}</p>
              {artwork.tags.length > 0 && (
                <div>
                  <p className="text-text-muted text-xs uppercase tracking-widest mb-3">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {artwork.tags.map((tag) => (
                      <Badge key={tag} variant="outline">#{tag}</Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
