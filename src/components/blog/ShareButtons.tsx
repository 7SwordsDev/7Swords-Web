'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface ShareButtonsProps {
  title: string
  url?: string
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)

  const shareUrl = url ?? (typeof window !== 'undefined' ? window.location.href : '')
  const encoded = encodeURIComponent(shareUrl)
  const encodedTitle = encodeURIComponent(title)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shareUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className="text-text-muted text-xs uppercase tracking-widest font-medium">Share</span>
      <button
        onClick={handleCopy}
        className={cn(
          'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border',
          copied
            ? 'bg-accent/10 border-accent text-accent'
            : 'bg-surface border-border text-text-muted hover:text-text hover:border-accent/40'
        )}
      >
        {copied ? 'Copied!' : 'Copy Link'}
      </button>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encoded}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-surface border border-border text-text-muted hover:text-text hover:border-accent/40 transition-colors"
      >
        Twitter/X
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-surface border border-border text-text-muted hover:text-text hover:border-accent/40 transition-colors"
      >
        LinkedIn
      </a>
    </div>
  )
}
