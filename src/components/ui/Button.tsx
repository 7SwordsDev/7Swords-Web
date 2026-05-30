'use client'

import { cn } from '@/lib/utils'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'ghost' | 'link'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonBaseProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children?: React.ReactNode
}

interface ButtonAsButton extends ButtonBaseProps, ButtonHTMLAttributes<HTMLButtonElement> {
  as?: 'button'
  href?: never
}

interface ButtonAsLink extends ButtonBaseProps {
  as: 'link'
  href: string
}

type ButtonProps = ButtonAsButton | ButtonAsLink

const base =
  'relative inline-flex items-center justify-center font-semibold tracking-wide overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 select-none cursor-pointer'

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9  px-4  text-sm  gap-1.5',
  md: 'h-11 px-6  text-sm  gap-2',
  lg: 'h-13 px-8  text-base gap-2',
}

function PrimaryInner({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Glow layer */}
      <span className="absolute inset-0 bg-accent opacity-100" />
      {/* Shimmer sweep */}
      <span
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)',
          backgroundSize: '200% 100%',
          animation: 'shimmer 1.8s infinite linear',
        }}
      />
      {/* Top highlight line */}
      <span className="absolute top-0 left-4 right-4 h-px bg-white/30 rounded-full" />
      {/* Content */}
      <span className="relative z-10 flex items-center gap-2 transition-transform duration-150 group-active:scale-95">
        {children}
      </span>
    </>
  )
}

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children } = props

  if (variant === 'link') {
    const linkBase = 'text-accent hover:text-accent-hover underline underline-offset-4 transition-colors duration-200'
    if (props.as === 'link') {
      return <Link href={props.href} className={cn(linkBase, className)}>{children}</Link>
    }
    const { as: _a, href: _h, ...rest } = props as ButtonAsButton & { as?: string; href?: string }
    return <button className={cn(linkBase, className)} {...rest}>{children}</button>
  }

  if (variant === 'primary') {
    const classes = cn(base, sizes[size], 'group text-white hover:brightness-110 transition-all duration-200', className)
    if (props.as === 'link') {
      return (
        <Link href={props.href} className={classes}>
          <PrimaryInner>{children}</PrimaryInner>
        </Link>
      )
    }
    const { as: _a, ...rest } = props as ButtonAsButton & { as?: string }
    return (
      <button className={classes} {...rest}>
        <PrimaryInner>{children}</PrimaryInner>
      </button>
    )
  }

  // Ghost variant
  const ghostClasses = cn(
    base, sizes[size],
    'group border border-border text-text-muted bg-transparent',
    'hover:text-white hover:border-accent/60 hover:bg-surface-2',
    'transition-all duration-200',
    className
  )

  if (props.as === 'link') {
    return (
      <Link href={props.href} className={ghostClasses}>
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </Link>
    )
  }

  const { as: _a, ...rest } = props as ButtonAsButton & { as?: string }
  return (
    <button className={ghostClasses} {...rest}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  )
}
