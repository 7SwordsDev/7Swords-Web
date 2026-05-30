import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getProjects, getProjectBySlug } from '@/data/projects'
import { ProjectHero } from '@/components/projects/ProjectHero'
import { ProjectOverview } from '@/components/projects/ProjectOverview'
import { ProjectGallery } from '@/components/projects/ProjectGallery'
import { DeliverablesGrid } from '@/components/projects/DeliverablesGrid'
import { RelatedProjects } from '@/components/projects/RelatedProjects'
import { Avatar } from '@/components/ui/Avatar'

export async function generateStaticParams() {
  const projects = await getProjects()
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: project.coverImage }],
    },
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getProjects(),
  ])

  if (!project) notFound()

  const related = allProjects
    .filter((p) => p.slug !== slug && p.category === project.category)
    .slice(0, 3)

  return (
    <>
      <div className="pt-16">
        <ProjectHero project={project} />
        <ProjectOverview project={project} />
        <ProjectGallery images={project.gallery} projectTitle={project.title} />
        <DeliverablesGrid deliverables={project.deliverables} />

        {/* Testimonial */}
        {project.testimonial && (
          <section className="py-16 bg-background">
            <div className="max-w-[800px] mx-auto px-6 text-center">
              <svg width="40" height="30" viewBox="0 0 32 24" fill="none" className="text-accent mx-auto mb-6 opacity-60">
                <path d="M0 24V14.4C0 6.4 4.8 1.6 14.4 0l1.6 2.4C10.667 3.733 8 6.667 8 11.2V12h6.4V24H0zm17.6 0V14.4C17.6 6.4 22.4 1.6 32 0l1.6 2.4C28.267 3.733 25.6 6.667 25.6 11.2V12H32V24H17.6z" fill="currentColor" />
              </svg>
              <blockquote className="text-xl text-text leading-relaxed mb-8">
                "{project.testimonial.quote}"
              </blockquote>
              <div className="flex items-center justify-center gap-3">
                <Avatar
                  src={project.testimonial.avatar}
                  alt={project.testimonial.clientName}
                  size={48}
                />
                <div className="text-left">
                  <p className="text-white font-semibold text-sm">{project.testimonial.clientName}</p>
                  <p className="text-text-muted text-xs">
                    {project.testimonial.position}, {project.testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        <RelatedProjects projects={related} />
      </div>
    </>
  )
}
