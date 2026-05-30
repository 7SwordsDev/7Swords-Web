import Image from 'next/image'
import { cn } from '@/lib/utils'

interface AvatarProps {
  src: string
  alt: string
  size?: number
  className?: string
}

export function Avatar({ src, alt, size = 48, className }: AvatarProps) {
  const initials = alt
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div
      className={cn(
        'relative rounded-full overflow-hidden bg-surface-2 border border-border flex items-center justify-center shrink-0',
        className
      )}
      style={{ width: size, height: size }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes={`${size}px`}
        />
      ) : (
        <span className="text-text-muted text-sm font-semibold">{initials}</span>
      )}
    </div>
  )
}
