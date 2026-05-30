import Link from 'next/link'
import Image from 'next/image'
import { Project } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'

interface RelatedProjectsProps {
  projects: Project[]
}

export function RelatedProjects({ projects }: RelatedProjectsProps) {
  if (projects.length === 0) return null

  return (
    <section className="py-16 bg-surface">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-8">Related Work</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group relative rounded-xl overflow-hidden bg-background border border-border aspect-[4/3] block"
            >
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-70" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <Badge variant="accent" className="mb-2">{project.category}</Badge>
                <h3 className="text-white font-bold text-sm" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                  {project.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
