'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { staggerContainer, textReveal, fadeIn } from '@/styles/animations'

interface SectionHeaderProps {
  eyebrow?: string
  heading: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
  large?: boolean
}

export function SectionHeader({
  eyebrow,
  heading,
  subtitle,
  align = 'left',
  className,
  large = false,
}: SectionHeaderProps) {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ once: true })

  return (
    <motion.div
      ref={ref}
      className={cn('mb-12', align === 'center' && 'text-center', className)}
      variants={staggerContainer}
      initial="hidden"
      animate={isIntersecting ? 'visible' : 'hidden'}
    >
      {eyebrow && (
        <motion.div variants={textReveal} className="overflow-hidden mb-3">
          <p className="gradient-text-accent text-xs font-bold tracking-[0.2em] uppercase inline-block">
            — {eyebrow} —
          </p>
        </motion.div>
      )}

      <motion.h2
        variants={textReveal}
        className={cn(
          'font-bold text-white leading-[0.95] tracking-tight',
          large
            ? 'text-5xl md:text-6xl lg:text-7xl'
            : 'text-4xl md:text-5xl lg:text-6xl',
        )}
        style={{ fontFamily: 'var(--font-space-grotesk)' }}
      >
        {heading}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeIn}
          className={cn(
            'mt-5 text-text-muted text-base md:text-lg leading-relaxed',
            align === 'center' ? 'max-w-2xl mx-auto' : 'max-w-xl'
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
