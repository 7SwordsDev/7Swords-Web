# Tasks: 2D Art Studio Portfolio Website

## Phase 1 — Project Setup & Foundation

- [x] Initialize Next.js 15 project with TypeScript: `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"`
- [x] Install dependencies: `framer-motion`, `clsx`, `tailwind-merge`, `next/font` (built-in)
- [x] Configure `tailwind.config.ts` with custom color palette (`background`, `surface`, `surface-2`, `border`, `accent`, `accent-hover`, `text`, `text-muted`) and extend font family
- [x] Configure `next.config.ts`: enable image domains placeholder, set `swcMinify: true`
- [x] Create `src/lib/types.ts` with all TypeScript interfaces: `Project`, `Artwork`, `TeamMember`, `Testimonial`, `BlogPost`, `ServiceCategory`
- [x] Create `src/lib/utils.ts` with `cn()` (clsx + tailwind-merge), `formatDate()`, `slugify()`
- [x] Create `src/styles/animations.ts` with Framer Motion variants: `fadeInUp`, `staggerContainer`, `scaleOnHover`, `pageTransition`
- [x] Create `src/app/globals.css` with CSS reset, base styles, and scrollbar styling for dark theme
- [x] Create `src/app/layout.tsx` with root layout: Space Grotesk + Inter fonts via `next/font/google`, default metadata, `<html lang="en" className="dark">`

## Phase 2 — Mock Data Layer

- [x] Create `src/data/projects.ts` with `getProjects()` and `getProjectBySlug(slug)` — 4 mock project records covering different service categories, each with full fields
- [x] Create `src/data/gallery.ts` with `getArtworks()` and `getArtworksByCategory(cat)` — 20 mock artwork items across all 8 service categories, using placeholder image URLs (`https://picsum.photos/seed/[id]/800/600`)
- [x] Create `src/data/team.ts` with `getTeamMembers()` and `getMemberBySlug(slug)` — 8 mock members (3 leadership + 5 artists) with full fields
- [x] Create `src/data/testimonials.ts` with `getTestimonials()` — 5 mock client reviews with all fields
- [x] Create `src/data/services.ts` with `getServices()` — 8 service objects with name, description, icon name, sampleImage
- [x] Create `src/data/blog.ts` with `getBlogPosts()`, `getBlogPostBySlug(slug)`, `getBlogCategories()` — 4 mock posts with markdown-style content

## Phase 3 — Shared UI Components

- [x] Create `src/components/ui/Button.tsx` — variants: `primary` (accent fill), `ghost` (border), `link` (underline); sizes: `sm`, `md`, `lg`; accepts `asChild` for use as `<Link>`
- [x] Create `src/components/ui/SectionHeader.tsx` — eyebrow label, h2 heading, optional subtitle; accepts `align` prop (left/center)
- [x] Create `src/components/ui/Card.tsx` — base card with `bg-surface border border-border rounded-xl overflow-hidden`
- [x] Create `src/components/ui/Badge.tsx` — small pill for categories/tags with accent or muted variant
- [x] Create `src/components/ui/Avatar.tsx` — circular image with fallback initials
- [x] Create `src/components/ui/Modal.tsx` — Framer Motion AnimatePresence overlay with focus trap, Esc to close, portal via `createPortal`
- [x] Create `src/hooks/useIntersectionObserver.ts` — returns `ref` and `isIntersecting` for scroll-triggered animations
- [x] Create `src/hooks/useMediaQuery.ts` — returns boolean for breakpoint queries

## Phase 4 — Layout Components

- [x] Create `src/components/layout/Navbar.tsx` — sticky top nav with logo (left), nav links (center), CTA button (right); mobile hamburger menu with Framer Motion slide-down drawer; active link highlighting; transparent → opaque on scroll
- [x] Create `src/components/layout/Footer.tsx` — logo, tagline, nav columns, social links (LinkedIn, Discord, ArtStation), copyright; dark background matching `bg-surface`
- [x] Create `src/app/(site)/layout.tsx` — route group layout wrapping all pages with `<Navbar />` and `<Footer />`
- [x] Create `src/app/(site)/loading.tsx` — skeleton loader with pulsing dark blocks matching page structure

