import { Project } from '@/lib/types'

interface ProjectOverviewProps {
  project: Project
}

export function ProjectOverview({ project }: ProjectOverviewProps) {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <div className="mb-10">
              <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-3">The Challenge</p>
              <p className="text-text leading-relaxed">{project.challenge}</p>
            </div>
            <div>
              <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-3">The Solution</p>
              <p className="text-text leading-relaxed">{project.solution}</p>
            </div>
          </div>
          <div>
            <div className="mb-10">
              <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-3">Art Direction</p>
              <p className="text-text leading-relaxed">{project.artDirection}</p>
            </div>
            <div>
              <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-3">Production Process</p>
              <p className="text-text leading-relaxed">{project.process}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
