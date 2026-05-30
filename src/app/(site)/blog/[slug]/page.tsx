import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getBlogPosts, getBlogPostBySlug } from '@/data/blog'
import { Badge } from '@/components/ui/Badge'
import { BlogCard } from '@/components/blog/BlogCard'
import { ReadingProgress } from '@/components/blog/ReadingProgress'
import { TableOfContents } from '@/components/blog/TableOfContents'
import { ShareButtons } from '@/components/blog/ShareButtons'
import { formatDate } from '@/lib/utils'

export async function generateStaticParams() {
  const posts = await getBlogPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.coverImage }],
      publishedTime: post.date,
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [post, allPosts] = await Promise.all([
    getBlogPostBySlug(slug),
    getBlogPosts(),
  ])

  if (!post) notFound()

  const related = allPosts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    image: post.coverImage,
    datePublished: post.date,
    author: { '@type': 'Organization', name: '7Swords Studio' },
    publisher: { '@type': 'Organization', name: '7Swords Studio' },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgress />

      <div className="pt-16">
        {/* Cover */}
        <div className="relative aspect-[21/9] overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-12">
          {/* Back */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-text-muted hover:text-accent text-sm transition-colors mb-8"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 4L6 8L10 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to Blog
          </Link>

          <div className="flex flex-col lg:flex-row gap-12">
            <TableOfContents content={post.content} />

            <article className="flex-1 min-w-0">
              <Badge variant="accent" className="mb-4">{post.category}</Badge>
              <h1
                className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                {post.title}
              </h1>
              <div className="flex items-center gap-3 text-text-muted text-sm mb-10">
                <span>{formatDate(post.date)}</span>
                <span>·</span>
                <span>{post.readingTime} min read</span>
              </div>

              {/* Article content rendered as pre-formatted markdown-like text */}
              <div className="prose prose-invert max-w-none">
                {post.content.split('\n').map((line, i) => {
                  if (line.startsWith('## ')) {
                    const text = line.replace('## ', '')
                    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                    return <h2 key={i} id={id} className="text-white text-2xl font-bold mt-10 mb-4" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{text}</h2>
                  }
                  if (line.startsWith('### ')) {
                    const text = line.replace('### ', '')
                    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                    return <h3 key={i} id={id} className="text-white text-xl font-semibold mt-8 mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>{text}</h3>
                  }
                  if (line.startsWith('- [ ] ')) return <li key={i} className="text-text ml-4 mb-1">{line.replace('- [ ] ', '')}</li>
                  if (line.startsWith('- ')) return <li key={i} className="text-text ml-4 mb-1">{line.replace('- ', '')}</li>
                  if (line.startsWith('```')) return null
                  if (line.trim() === '') return <br key={i} />
                  if (line.match(/^\d+\./)) return <li key={i} className="text-text ml-4 mb-1">{line.replace(/^\d+\.\s/, '')}</li>
                  return <p key={i} className="text-text leading-relaxed mb-4">{line}</p>
                })}
              </div>

              <div className="mt-12 pt-8 border-t border-border">
                <ShareButtons title={post.title} />
              </div>
            </article>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-20">
              <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-8">Related Articles</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((p) => (
                  <BlogCard key={p.slug} post={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