## Phase 5 — Home Page Sections

- [x] Create `src/components/home/HeroSection.tsx` — full-viewport section; `<video>` with autoPlay muted loop playsInline; gradient overlay; centered text with Framer Motion `fadeInUp` stagger on h1, p, and CTA buttons; place `<video>` in `/public/hero-placeholder.mp4` (use a small dark placeholder)
- [x] Create `src/components/home/FeaturedProjects.tsx` — loads `getProjects().filter(p => p.featured)`; 3-column responsive grid; each card is `<Link>` with `motion.div whileHover`; image with overlay title/category on hover
- [x] Create `src/components/home/ServicesSection.tsx` — 8 service cards in 2×4 grid; staggered fade-in on scroll using `useIntersectionObserver`; SVG inline icons per service
- [x] Create `src/components/home/GalleryPreview.tsx` — 3-column masonry-style grid of 6 artworks using CSS `columns`; each item has hover overlay; "Explore Full Gallery" CTA
- [x] Create `src/components/home/TestimonialsSection.tsx` — horizontal scroll container with `overflow-x: auto` + `scroll-snap-type: x mandatory`; testimonial cards with `scroll-snap-align: start`; trust stat row: projects/years/clients counters with Framer Motion count animation on scroll
- [x] Create `src/components/home/TeamPreview.tsx` — row of 3 leadership member cards: circular portrait, name, role; "Meet The Team" button → `/team`
- [x] Create `src/components/home/BlogPreview.tsx` — featured post (large left card) + 2 recent posts (stacked right); each card: cover, category badge, title, date
- [x] Create `src/components/home/ContactSection.tsx` — two-column: left = contact form (`'use client'`, `useState` for name/email/message/service, mock submit handler with loading → success state); right = email, LinkedIn, Discord, location with icons
- [x] Assemble `src/app/(site)/page.tsx` — compose all home sections with correct order and `id` anchors for `#contact` deep link

## Phase 6 — Gallery Page

- [x] Create `src/components/gallery/CategoryDock.tsx` — `'use client'`; `fixed bottom-8`; pill container with `backdrop-blur-md bg-surface/80 border border-border`; category buttons with active accent highlight; accepts `activeCategory` and `onCategoryChange` props
- [x] Create `src/components/gallery/ArtworkModal.tsx` — `'use client'`; full-screen `AnimatePresence` modal; large image; title, category, description, tags; left/right arrow navigation with keyboard support (`useEffect` for keydown); Esc to close; backdrop click to close
- [x] Create `src/components/gallery/GalleryGrid.tsx` — `'use client'`; `columns-2 md:columns-3 lg:columns-4` CSS masonry; `AnimatePresence` with `layout` prop on items for smooth category filter transitions; click item → open `ArtworkModal`; infinite scroll via `IntersectionObserver` on sentinel element loading 8 more items per page
- [x] Create `src/app/(site)/gallery/page.tsx` — server component loading all artworks; passes to `<GalleryGrid>`; includes `<CategoryDock>`; `generateMetadata` for SEO; full-screen layout with `overflow-hidden`

## Phase 7 — Project Detail Page

- [x] Create `src/components/projects/ProjectHero.tsx` — full-width hero with large image; gradient overlay at bottom; project title, client, type, year overlaid at bottom-left
- [x] Create `src/components/projects/ProjectOverview.tsx` — two-column grid: challenge/solution (left) and art direction/process (right); uses `<SectionHeader>` for each quadrant
- [x] Create `src/components/projects/ProjectGallery.tsx` — same masonry grid + `ArtworkModal` lightbox as main gallery, but scoped to project images
- [x] Create `src/components/projects/DeliverablesGrid.tsx` — styled `<ul>` grid of deliverable items with check icons
- [x] Create `src/components/projects/RelatedProjects.tsx` — 3 project cards from same category; horizontal scroll on mobile
- [x] Create `src/app/(site)/projects/[slug]/page.tsx` — `generateStaticParams` from all project slugs; `generateMetadata` per project; assemble all project sections; 404 redirect if slug not found

