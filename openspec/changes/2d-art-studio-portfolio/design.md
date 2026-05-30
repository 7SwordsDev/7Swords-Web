# Design: 2D Art Studio Portfolio Website

## Architecture Overview

Next.js 15 App Router application with TypeScript. All pages are React Server Components by default; client components are isolated to interactive islands (animations, modals, forms, gallery filters). Static mock data in `src/data/` acts as the CMS abstraction layer.

```
src/
  app/                          # Next.js App Router
    (site)/                     # Route group — shared layout with Nav + Footer
      page.tsx                  # Home
      gallery/
        page.tsx                # Gallery
      projects/
        [slug]/
          page.tsx              # Project Detail
      team/
        page.tsx                # Team listing
        [slug]/
          page.tsx              # Team member profile
      blog/
        page.tsx                # Blog listing
        [slug]/
          page.tsx              # Blog article
      contact/
        page.tsx                # Contact (standalone or section)
    layout.tsx                  # Root layout (fonts, metadata, providers)
    globals.css
  components/
    layout/                     # Nav, Footer, PageWrapper
    home/                       # HeroSection, FeaturedProjects, ServicesSection,
                                #   GalleryPreview, Testimonials, TeamPreview, BlogPreview, ContactSection
    gallery/                    # GalleryGrid, ArtworkModal, CategoryDock
    projects/                   # ProjectHero, ProjectOverview, ProjectGallery,
                                #   DeliverablesGrid, RelatedProjects
    team/                       # TeamGrid, MemberCard, MemberProfile
    blog/                       # BlogGrid, ArticleLayout, ReadingProgress, TableOfContents
    ui/                         # Button, Card, Badge, Modal, Lightbox, Tag, Avatar,
                                #   TestimonialCard, StatBadge, SectionHeader
  data/
    projects.ts                 # Mock project records
    team.ts                     # Mock team members
    testimonials.ts             # Mock client testimonials
    services.ts                 # Service categories + descriptions
    blog.ts                     # Mock blog posts
    gallery.ts                  # Mock artwork items
  lib/
    types.ts                    # All shared TypeScript interfaces
    utils.ts                    # cn(), formatDate(), slugify()
    metadata.ts                 # generateMetadata helpers
  hooks/
    useIntersectionObserver.ts  # For fade-in animations
    useMediaQuery.ts
  styles/
    animations.ts               # Framer Motion variant presets
```

## Design System

### Color Tokens (Tailwind config extension)

```typescript
colors: {
  background:    '#0A0A0A',
  surface:       '#111111',
  'surface-2':   '#1A1A1A',
  border:        '#222222',
  accent:        '#FF6B35',
  'accent-hover':'#FF8555',
  text:          '#EAEAEA',
  'text-muted':  '#888888',
  white:         '#FFFFFF',
}
```

### Typography

- **Headings**: Inter or Space Grotesk (Bold 700/800) — loaded via `next/font/google`
- **Body**: Inter (400/500)
- **Scale**: `text-sm` (14) / `text-base` (16) / `text-lg` (18) / `text-xl`–`text-7xl` for hero

### Spacing & Layout

- Max content width: `max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20`
- Section vertical padding: `py-20 md:py-28 lg:py-36`
- Grid gaps: `gap-4 md:gap-6 lg:gap-8`

### Framer Motion Variants

```typescript
// src/styles/animations.ts
export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}
export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}
export const scaleOnHover = {
  scale: 1.03,
  transition: { duration: 0.3, ease: 'easeOut' },
}
export const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4 } },
  exit:    { opacity: 0,  transition: { duration: 0.2 } },
}
```

## Page-by-Page Design

### Home Page

**Hero Section**
- Full-viewport (`h-screen`) section
- `<video>` tag: `autoPlay muted loop playsInline` — src points to `/public/hero.mp4` placeholder
- Overlay: `bg-gradient-to-b from-background/60 via-background/30 to-background`
- Content centered with Framer Motion `fadeInUp` on headline, subtext, CTAs
- Two CTAs: primary button (accent fill) "View Portfolio" → `/gallery`, ghost button "Contact Us" → `#contact`

