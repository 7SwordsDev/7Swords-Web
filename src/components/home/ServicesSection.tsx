'use client'

import { motion } from 'framer-motion'
import { Service } from '@/lib/types'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { staggerContainer, fadeInUp, iconPulse } from '@/styles/animations'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

const serviceIcons: Record<string, React.ReactNode> = {
  character: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  ),
  environment: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M3 18l5-10 4 6 3-4 6 8H3z" /><circle cx="18" cy="6" r="2" />
    </svg>
  ),
  concept: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    </svg>
  ),
  illustration: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 20h20M5 20V10l7-7 7 7v10" /><rect x="9" y="13" width="6" height="7" />
    </svg>
  ),
  ui: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
    </svg>
  ),
  props: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  marketing: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M3 3h18v4H3zM3 10h18M7 10v11M17 10v11M3 17h18" />
    </svg>
  ),
  animation: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M10 8l6 4-6 4V8z" fill="currentColor" stroke="none" />
    </svg>
  ),
}

interface ServicesSectionProps {
  services: Service[]
}

export function ServicesSection({ services }: ServicesSectionProps) {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLDivElement>({ threshold: 0.08 })

  return (
    <section id="services" className="relative py-20 md:py-28 lg:py-36 bg-surface overflow-hidden">

      {/* Subtle radial background glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(255,107,53,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <SectionHeader
          eyebrow="What We Do"
          heading="Our Services"
          subtitle="End-to-end 2D art production for every stage of your game's development."
          align="center"
        />

        <motion.div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
          variants={staggerContainer}
          initial="hidden"
          animate={isIntersecting ? 'visible' : 'hidden'}
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={fadeInUp}
              whileHover={{ y: -4, transition: { type: 'spring', stiffness: 400, damping: 24 } }}
              className="group relative p-5 md:p-6 rounded-2xl bg-background border border-border cursor-default overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{ background: 'radial-gradient(circle at 50% 0%, rgba(255,107,53,0.08) 0%, transparent 70%)' }}
              />
              {/* Gradient border top line */}
              <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Icon */}
              <motion.div
                className="relative w-10 h-10 rounded-xl bg-surface-2 border border-border flex items-center justify-center text-accent mb-4 group-hover:border-accent/40 transition-colors duration-300"
                whileHover={iconPulse}
              >
                {serviceIcons[service.icon]}
              </motion.div>

              <h3
                className="text-white font-semibold text-sm mb-2 group-hover:text-accent transition-colors duration-200"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                {service.name}
              </h3>
              <p className="text-text-dim text-xs leading-relaxed group-hover:text-text-muted transition-colors duration-200">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
