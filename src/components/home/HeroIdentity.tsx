'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  motion, AnimatePresence,
  useScroll, useTransform, useSpring,
} from 'framer-motion'

// ─── Data ────────────────────────────────────────────────────────────────────
const VIDEOS = [{ src: '/videos/Video_intro.mp4' }]

const HERO_NAV = [
  { label: 'Highlight Projects', anchor: 'projects', href: undefined as string | undefined },
  { label: 'Gallery',            anchor: 'gallery',  href: undefined },
  { label: 'Blog',               anchor: 'blog',     href: undefined },
  { label: 'Our Story',          anchor: 'team',     href: undefined },
  { label: 'Team',               anchor: null,       href: '/team'   },
]

const MENU_ITEMS = [
  { label: 'Home',      anchor: null,       href: '/'          },
  { label: 'Projects',  anchor: 'projects', href: '/#projects' },
  { label: 'Gallery',   anchor: 'gallery',  href: '/#gallery'  },
  { label: 'Blog',      anchor: 'blog',     href: '/#blog'     },
  { label: 'Our Story', anchor: 'team',     href: '/#team'     },
  { label: 'Contact',   anchor: 'contact',  href: '/#contact'  },
]

// ─── Helpers ─────────────────────────────────────────────────────────────────
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))
const lerp  = (a: number, b: number, t: number)   => a + (b - a) * t
const eioC  = (t: number) => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2

const LOGO_END_X = 20
const LOGO_END_Y = 10
const LOGO_H_END = 44

function getLogoDims() {
  if (typeof window === 'undefined') return { h: 150, w: 145, cx: 648, cy: 300 }
  const h  = Math.min(200, Math.max(110, window.innerWidth * 0.17))
  const w  = h * (1664 / 1719)
  const cx = window.innerWidth  / 2 - w / 2
  const cy = window.innerHeight / 2 - h / 2
  return { h, w, cx, cy }
}

