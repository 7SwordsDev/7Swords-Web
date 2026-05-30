'use client'

import { getFeaturedProjects } from '@/data/projects'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { staggerContainer, scaleIn, cardHover } from '@/styles/animations'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { use } from 'react'

// Client wrapper so we can use hooks
import { getFeaturedProjects as getFP } from '@/data/projects'
import { Project } from '@/lib/types'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      variants={scaleIn}
      whileHover={cardHover}
      className="group relative rounded-2xl overflow-hidden bg-surface border border-border aspect-[4/3] block cursor-pointer"
      style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.5)' }}
    >
      <Link href={`/projects/${project.slug}`} className="absolute inset-0 z-10" />

      <Image
        src={project.coverImage}
        alt={project.title}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-110"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        priority={index === 0}
      />

      {/* Base gradient — always visible */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-70" />

      {/* Hover gradient — more intense */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      {/* Accent glow on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
        <motion.div
          className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
        >
          <Badge variant="accent" className="mb-3">{project.category}</Badge>
          <h3
            className="text-white font-bold text-xl leading-tight mb-1"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            {project.title}
          </h3>
          <p className="text-text-muted text-sm opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 flex items-center gap-1.5">
            {project.client}
            <span className="w-1 h-1 rounded-full bg-accent inline-block" />
            {project.year}
          </p>
        </motion.div>
      </div>

      {/* Arrow indicator on hover */}
      <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 11L11 3M11 3H5M11 3V9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </motion.div>
  )
}

export async function FeaturedProjects() {
  const projects = await getFeaturedProjects()

  return (
    <section className="py-20 md:py-28 lg:py-36 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <SectionHeader
          eyebrow="Selected Work"
          heading="Featured Projects"
          subtitle="Celebrated collaborations with game studios and publishers worldwide."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </motion.div>

        <div className="mt-14 text-center">
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-2 text-text-muted hover:text-accent text-sm font-semibold tracking-widest uppercase transition-colors duration-200"
          >
            View All Projects
            <motion.svg
              width="16" height="16" viewBox="0 0 16 16" fill="none"
              animate={{ x: 0 }}
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
