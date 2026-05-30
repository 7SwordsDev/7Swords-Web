import Image from 'next/image'
import Link from 'next/link'
import { BlogPost } from '@/lib/types'
import { formatDate } from '@/lib/utils'

interface BlogPreviewProps {
  posts: BlogPost[]
}

export function BlogPreview({ posts }: BlogPreviewProps) {
  const preview = posts.slice(0, 3)

  return (
    <section id="blog" className="bg-[#080808]">

      {/* Section label */}
      <div className="px-5 md:px-8 py-8 flex items-center justify-between border-b border-white/[0.05]">
        <h2
          className="text-white text-sm font-bold tracking-[0.25em] uppercase"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          Game News
        </h2>
        <Link href="/blog"
          className="text-white/35 hover:text-white text-xs font-medium tracking-[0.2em] uppercase transition-colors">
          All News
        </Link>
      </div>

      {/* News list — Coffee Stain style: stacked full-width rows */}
      <div>
        {preview.map((post, i) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex items-start gap-5 md:gap-8 px-5 md:px-8 py-6 border-b border-white/[0.05] hover:bg-white/[0.02] transition-colors"
          >
            {/* Thumbnail */}
            <div className="relative shrink-0 w-24 h-16 md:w-36 md:h-24 overflow-hidden bg-[#111]">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="144px"
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0 flex flex-col justify-center">
              <p className="text-white/35 text-[10px] font-mono mb-2">
                {formatDate(post.date)}
              </p>
              <h3
                className="text-white/85 group-hover:text-white font-bold text-base md:text-lg leading-snug transition-colors line-clamp-2"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                {post.title}
              </h3>
              <p className="text-white/35 text-sm mt-2 line-clamp-2 hidden md:block leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            {/* Arrow */}
            <div className="shrink-0 self-center opacity-0 group-hover:opacity-100 transition-opacity text-white/50">
              <svg width="16" height="16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
