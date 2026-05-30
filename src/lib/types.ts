export type ServiceCategory =
  | 'Character Design'
  | 'Environment Art'
  | 'Concept Art'
  | 'Illustration'
  | 'UI/UX Art'
  | 'Props & Assets'
  | 'Marketing Art'
  | 'Spine Animation'

export interface Testimonial {
  clientName: string
  position: string
  company: string
  avatar: string
  quote: string
}

export interface Project {
  slug: string
  title: string
  client: string
  type: string
  year: number
  category: ServiceCategory
  coverImage: string
  thumbnailVideo?: string
  description: string
  challenge: string
  solution: string
  artDirection: string
  process: string
  gallery: string[]
  deliverables: string[]
  testimonial?: Testimonial
  featured: boolean
}

export interface Artwork {
  id: string
  title: string
  category: ServiceCategory
  image: string
  description: string
  tags: string[]
  projectSlug?: string
}

export interface TeamMember {
  slug: string
  name: string
  role: string
  portrait: string
  bio: string
  skills: string[]
  experience: string
  portfolioSamples: string[]
  social: {
    linkedin?: string
    artstation?: string
    twitter?: string
  }
  isLeadership: boolean
}

export interface BlogPost {
  slug: string
  title: string
  coverImage: string
  category: string
  tags: string[]
  excerpt: string
  content: string
  date: string
  readingTime: number
}

export interface Service {
  id: string
  name: ServiceCategory
  description: string
  icon: string
  sampleImage: string
}
