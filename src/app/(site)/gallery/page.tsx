import type { Metadata } from 'next'
import { getArtworks } from '@/data/gallery'
import { GalleryGrid } from '@/components/gallery/GalleryGrid'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Browse our full portfolio of 2D game art — character design, environment art, concept art, illustration, UI, and more.',
}

export default async function GalleryPage() {
  const artworks = await getArtworks()

  return (
    <div className="min-h-screen bg-background pt-16">
      <div className="px-0 md:px-0">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 pt-12 pb-6">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">Our Work</p>
          <h1
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            Gallery
          </h1>
          <p className="text-text-muted mt-3 text-base">
            {artworks.length} artworks across 8 disciplines
          </p>
        </div>
        <GalleryGrid artworks={artworks} />
      </div>
    </div>
  )
}
