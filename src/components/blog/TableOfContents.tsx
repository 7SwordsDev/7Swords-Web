'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

interface Heading {
  id: string
  text: string
  level: number
}

interface TableOfContentsProps {
  content: string
}

function extractHeadings(content: string): Heading[] {
  const regex = /^(#{2,3})\s+(.+)$/gm
  const headings: Heading[] = []
  let match
  while ((match = regex.exec(content)) !== null) {
    const level = match[1].length
    const text = match[2].trim()
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    headings.push({ id, text, level })
  }
  return headings
}

export function TableOfContents({ content }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState('')
  const [open, setOpen] = useState(false)
  const headings = extractHeadings(content)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        }
      },
      { rootMargin: '-80px 0px -70% 0px' }
    )
    headings.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <>
      {/* Desktop sticky sidebar */}
      <nav className="hidden lg:block sticky top-24 w-56 shrink-0">
        <p className="text-text-muted text-xs font-semibold tracking-widest uppercase mb-4">Contents</p>
        <ul className="space-y-2">
          {headings.map((h) => (
            <li key={h.id} style={{ paddingLeft: h.level === 3 ? '12px' : 0 }}>
              <a
                href={`#${h.id}`}
                className={cn(
                  'text-sm transition-colors hover:text-accent block py-0.5',
                  activeId === h.id ? 'text-accent' : 'text-text-muted'
                )}
              >
                {h.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile collapsible */}
      <div className="lg:hidden mb-8 border border-border rounded-xl overflow-hidden">
        <button
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-center justify-between px-5 py-4 text-text text-sm font-medium"
        >
          <span>Table of Contents</span>
          <svg
            width="16" height="16" viewBox="0 0 16 16" fill="none"
            className={cn('transition-transform', open && 'rotate-180')}
          >
            <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
        {open && (
          <ul className="px-5 pb-4 space-y-3 border-t border-border">
            {headings.map((h) => (
              <li key={h.id} style={{ paddingLeft: h.level === 3 ? '12px' : 0 }}>
                <a href={`#${h.id}`} className="text-text-muted text-sm hover:text-accent transition-colors" onClick={() => setOpen(false)}>
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
