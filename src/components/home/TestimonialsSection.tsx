'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Testimonial } from '@/lib/types'
import { Avatar } from '@/components/ui/Avatar'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { staggerContainer, scaleIn } from '@/styles/animations'

const stats = [
  { value: '150+', label: 'Projects', accent: true },
  { value: '8+',   label: 'Years',    accent: false },
  { value: '60+',  label: 'Clients',  accent: false },
]

function StatCard({ value, label, accent, index }: { value: string; label: string; accent: boolean; index: number }) {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ once: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isIntersecting ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, type: 'spring', stiffness: 300, damping: 24 }}
      className="text-center"
    >
      <div
        className={`text-4xl md:text-5xl font-black tracking-tight mb-1 ${accent ? 'gradient-text-accent' : 'text-white'}`}
        style={{ fontFamily: 'var(--font-space-grotesk)' }}
      >
        {value}
      </div>
      <div className="text-text-muted text-xs font-medium tracking-[0.15em] uppercase">{label}</div>
    </motion.div>
  )
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[]
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ once: true })

  return (
    <section className="relative py-20 md:py-28 lg:py-36 bg-surface overflow-hidden">

      {/* Background radial */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 100%, rgba(255,107,53,0.04) 0%, transparent 70%)' }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <SectionHeader eyebrow="Client Voices" heading="What Studios Say" align="center" />

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-16 max-w-sm mx-auto">
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} index={i} />
          ))}
        </div>

        {/* Scrollable testimonials */}
        <motion.div
          ref={ref}
          className="flex gap-4 overflow-x-auto pb-4 -mx-6 px-6 md:-mx-0 md:px-0"
          style={{ scrollSnapType: 'x mandatory', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          variants={staggerContainer}
          initial="hidden"
          animate={isIntersecting ? 'visible' : 'hidden'}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              whileHover={{ y: -4, transition: { type: 'spring', stiffness: 400, damping: 24 } }}
              className="min-w-[300px] md:min-w-[380px] flex-shrink-0 p-7 rounded-2xl bg-background border border-border relative overflow-hidden cursor-default"
              style={{
                scrollSnapAlign: 'start',
                boxShadow: '0 4px 32px rgba(0,0,0,0.5)',
              }}
            >
              {/* Subtle top glow */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

              {/* Quote mark */}
              <div className="text-accent/25 mb-4" style={{ fontSize: 64, lineHeight: 1, fontFamily: 'Georgia, serif' }}>"</div>

              <p className="text-text text-sm leading-relaxed mb-6 -mt-4">{t.quote}</p>

              <div className="flex items-center gap-3 pt-4 border-t border-border/60">
                <Avatar src={t.avatar} alt={t.clientName} size={40} />
                <div>
                  <p className="text-white font-semibold text-sm">{t.clientName}</p>
                  <p className="text-text-muted text-xs">{t.position}, <span className="text-accent">{t.company}</span></p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
