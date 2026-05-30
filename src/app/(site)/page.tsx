import { HeroIdentity }       from '@/components/home/HeroIdentity'
import { ProjectHighlights }  from '@/components/home/ProjectHighlights'
import { GallerySection }     from '@/components/home/GallerySection'
import { TeamTeaser }         from '@/components/home/TeamTeaser'
import { BlogPreview }        from '@/components/home/BlogPreview'
import { ContactSection }     from '@/components/home/ContactSection'
import { getProjects }        from '@/data/projects'
import { getArtworks }        from '@/data/gallery'
import { getBlogPosts }       from '@/data/blog'

export default async function HomePage() {
  const [projects, artworks, posts] = await Promise.all([
    getProjects(),
    getArtworks(),
    getBlogPosts(),
  ])

  return (
    <>
      <HeroIdentity />
      <ProjectHighlights projects={projects} />
      <GallerySection artworks={artworks} />
      <TeamTeaser />
      <BlogPreview posts={posts} />
      <ContactSection />
    </>
  )
}