## Phase 8 — Team Page

- [x] Create `src/components/team/MemberCard.tsx` — portrait (circular on leadership, rounded-xl on artists), name, role, expertise badges; `motion.div whileHover` lift
- [x] Create `src/components/team/TeamGrid.tsx` — leadership section (large cards, 3 col) + artists section (compact, 5 col); both use `staggerContainer` animation
- [x] Create `src/app/(site)/team/page.tsx` — server component; leadership + artist sections; "Join Our Team" CTA at bottom
- [x] Create `src/components/team/MemberProfile.tsx` — full profile layout: large portrait, bio paragraph, skills badge grid, experience section, portfolio samples (4-image grid), social links with icons
- [x] Create `src/app/(site)/team/[slug]/page.tsx` — `generateStaticParams`; `generateMetadata`; render `<MemberProfile>`; breadcrumb back to `/team`

## Phase 9 — Blog

- [x] Create `src/components/blog/BlogGrid.tsx` — `'use client'`; search input filtering posts by title/excerpt; category tab filter; `grid-cols-1 md:grid-cols-3` card grid; pagination (show 6, "Load More" button adds 3 more)
- [x] Create `src/components/blog/BlogCard.tsx` — cover image, category badge, title, excerpt, date, reading time, "Read More" link
- [x] Create `src/app/(site)/blog/page.tsx` — loads all posts; renders `<BlogGrid>` with full post list; `generateMetadata`
- [x] Create `src/components/blog/ReadingProgress.tsx` — `'use client'`; `fixed top-0 left-0 h-1 bg-accent`; width driven by `window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100`
- [x] Create `src/components/blog/TableOfContents.tsx` — `'use client'`; parses `h2`/`h3` from post content (regex on HTML); sticky sidebar on desktop, collapsible drawer on mobile; active heading highlight on scroll
- [x] Create `src/components/blog/ShareButtons.tsx` — copy link (clipboard API), Twitter/X share link, LinkedIn share link; shows "Copied!" toast on copy
- [x] Create `src/app/(site)/blog/[slug]/page.tsx` — `generateStaticParams`; `generateMetadata` with article Open Graph; article layout: cover → `max-w-prose mx-auto` content with `<ReadingProgress>`, `<TableOfContents>`, `<ShareButtons>`; related posts section; JSON-LD Article schema

## Phase 10 — SEO & Performance Polish

- [x] Create `src/lib/metadata.ts` — `buildMetadata(title, description, image?)` helper returning `Metadata` object with default OG image, Twitter card, robots, canonical
- [x] Add `src/app/sitemap.ts` — dynamically generate sitemap from all project, team, and blog slugs
- [x] Add `src/app/robots.ts` — allow all, point to sitemap URL
- [x] Add `JSON-LD` Organization schema to home page `layout.tsx` or `page.tsx`
- [x] Add `loading.tsx` skeleton screens to `/gallery`, `/blog`, and root `(site)` route group
- [ ] Audit all `<Image>` usages: ensure `priority` on hero/above-fold images, `sizes` prop set correctly, `placeholder="blur"` with `blurDataURL` on project/team images
- [ ] Add `<link rel="preload">` for hero video in root layout `<head>`
- [ ] Run Lighthouse audit (via `next build && next start`); fix any score below 90

## Phase 11 — Placeholder Assets & Sample Content

- [ ] Add placeholder hero video `/public/hero-placeholder.mp4` — can be a 3-second dark gradient loop (generated or sourced)
- [x] Update all mock data image URLs in `src/data/` to use `https://picsum.photos/seed/[unique-seed]/[w]/[h]` for realistic placeholder images
- [ ] Create `public/og-image.jpg` — 1200×630 dark placeholder with studio name for Open Graph
- [x] Create `public/logo.svg` — simple text-based SVG logo placeholder "7SWORDS STUDIO"
- [ ] Verify all pages render without broken images or console errors in `next dev`
