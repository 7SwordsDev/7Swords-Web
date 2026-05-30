import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'accent' | 'muted' | 'outline'
  className?: string
}

export function Badge({ children, variant = 'muted', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase',
        variant === 'accent' && 'bg-accent/15 text-accent border border-accent/30',
        variant === 'muted'  && 'bg-surface-2 text-text-muted border border-border/80',
        variant === 'outline' && 'bg-transparent text-text-muted border border-border',
        className
      )}
    >
      {children}
    </span>
  )
}
