# Proposal: 2D Art Studio Portfolio Website

## What

Build a premium, production-ready portfolio website for a professional 2D Art Outsourcing Studio. The site will be a Next.js 15 application with TypeScript, Tailwind CSS, and Framer Motion that showcases the studio's work at a quality level matching ArtStation, Riot Games, and top creative agencies.

## Why

The studio needs a digital presence that:
- Converts game studio clients (mobile, PC/console, publishers, indie, entertainment) into business inquiries
- Showcases the quality and range of 2D art services: Character Design, Environment Art, Concept Art, Illustration, UI/UX Art, Props & Assets, Marketing Art, Spine Animation
- Builds credibility through testimonials, team profiles, and a professional blog
- Competes visually with the best in the industry — not just a portfolio, but a brand statement

Without a premium website, the studio leaves revenue on the table by appearing less established than competitors.

## Goals

- **Primary**: Generate qualified business inquiries from target clients
- **Secondary**: Establish brand authority in the 2D game art outsourcing market
- **Tertiary**: Build an SEO presence for searches like "2D game art outsourcing studio"

## Non-Goals

- E-commerce or online purchasing
- Client portal / project management tools
- Real-time collaboration features
- Backend beyond static/API routes

## Target Users

| User | Goal | Key Pages |
|------|------|-----------|
| Art Director at mobile studio | Evaluate studio quality & capacity | Gallery, Project Detail, Services |
| Producer at AA/AAA publisher | Vet for project fit | Home, Team, Case Studies |
| Indie developer | Understand pricing range & services | Services, Contact |
| Recruiter / journalist | Research the studio | About, Blog, Team |

## Success Criteria

- Lighthouse score ≥ 90 on all four metrics
- Gallery page loads first meaningful paint < 2s
- Contact form submission works end-to-end
- All pages are responsive across mobile (375px), tablet (768px), and desktop (1440px)
- CMS integration points are clearly stubbed for Sanity/Strapi/Contentful swap-in

## Constraints

- **Tech stack**: Next.js 15, TypeScript, Tailwind CSS, Framer Motion — no deviations
- **Design**: Dark theme (#0A0A0A bg), accent #FF6B35, text #EAEAEA — must match spec exactly
- **CMS-ready**: All data must be typed and sourced from static mock files (e.g., `data/projects.ts`) that mirror what a CMS would return, making future integration a drop-in
- **No external UI libraries** beyond what is specified (no MUI, no Chakra)
- **Images**: Use Next.js `<Image>` with blur placeholders; no raw `<img>` tags
