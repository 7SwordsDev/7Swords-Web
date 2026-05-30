import Image from 'next/image'
import { Project } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'

interface ProjectHeroProps {
  project: Project
}

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <div className="relative h-[60vh] min-h-[400px] overflow-hidden">
      <Image
        src={project.coverImage}
        alt={project.title}
        fill
        className="object-cover"
        sizes="100vw"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 max-w-[1400px] mx-auto">
        <Badge variant="accent" className="mb-3">{project.category}</Badge>
        <h1
          className="text-4xl md:text-6xl font-bold text-white leading-tight mb-3"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          {project.title}
        </h1>
        <div className="flex items-center gap-4 text-text-muted text-sm">
          <span>{project.client}</span>
          <span className="w-1 h-1 rounded-full bg-text-muted" />
          <span>{project.type}</span>
          <span className="w-1 h-1 rounded-full bg-text-muted" />
          <span>{project.year}</span>
        </div>
      </div>
    </div>
  )
}
