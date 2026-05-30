import Image from 'next/image'
import Link from 'next/link'
import { getArtworks } from '@/data/gallery'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

export async function GalleryPreview() {
  const artworks = await getArtworks()
  const preview = artworks.slice(0, 6)

  return (
    <section className="py-20 md:py-28 lg:py-36 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-end justify-between mb-12">
          <SectionHeader
            eyebrow="Gallery"
            heading="Latest Work"
            subtitle="A taste of what we've been creating recently."
            className="mb-0"
          />
          <Button as="link" href="/gallery" variant="ghost" size="sm" className="hidden md:flex shrink-0 ml-8">
            Explore Full Gallery
          </Button>
        </div>

        {/* Masonry-style CSS columns grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {preview.map((artwork, i) => (
            <Link
              key={artwork.id}
              href="/gallery"
              className="group relative block break-inside-avoid rounded-xl overflow-hidden bg-surface border border-border"
            >
              <div className="relative" style={{ aspectRatio: i % 3 === 0 ? '3/4' : i % 2 === 0 ? '16/9' : '4/5' }}>
                <Image
                  src={artwork.image}
                  alt={artwork.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/50 transition-colors duration-300" />
                <div className="absolute inset-0 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Badge variant="accent" className="mb-2 self-start">{artwork.category}</Badge>
                  <p className="text-white font-semibold text-sm">{artwork.title}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Button as="link" href="/gallery" variant="primary" size="md">
            Explore Full Gallery
          </Button>
        </div>
      </div>
    </section>
  )
}
