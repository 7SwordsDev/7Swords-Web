'use client'

import { useState, useMemo } from 'react'
import { BlogPost } from '@/lib/types'
import { BlogCard } from './BlogCard'
import { cn } from '@/lib/utils'

const PAGE_SIZE = 6

interface BlogGridProps {
  posts: BlogPost[]
  categories: string[]
}

export function BlogGrid({ posts, categories }: BlogGridProps) {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchesSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [posts, search, activeCategory])

  const visible = filtered.slice(0, visibleCount)

  return (
    <div>
      {/* Search + filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <div className="relative flex-1 max-w-md">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8" strokeWidth="2" />
            <path d="M21 21l-4.35-4.35" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setVisibleCount(PAGE_SIZE) }}
            className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border rounded-xl text-text text-sm placeholder-text-muted focus:outline-none focus:border-accent transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setVisibleCount(PAGE_SIZE) }}
              className={cn(
                'px-4 py-2 rounded-xl text-sm font-medium transition-colors',
                activeCategory === cat
                  ? 'bg-accent text-white'
                  : 'bg-surface border border-border text-text-muted hover:text-text hover:border-accent/40'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {visible.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-text-muted">
          No articles found for your search.
        </div>
      )}

      {/* Load more */}
      {visibleCount < filtered.length && (
        <div className="text-center mt-10">
          <button
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="px-6 py-3 rounded-xl bg-surface border border-border text-text hover:border-accent/40 transition-colors text-sm font-medium"
          >
            Load More ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  )
}
