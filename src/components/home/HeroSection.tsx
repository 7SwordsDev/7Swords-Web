'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

const HERO_VIDEOS = [
  { src: '/videos/Video_intro.mp4' },
  // thêm video: { src: '/videos/Video_02.mp4' },
]

function FloatingDot({ style }: { style: React.CSSProperties }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{ ...style, background: 'rgba(255,174,0,0.15)' }}
      animate={{ y: [-8, 8, -8], opacity: [0.08, 0.3, 0.08] }}
      transition={{ duration: 3 + Math.random() * 4, repeat: Infinity, ease: 'easeInOut', delay: Math.random() * 2 }}
    />
  )
}

const DOTS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  style: {
    width: `${2 + Math.random() * 2}px`,
    height: `${2 + Math.random() * 2}px`,
    left: `${Math.random() * 100}%`,
    bottom: `${6 + Math.random() * 22}%`,
  },
}))

export function HeroSection() {
  const [current, setCurrent]      = useState(0)
  const [transitioning, setTrans]  = useState(false)
  const videoRef                   = useRef<HTMLVideoElement>(null)
  const total                      = HERO_VIDEOS.length

  const goTo = useCallback((i: number) => {
    if (transitioning || total <= 1) return
    setTrans(true)
    setTimeout(() => { setCurrent(i); setTrans(false) }, 380)
  }, [transitioning, total])

  const goNext = useCallback(() => goTo((current + 1) % total), [current, goTo, total])
  const goPrev = useCallback(() => goTo((current - 1 + total) % total), [current, goTo, total])

  useEffect(() => {
    const v = videoRef.current; if (!v) return
    v.load(); v.play().catch(() => {})
  }, [current])

  useEffect(() => {
    if (total <= 1) return
    const fn = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') goNext(); if (e.key === 'ArrowLeft') goPrev() }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [goPrev, goNext, total])

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden bg-black">

      {/* Video */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65 }}
        >
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay muted playsInline preload="auto"
            onEnded={goNext}
          >
            <source src={HERO_VIDEOS[current].src} type="video/mp4" />
          </video>
        </motion.div>
      </AnimatePresence>

      {/* Vignette overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.65) 100%)' }} />

      {/* Side darkening */}
      <div className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.35) 0%, transparent 20%, transparent 80%, rgba(0,0,0,0.35) 100%)' }} />

      {/* Bottom cinematic fade */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none"
        style={{ height: '45%', background: 'linear-gradient(to top, #080808 0%, rgba(8,8,8,0.85) 30%, rgba(8,8,8,0.4) 60%, transparent 100%)' }} />

      {/* Floating dots in transition zone */}
      <div className="absolute bottom-0 left-0 right-0 h-72 z-21 pointer-events-none overflow-hidden">
        {DOTS.map(d => <FloatingDot key={d.id} style={d.style} />)}
      </div>

      {/* CENTER: Studio logo — like Coffee Stain game logo */}
      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          className="relative"
          style={{ height: 'clamp(120px, 20vw, 240px)', aspectRatio: '1664 / 1719' }}
        >
          <Image
            src="/logo.svg"
            alt="7Swords Studio"
            fill
            className="object-contain drop-shadow-2xl"
            sizes="280px"
            priority
          />
        </motion.div>

        {/* Subtitle under logo */}
        <motion.p
          className="mt-6 text-white/50 text-xs md:text-sm font-medium tracking-[0.35em] uppercase"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          Premium 2D Art Outsourcing
        </motion.p>

        {/* Explore CTA — exactly like Coffee Stain */}
        <motion.a
          href="/#projects"
          className="mt-8 px-8 py-3 border border-white/30 hover:border-white text-white text-sm font-semibold tracking-[0.15em] uppercase transition-all duration-200 hover:bg-white/10 pointer-events-auto"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.95 }}
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          Explore
        </motion.a>
      </div>

      {/* Prev/Next arrows (only multiple videos) */}
      {total > 1 && (
        <>
          <button onClick={goPrev} aria-label="Previous"
            className="absolute left-5 top-1/2 -translate-y-1/2 z-40 w-10 h-10 flex items-center justify-center text-white/50 hover:text-white transition-colors">
            <svg width="20" height="20" fill="none"><path d="M13 4L7 10L13 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
          <button onClick={goNext} aria-label="Next"
            className="absolute right-5 top-1/2 -translate-y-1/2 z-40 w-10 h-10 flex items-center justify-center text-white/50 hover:text-white transition-colors">
            <svg width="20" height="20" fill="none"><path d="M7 4L13 10L7 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
          {/* Dot nav */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-40 flex gap-2">
            {HERO_VIDEOS.map((_, i) => (
              <button key={i} onClick={() => goTo(i)}
                className={`h-px transition-all duration-300 ${i === current ? 'w-8 bg-white' : 'w-4 bg-white/30 hover:bg-white/60'}`} />
            ))}
          </div>
        </>
      )}
    </section>
  )
}
