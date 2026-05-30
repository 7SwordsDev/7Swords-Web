import { Variants } from 'framer-motion'

// ─── Spring config presets ────────────────────────────────────────────────────
export const spring = {
  snappy:  { type: 'spring', stiffness: 400, damping: 30 },
  smooth:  { type: 'spring', stiffness: 260, damping: 28 },
  bouncy:  { type: 'spring', stiffness: 300, damping: 18 },
  gentle:  { type: 'spring', stiffness: 160, damping: 24 },
}

// ─── Page-level transitions ───────────────────────────────────────────────────
export const pageTransition = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.2, ease: 'easeIn' } },
}

// ─── Section entrance (scroll-triggered) ─────────────────────────────────────
export const fadeInUp: Variants = {
  hidden:  { opacity: 0, y: 36, filter: 'blur(4px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
}

export const slideInFromLeft: Variants = {
  hidden:  { opacity: 0, x: -40, filter: 'blur(4px)' },
  visible: {
    opacity: 1, x: 0, filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1, scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 28 },
  },
}

// ─── Stagger containers ───────────────────────────────────────────────────────
export const staggerContainer: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

export const staggerFast: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0 } },
}

// ─── Card hover (whileHover) ──────────────────────────────────────────────────
export const cardHover: import('framer-motion').TargetAndTransition = {
  y: -6,
  scale: 1.02,
  transition: { type: 'spring', stiffness: 400, damping: 30 },
}

export const cardHoverSubtle: import('framer-motion').TargetAndTransition = {
  y: -3,
  transition: { type: 'spring', stiffness: 400, damping: 30 },
}

// ─── Button shimmer / press ───────────────────────────────────────────────────
export const buttonTap = { scale: 0.96, transition: { duration: 0.1 } }

// ─── Modal ────────────────────────────────────────────────────────────────────
export const modalOverlay: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.22 } },
}

export const modalContent: Variants = {
  hidden:  { opacity: 0, scale: 0.92, y: 24 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 28 },
  },
  exit: {
    opacity: 0, scale: 0.94, y: 16,
    transition: { duration: 0.18, ease: 'easeIn' },
  },
}

// ─── Text reveal (character-by-character feel) ───────────────────────────────
export const textReveal: Variants = {
  hidden:  { opacity: 0, y: 20, skewY: 3 },
  visible: {
    opacity: 1, y: 0, skewY: 0,
    transition: { duration: 0.55, ease: [0.215, 0.61, 0.355, 1] },
  },
}

// ─── Icon pulse on hover ──────────────────────────────────────────────────────
export const iconPulse: import('framer-motion').TargetAndTransition = {
  scale: [1, 1.18, 1] as number[],
  transition: { duration: 0.35, ease: 'easeOut' },
}