**Featured Projects**
- 3–4 large cards in a responsive grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`)
- Card: image/video thumbnail with overlay on hover showing title + category
- `whileHover` scale + overlay opacity transition via Framer Motion
- Each card is a `<Link href="/projects/[slug]">`

**Services Section**
- 8 service cards in `grid-cols-2 md:grid-cols-4`
- Each: SVG icon, title, 2-line description
- Staggered fade-in on scroll via `useIntersectionObserver`

**Gallery Preview**
- Masonry-style grid of 6–8 artworks (3-column)
- Artwork cards: image + hover overlay with title + category
- CTA button at bottom: "Explore Full Gallery" → `/gallery`

**Testimonials**
- Horizontal slider (Framer Motion drag or CSS scroll-snap)
- Each card: avatar, quote, name, position, company
- Trust stats row: "150+ Projects", "8+ Years", "60+ Clients"

**Team Preview**
- Row of 3–4 leadership cards: circular photo, name, role
- "Meet The Team" button → `/team`

**Blog Preview**
- Featured post (large card left) + 2 recent posts (right column)
- Card: cover image, category badge, title, excerpt, date
- "Read More" links to `/blog/[slug]`

**Contact Section**
- Split layout: left = form (name, email, message, service dropdown, submit), right = contact info
- Form: client component with `useState` for submission state
- Email, LinkedIn, Discord, Location displayed with icons

### Gallery Page

- Full-screen layout (`min-h-screen bg-background`)
- **CategoryDock**: `fixed bottom-8 left-1/2 -translate-x-1/2` pill container with category buttons, blur backdrop
- **GalleryGrid**: `columns-2 md:columns-3 lg:columns-4` masonry via CSS columns
- Infinite scroll: `IntersectionObserver` on last element triggers loading more items from mock data
- Filtering: `useState` for active category; items filter client-side with `AnimatePresence` layout animation
- **ArtworkModal**: Framer Motion `motion.div` with `AnimatePresence`; full-screen overlay; keyboard nav (← →, Esc); image + metadata

### Project Detail Page

- `generateStaticParams` from `data/projects.ts` for static generation
- Hero: full-width image/video with title overlay, gradient bottom fade
- Overview: two-column layout (challenge/solution left, art direction/process right)
- Gallery: same masonry grid + lightbox as gallery page
- Deliverables: `dl` list or badge grid
- Testimonial block: centered card with large quote
- Related Projects: horizontal scroll or 3-column grid

### Team Page

- Leadership section: 2–3 large profile cards with bio
- Artists grid: `grid-cols-2 md:grid-cols-4 lg:grid-cols-5` — compact cards
- Clicking any card navigates to `/team/[slug]`
- Member profile: portrait, full bio, skills list (badge grid), portfolio sample images, social links

### Blog Page

- List page: search input + category filter tabs + tag cloud + pagination
- Article: full-width cover → constrained prose content (`max-w-prose mx-auto`)
- Reading progress: `fixed top-0` bar driven by `scrollY / documentHeight`
- Table of contents: sticky sidebar (desktop) / collapsible (mobile) built from `h2`/`h3` extraction
- Share buttons: copy link, Twitter/X, LinkedIn

## Data Interfaces

```typescript
// src/lib/types.ts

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
  social: { linkedin?: string; artstation?: string; twitter?: string }
  isLeadership: boolean
}

export interface Testimonial {
  clientName: string
  position: string
  company: string
  avatar: string
  quote: string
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

export type ServiceCategory =
  | 'Character Design'
  | 'Environment Art'
  | 'Concept Art'
  | 'Illustration'
  | 'UI/UX Art'
  | 'Props & Assets'
  | 'Marketing Art'
  | 'Spine Animation'
```

## SEO & Performance Strategy

- `generateMetadata` per page from data records
- Root layout: default Open Graph image, Twitter card meta
- `next/image` with `priority` on above-fold images, `loading="lazy"` below fold
- Route-level `loading.tsx` files with skeleton UIs
- `Suspense` boundaries around client components
- Hero video served from `/public` with `preload="none"` to not block initial load
- Structured data: `JSON-LD` `Organization` schema on home, `Article` on blog posts, `BreadcrumbList` on detail pages

## Component Patterns

- All server components import data directly from `src/data/`
- Client components prefixed with `'use client'` are isolated to interactive behavior only
- Shared `<SectionHeader>` component for consistent heading + subtitle pattern
- `cn()` utility (clsx + tailwind-merge) used for all conditional class names
- All images use `fill` layout inside a `relative` wrapper div with explicit `aspect-ratio`

## CMS Integration Points

Every data import in server components uses a typed async function:

```typescript
// src/data/projects.ts
export async function getProjects(): Promise<Project[]> {
  return mockProjects  // swap for: await sanityClient.fetch(PROJECTS_QUERY)
}
export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return mockProjects.find(p => p.slug === slug)
}
```

This makes the CMS swap a single file change per data type.
