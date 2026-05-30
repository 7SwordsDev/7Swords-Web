import Image from 'next/image'
import Link from 'next/link'
import { BlogPost } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils'

interface BlogCardProps {
  post: BlogPost
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col rounded-xl bg-surface border border-border overflow-hidden hover:border-accent/30 transition-colors"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <Badge variant="accent" className="self-start mb-3">{post.category}</Badge>
        <h3
          className="text-white font-bold text-base leading-snug mb-3 group-hover:text-accent transition-colors flex-1"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          {post.title}
        </h3>
        <p className="text-text-muted text-sm leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
        <div className="flex items-center gap-2 text-text-muted text-xs">
          <span>{formatDate(post.date)}</span>
          <span>·</span>
          <span>{post.readingTime} min read</span>
        </div>
      </div>
    </Link>
  )
}