// ─── Burger icon ──────────────────────────────────────────────────────────────
function Burger({ open }: { open: boolean }) {
  return (
    <span className="flex flex-col gap-[5px] w-6">
      <motion.span className="block h-[1.5px] bg-white rounded-full origin-center"
        animate={open ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }} />
      <motion.span className="block h-[1.5px] bg-white/50 rounded-full self-end" style={{ width: '66%' }}
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.14 }} />
      <motion.span className="block h-[1.5px] bg-white rounded-full origin-center"
        animate={open ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }} />
    </span>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export function HeroIdentity() {
  const [current,  setCurrent ] = useState(0)
  const [transit,  setTransit ] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isPast,   setIsPast  ] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const heroRef  = useRef<HTMLElement>(null)
  const total    = VIDEOS.length

  // ── Scroll spring ────────────────────────────────────────────────────────────
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const p = useSpring(scrollYProgress, { stiffness: 85, damping: 26, restDelta: 0.001 })

  // ── Logo position (pixel-accurate: center → top-left) ────────────────────────
  const logoX = useTransform(p, v => {
    const { cx } = getLogoDims()
    return lerp(cx, LOGO_END_X, eioC(clamp(v / 0.58, 0, 1)))
  })
  const logoY = useTransform(p, v => {
    const { cy } = getLogoDims()
    return lerp(cy, LOGO_END_Y, eioC(clamp(v / 0.58, 0, 1)))
  })
  const logoH = useTransform(p, v => {
    const { h } = getLogoDims()
    return lerp(h, LOGO_H_END, eioC(clamp(v / 0.58, 0, 1)))
  })
  const logoW      = useTransform(logoH, h => h * (1664 / 1719))
  const logoGlowV  = useTransform(p, [0, 0.5], [0.22, 0])
  const logoFilter = useTransform(logoGlowV, v => `drop-shadow(0 10px 40px rgba(255,174,0,${v}))`)

  // ── Per-nav-item collapse animations ─────────────────────────────────────────
  // Items are ordered left→right. On scroll they fan toward top-right (hamburger).
  // Leftmost item (0) needs the biggest rightward + upward movement.
  // Rightmost item (4) needs the least — it collapses almost in place.

  // Item 0: leftmost — biggest travel
  const nx0 = useTransform(p, [0, 0.30], [0,  180])
  const ny0 = useTransform(p, [0, 0.30], [0, -100])
  const no0 = useTransform(p, [0.00, 0.20], [1, 0])
  const ns0 = useTransform(p, [0, 0.28], [1, 0.4])

  // Item 1
  const nx1 = useTransform(p, [0, 0.30], [0,  120])
  const ny1 = useTransform(p, [0, 0.30], [0, -100])
  const no1 = useTransform(p, [0.03, 0.23], [1, 0])
  const ns1 = useTransform(p, [0, 0.28], [1, 0.4])

  // Item 2: center — moderate travel
  const nx2 = useTransform(p, [0, 0.30], [0,   60])
  const ny2 = useTransform(p, [0, 0.30], [0, -100])
  const no2 = useTransform(p, [0.06, 0.26], [1, 0])
  const ns2 = useTransform(p, [0, 0.28], [1, 0.4])

  // Item 3
  const nx3 = useTransform(p, [0, 0.30], [0,   20])
  const ny3 = useTransform(p, [0, 0.30], [0, -100])
  const no3 = useTransform(p, [0.09, 0.29], [1, 0])
  const ns3 = useTransform(p, [0, 0.28], [1, 0.4])

  // Item 4: rightmost — smallest travel, collapses last → becomes hamburger
  const nx4 = useTransform(p, [0, 0.30], [0,    0])
  const ny4 = useTransform(p, [0, 0.30], [0, -100])
  const no4 = useTransform(p, [0.12, 0.32], [1, 0])
  const ns4 = useTransform(p, [0, 0.28], [1, 0.4])

  const navItemTransforms = [
    { x: nx0, y: ny0, opacity: no0, scale: ns0 },
    { x: nx1, y: ny1, opacity: no1, scale: ns1 },
    { x: nx2, y: ny2, opacity: no2, scale: ns2 },
    { x: nx3, y: ny3, opacity: no3, scale: ns3 },
    { x: nx4, y: ny4, opacity: no4, scale: ns4 },
  ]

  // ── Slogan + philosophy (fade out slightly later than nav) ───────────────────
  const textOpacity = useTransform(p, [0.08, 0.35], [1, 0])
  const textY       = useTransform(p, [0, 0.35], [0, -20])
  const textBlurN   = useTransform(p, [0.08, 0.35], [0, 8])
  const textFilter  = useTransform(textBlurN, v => `blur(${v}px)`)

  // ── Hamburger (top-right): fades in as nav collapses ────────────────────────
  // Appears when the last nav item (rightmost) is almost gone
  const burgerOpacity = useTransform(p, [0.26, 0.46], [0, 1])
  const burgerScale   = useTransform(p, [0.26, 0.46], [0.5, 1])

  // ── Header glass bg ──────────────────────────────────────────────────────────
  const headerBg = useTransform(p, [0.30, 0.58], [0, 1])

  // Track past hero threshold
  useEffect(() => {
    const unsub = p.on('change', v => setIsPast(v > 0.38))
    return unsub
  }, [p])

  // ── Video controls ────────────────────────────────────────────────────────────
  const goTo = useCallback((i: number) => {
    if (transit || total <= 1) return
    setTransit(true)
    setTimeout(() => { setCurrent(i); setTransit(false) }, 400)
  }, [transit, total])
  const goNext = useCallback(() => goTo((current + 1) % total), [current, goTo, total])
  const goPrev = useCallback(() => goTo((current - 1 + total) % total), [current, goTo, total])

  useEffect(() => {
    const v = videoRef.current; if (!v) return
    v.load(); v.play().catch(() => {})
  }, [current])

  useEffect(() => {
    if (total <= 1) return
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft')  goPrev()
      if (e.key === 'ArrowRight') goNext()
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [goPrev, goNext, total])

  // ── Menu lock ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // ── Navigate ──────────────────────────────────────────────────────────────────
  const navigate = useCallback((anchor: string | null, href?: string) => {
    setMenuOpen(false)
    if (!anchor && href) { window.location.href = href; return }
    if (!anchor) return
    setTimeout(() => {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 360)
  }, [])

  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section ref={heroRef} className="relative w-full h-screen min-h-[600px] overflow-hidden bg-black">

        {/* Video */}
        <AnimatePresence mode="sync">
          <motion.div key={current} className="absolute inset-0"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}>
            <video ref={videoRef} className="w-full h-full object-cover"
              autoPlay muted playsInline preload="auto" onEnded={goNext}>
              <source src={VIDEOS[current].src} type="video/mp4" />
            </video>
          </motion.div>
        </AnimatePresence>

        {/* Overlays */}
        <div className="absolute inset-0 z-10 pointer-events-none bg-black/44" />
        <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
          style={{ height: '52%', background: 'linear-gradient(to top,#080808 0%,rgba(8,8,8,.75) 38%,transparent 100%)' }} />

        {/* Slogan + Philosophy — center, below logo (fades out slower) */}
        <motion.div
          style={{ opacity: textOpacity, y: textY, filter: textFilter }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
        >
          {/* Spacer for logo height */}
          <div style={{ height: 'clamp(150px, 21vw, 250px)' }} />

          <p className="text-white text-xl md:text-2xl lg:text-[1.65rem] font-semibold tracking-wide mt-8 mb-5"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            Crafting unforgettable worlds through art.
          </p>

          <p className="text-white/38 text-sm md:text-[15px] leading-[1.9] max-w-[360px]">
            We believe great art is not decoration.<br />
            It is storytelling, emotion, and the bridge<br />
            between players and unforgettable experiences.
          </p>
        </motion.div>

        {/* ── Centered nav links — collapse on scroll ── */}
        {/* Container: centered horizontally, below philosophy text */}
        <div className="absolute inset-0 z-30 flex items-end justify-center pb-16 md:pb-20 pointer-events-none">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 px-6 pointer-events-auto">
            {HERO_NAV.map((item, i) => {
              const t = navItemTransforms[i]
              return (
                <motion.button
                  key={item.label}
                  style={{
                    x: t.x,
                    y: t.y,
                    opacity: t.opacity,
                    scale: t.scale,
                  }}
                  onClick={() => navigate(item.anchor ?? null, item.href)}
                  className="group relative text-white/45 hover:text-white text-[11px] font-bold tracking-[0.22em] uppercase transition-colors duration-200"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.09, type: 'spring', stiffness: 280, damping: 28 }}
                >
                  {item.label}
                  <span className="absolute -bottom-px left-0 right-0 h-px bg-white/40 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Multi-video arrows */}
        {total > 1 && (
          <>
            <button onClick={goPrev} aria-label="Previous"
              className="absolute left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 flex items-center justify-center text-white/35 hover:text-white transition-colors">
              <svg width="18" height="18" fill="none"><path d="M12 3L6 9L12 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
            <button onClick={goNext} aria-label="Next"
              className="absolute right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 flex items-center justify-center text-white/35 hover:text-white transition-colors">
              <svg width="18" height="18" fill="none"><path d="M6 3L12 9L6 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
            </button>
          </>
        )}
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FIXED LOGO — flies from center → top-left
      ═══════════════════════════════════════════════════════════════ */}
      <motion.div
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          x: logoX,
          y: logoY,
          width: logoW,
          height: logoH,
          zIndex: 55,
          pointerEvents: isPast ? 'auto' : 'none',
          filter: logoFilter,
        }}
      >
        <Link href="/" className="block w-full h-full">
          <div className="relative w-full h-full">
            <Image src="/logo.svg" alt="7Swords Studio" fill className="object-contain" sizes="260px" priority />
          </div>
        </Link>
      </motion.div>

      {/* ═══════════════════════════════════════════════════════════════
          HEADER GLASS BG — materialises on scroll
      ═══════════════════════════════════════════════════════════════ */}
      <motion.div
        style={{ opacity: headerBg, pointerEvents: 'none', background: 'rgba(8,8,8,0.84)' }}
        className="fixed top-0 left-0 right-0 h-16 z-40 backdrop-blur-2xl border-b border-white/[0.06]"
      />

      {/* ═══════════════════════════════════════════════════════════════
          HAMBURGER — fades+scales in as nav items collapse
      ═══════════════════════════════════════════════════════════════ */}
      <motion.button
        style={{
          opacity: burgerOpacity,
          scale: burgerScale,
          pointerEvents: isPast ? 'auto' : 'none',
        }}
        className="fixed top-0 right-0 z-50 w-16 h-16 flex items-center justify-center"
        onClick={() => setMenuOpen(v => !v)}
        aria-label="Open menu"
      >
        <Burger open={false} />
      </motion.button>

      {/* ═══════════════════════════════════════════════════════════════
          FULL-SCREEN MENU OVERLAY
      ═══════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col"
            style={{ background: '#080808' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {/* Noise */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.025]"
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />

            {/* Gold glow */}
            <div className="pointer-events-none absolute top-0 right-0 w-[600px] h-[500px]"
              style={{ background: 'radial-gradient(ellipse at top right,rgba(255,174,0,.04) 0%,transparent 65%)' }} />

            {/* Top bar */}
            <div className="flex items-center justify-between h-16 px-5 md:px-8 shrink-0">
              <Link href="/" onClick={() => setMenuOpen(false)}>
                <div className="relative h-10" style={{ aspectRatio: '1664/1719' }}>
                  <Image src="/logo.svg" alt="7Swords Studio" fill className="object-contain" sizes="48px" />
                </div>
              </Link>
              <button onClick={() => setMenuOpen(false)} className="p-2 -mr-1" aria-label="Close">
                <Burger open={true} />
              </button>
            </div>

            {/* Nav items */}
            <nav className="flex-1 flex flex-col justify-center px-8 md:px-14 lg:px-20">
              {MENU_ITEMS.map((item, i) => (
                <motion.div key={item.label}
                  className="border-b border-white/[0.06] first:border-t"
                  initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }}
                  transition={{ delay: i * 0.052, type: 'spring', stiffness: 280, damping: 28 }}>
                  <button
                    onClick={() => navigate(item.anchor, item.href)}
                    className="group w-full text-left py-4 md:py-5 flex items-center justify-between"
                  >
                    <motion.span
                      className="text-5xl md:text-7xl font-black leading-none tracking-tight text-white/72 group-hover:text-white transition-colors duration-200"
                      style={{ fontFamily: 'var(--font-space-grotesk)' }}
                      whileHover={{ x: 14 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    >
                      {item.label}
                    </motion.span>
                    <span className="text-[11px] font-mono text-white/18 tabular-nums shrink-0 ml-4">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </button>
                </motion.div>
              ))}
            </nav>

            {/* Footer strip */}
            <motion.div
              className="border-t border-white/[0.06] px-8 md:px-14 lg:px-20 py-6 flex items-center justify-between"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.42 }}>
              <div className="relative h-7 opacity-25" style={{ aspectRatio: '1664/1719' }}>
                <Image src="/logo.svg" alt="" fill className="object-contain" sizes="32px" />
              </div>
              <div className="flex items-center gap-6">
                {['LinkedIn', 'Discord', 'ArtStation'].map(s => (
                  <a key={s} href="#"
                    className="text-white/22 hover:text-white/55 text-xs font-mono tracking-widest uppercase transition-colors">
                    {s}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
