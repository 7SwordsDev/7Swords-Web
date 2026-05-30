'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence, useScroll } from 'framer-motion'
import { cn } from '@/lib/utils'

const menuItems = [
  { label: 'Home',     anchor: null,       href: '/' },
  { label: 'Projects', anchor: 'projects', href: '/#projects' },
  { label: 'Gallery',  anchor: 'gallery',  href: '/#gallery' },
  { label: 'Team',     anchor: 'team',     href: '/#team' },
  { label: 'Blog',     anchor: 'blog',     href: '/#blog' },
  { label: 'Contact',  anchor: 'contact',  href: '/#contact' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useEffect(() => {
    const unsub = scrollY.on('change', v => setScrolled(v > 60))
    return unsub
  }, [scrollY])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNav = (anchor: string | null) => {
    setMenuOpen(false)
    if (!anchor) return
    setTimeout(() => {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 380)
  }

  return (
    <>
      {/* ── Header ─────────────────────────────────────────────────── */}
      <header className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled ? 'bg-black/80 backdrop-blur-xl' : 'bg-transparent'
      )}>
        <div className="flex items-center justify-between h-16 md:h-18 px-5 md:px-8">

          {/* LEFT: hamburger */}
          <button
            onClick={() => setMenuOpen(v => !v)}
            className="relative z-10 flex flex-col gap-[5px] p-2 -ml-1 group"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <motion.span
              className="block w-6 h-[1.5px] bg-white rounded-full origin-center"
              animate={menuOpen ? { rotate: 45, y: 6.5 } : { rotate: 0, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            />
            <motion.span
              className="block w-6 h-[1.5px] bg-white rounded-full"
              animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.15 }}
            />
            <motion.span
              className="block w-6 h-[1.5px] bg-white rounded-full origin-center"
              animate={menuOpen ? { rotate: -45, y: -6.5 } : { rotate: 0, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            />
          </button>

          {/* RIGHT: logo */}
          <Link href="/" onClick={() => setMenuOpen(false)}>
            <motion.div
              animate={{ height: scrolled ? 38 : 50 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative"
              style={{ aspectRatio: '1664 / 1719' }}
            >
              <Image
                src="/logo.svg"
                alt="7Swords Studio"
                fill
                className="object-contain"
                sizes="70px"
                priority
              />
            </motion.div>
          </Link>
        </div>
      </header>

      {/* ── Full-screen menu ────────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col overflow-hidden"
            style={{ background: '#080808' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {/* Subtle accent glow top-right */}
            <div className="pointer-events-none absolute top-0 right-0 w-[700px] h-[500px]"
              style={{ background: 'radial-gradient(ellipse at top right, rgba(255,174,0,0.04) 0%, transparent 65%)' }} />

            {/* Noise */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.025]"
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />

            <div className="h-16 md:h-18 shrink-0" />

            {/* Nav links */}
            <nav className="flex-1 flex flex-col justify-center px-8 md:px-14 lg:px-20">
              {menuItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.055, type: 'spring', stiffness: 280, damping: 28 }}
                  className="border-b border-white/[0.06] first:border-t"
                >
                  <button
                    onClick={() => handleNav(item.anchor)}
                    className="group w-full text-left py-4 md:py-5 flex items-center justify-between"
                  >
                    <motion.span
                      className="text-5xl md:text-7xl font-black leading-none tracking-tight text-white/75 group-hover:text-white transition-colors duration-200"
                      style={{ fontFamily: 'var(--font-space-grotesk)' }}
                      whileHover={{ x: 14 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    >
                      {item.label}
                    </motion.span>
                    <span className="text-[11px] font-mono text-white/20 tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </button>
                </motion.div>
              ))}
            </nav>

            {/* Bottom strip */}
            <motion.div
              className="border-t border-white/[0.06] px-8 md:px-14 lg:px-20 py-6 flex items-center justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.42 }}
            >
              <div className="relative h-8" style={{ aspectRatio: '1664 / 1719' }}>
                <Image src="/logo.svg" alt="" fill className="object-contain opacity-30" sizes="32px" />
              </div>
              <div className="flex items-center gap-6">
                {['LinkedIn', 'Discord', 'ArtStation'].map(s => (
                  <a key={s} href="#" className="text-white/25 hover:text-white/60 text-xs font-mono tracking-widest uppercase transition-colors">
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
