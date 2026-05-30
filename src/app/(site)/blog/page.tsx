import type { Metadata } from 'next'
import { getBlogPosts, getBlogCategories } from '@/data/blog'
import { BlogGrid } from '@/components/blog/BlogGrid'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Production tips, art direction guides, and behind-the-scenes from 7Swords Studio.',
}

export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getBlogPosts(), getBlogCategories()])

  return (
    <div className="pt-16">
      <div className="bg-surface border-b border-border py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">Insights</p>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            Studio Blog
          </h1>
          <p className="text-text-muted text-lg max-w-xl">
            Production wisdom, art direction guides, and behind-the-scenes from our team.
          </p>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-16">
        <BlogGrid posts={posts} categories={categories} />
      </div>
    </div>
  )
}
