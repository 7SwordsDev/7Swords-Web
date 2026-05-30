import Image from 'next/image'
import Link from 'next/link'
import { Project } from '@/lib/types'

interface ProjectHighlightsProps {
  projects: Project[]
}

function ProjectCard({ project, size }: { project: Project; size: 'large' | 'medium' | 'small' }) {
  const aspectMap = {
    large:  'aspect-[16/9]',
    medium: 'aspect-[4/3]',
    small:  'aspect-[1/1]',
  }

  return (
    <Link href={`/projects/${project.slug}`} className="group block relative overflow-hidden bg-black">
      <div className={`relative w-full ${aspectMap[size]} overflow-hidden`}>
        {/* Background image */}
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className="object-cover transition-all duration-700 ease-out group-hover:scale-[1.06] group-hover:brightness-[1.08]"
          sizes={size === 'large' ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
          priority={size === 'large'}
        />

        {/* Dark gradient — stronger at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10 transition-opacity duration-400 group-hover:opacity-90" />

        {/* Subtle side vignette */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.2) 0%, transparent 15%, transparent 85%, rgba(0,0,0,0.2) 100%)' }} />

        {/* Content at bottom — slides up on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
          {/* Category */}
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase mb-2"
            style={{ color: '#FFAE00' }}>
            {project.category}
          </p>

          {/* Title */}
          <h3
            className={`font-black text-white leading-none tracking-tight ${size === 'large' ? 'text-3xl md:text-4xl lg:text-5xl' : size === 'medium' ? 'text-2xl md:text-3xl' : 'text-xl md:text-2xl'}`}
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            {project.title}
          </h3>

          {/* Client + year */}
          <p className="text-white/40 text-xs mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {project.client} · {project.year}
          </p>
        </div>

        {/* Top-right: "Explore" pill — Coffee Stain style */}
        <div className="absolute top-4 right-4 px-3 py-1.5 border border-white/25 text-white/60 text-[10px] font-semibold tracking-[0.15em] uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 hover:border-white hover:text-white">
          Explore
        </div>
      </div>
    </Link>
  )
}

export function ProjectHighlights({ projects }: ProjectHighlightsProps) {
  const [p0, p1, p2, p3, ...rest] = projects

  return (
    <section id="projects" className="bg-[#080808]">

      {/* Section label — Coffee Stain style: simple text, minimal */}
      <div className="px-5 md:px-8 py-8 flex items-center justify-between border-b border-white/[0.05]">
        <h2
          className="text-white text-sm font-bold tracking-[0.25em] uppercase"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          Projects
        </h2>
        <Link href="/gallery"
          className="text-white/35 hover:text-white text-xs font-medium tracking-[0.2em] uppercase transition-colors">
          View All
        </Link>
      </div>

      {/* Featured — full width */}
      {p0 && <ProjectCard project={p0} size="large" />}

      {/* 2-col row */}
      {(p1 || p2) && (
        <div className="grid grid-cols-1 md:grid-cols-2">
          {p1 && <ProjectCard project={p1} size="medium" />}
          {p2 && <ProjectCard project={p2} size="medium" />}
        </div>
      )}

      {/* 3-col row for remaining */}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3">
          {p3 && <ProjectCard project={p3} size="small" />}
          {rest.slice(0, 2).map(p => (
            <ProjectCard key={p.slug} project={p} size="small" />
          ))}
        </div>
      )}
    </section>
  )
}
