'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArtworkModal } from '@/components/gallery/ArtworkModal'
import { Artwork } from '@/lib/types'

interface ProjectGalleryProps {
  images: string[]
  projectTitle: string
}

export function ProjectGallery({ images, projectTitle }: ProjectGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const artworks: Artwork[] = images.map((img, i) => ({
    id: `pg-${i}`,
    title: `${projectTitle} — ${i + 1}`,
    category: 'Character Design',
    image: img,
    description: '',
    tags: [],
  }))

  return (
    <section className="py-16 bg-surface">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-8">Project Gallery</p>
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {images.map((img, i) => (
            <div
              key={i}
              className="group relative break-inside-avoid rounded-xl overflow-hidden bg-background border border-border cursor-pointer"
              onClick={() => setSelectedIndex(i)}
              style={{ aspectRatio: i % 3 === 0 ? '4/3' : '3/4' }}
            >
              <div className="relative w-full h-full">
                <Image
                  src={img}
                  alt={`${projectTitle} gallery ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <ArtworkModal
        artwork={selectedIndex !== null ? artworks[selectedIndex] : null}
        onClose={() => setSelectedIndex(null)}
        onPrev={() => setSelectedIndex((i) => ((i ?? 0) - 1 + images.length) % images.length)}
        onNext={() => setSelectedIndex((i) => ((i ?? 0) + 1) % images.length)}
      />
    </section>
  )
}
