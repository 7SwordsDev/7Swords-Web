import { Project } from '@/lib/types'

const mockProjects: Project[] = [
  {
    slug: 'shadow-realm-characters',
    title: 'Shadow Realm — Character Design Suite',
    client: 'Nexon Mobile',
    type: 'Character Design',
    year: 2024,
    category: 'Character Design',
    coverImage: 'https://picsum.photos/seed/proj1cover/1600/900',
    description:
      'A complete character roster for a dark fantasy mobile RPG, featuring 24 unique hero and villain designs with full expression sheets and costume variations.',
    challenge:
      'Nexon needed a cohesive set of 24 characters that felt distinct yet visually unified within a dark fantasy aesthetic, deliverable in 10 weeks.',
    solution:
      'We developed a shared visual language — silhouette rules, color palette tiers by faction, and a signature line-weight style — before production started, enabling the team to work in parallel without consistency reviews.',
    artDirection:
      'Dark, painterly aesthetic with high-contrast rim lighting. Inspired by Diablo IV character design and Studio Ghibli character expressiveness.',
    process:
      'Phase 1: Concept exploration (3 directions per character). Phase 2: Silhouette + value pass. Phase 3: Full color render. Phase 4: Expression sheets and turnarounds.',
    gallery: [
      'https://picsum.photos/seed/proj1g1/800/1000',
      'https://picsum.photos/seed/proj1g2/800/1000',
      'https://picsum.photos/seed/proj1g3/1000/700',
      'https://picsum.photos/seed/proj1g4/800/1000',
      'https://picsum.photos/seed/proj1g5/1000/800',
      'https://picsum.photos/seed/proj1g6/800/1000',
    ],
    deliverables: [
      '24 final character designs',
      '72 concept explorations',
      '24 expression sheets (6 expressions each)',
      '12 costume variation sheets',
      '24 character turnarounds',
      'Style guide document',
    ],
    testimonial: {
      clientName: 'Park Jisoo',
      position: 'Art Director',
      company: 'Nexon Mobile',
      avatar: 'https://picsum.photos/seed/avatar1/120/120',
      quote:
        '7Swords delivered beyond expectations. The characters felt alive from the first sketch. Production-ready assets on time, every milestone.',
    },
    featured: true,
  },
  {
    slug: 'arcadia-environments',
    title: 'Arcadia — Environment Art Pack',
    client: 'Supercell',
    type: 'Environment Art',
    year: 2024,
    category: 'Environment Art',
    coverImage: 'https://picsum.photos/seed/proj2cover/1600/900',
    description:
      'A comprehensive environment art package for a city-builder mobile game, including 80+ modular tile sets, parallax backgrounds, and seasonal variants.',
    challenge:
      'The game required a vast variety of environments that could be mixed and matched while maintaining a cohesive, bright isometric style with strong readability at small screen sizes.',
    solution:
      'We built a modular component library starting from a strict 256×256 base tile, with a shared color script that ensured harmony across all biomes.',
    artDirection:
      'Bright isometric style inspired by Clash of Clans meets Studio Ghibli landscape painting. Warm palettes, soft shadows, readable silhouettes.',
    process:
      'Phase 1: Style tile creation and sign-off. Phase 2: Modular base set. Phase 3: Biome variants (forest, desert, arctic, volcanic). Phase 4: Seasonal overlays.',
    gallery: [
      'https://picsum.photos/seed/proj2g1/1000/700',
      'https://picsum.photos/seed/proj2g2/1000/700',
      'https://picsum.photos/seed/proj2g3/800/600',
      'https://picsum.photos/seed/proj2g4/1000/700',
      'https://picsum.photos/seed/proj2g5/1200/800',
    ],
    deliverables: [
      '80+ modular environment tiles',
      '4 full biome sets',
      '12 parallax background layers',
      'Seasonal variant overlays (summer/winter/autumn)',
      'Integration spec sheet',
    ],
    testimonial: {
      clientName: 'Mikael Lindqvist',
      position: 'Lead Game Designer',
      company: 'Supercell',
      avatar: 'https://picsum.photos/seed/avatar2/120/120',
      quote:
        'The level of polish on each tile is remarkable. Our players immediately noticed the quality jump. 7Swords is now our go-to art partner.',
    },
    featured: true,
  },
  {
    slug: 'chronicles-marketing',
    title: 'Chronicles of Eternity — Launch Campaign Art',
    client: 'NetEase Games',
    type: 'Marketing Art',
    year: 2025,
    category: 'Marketing Art',
    coverImage: 'https://picsum.photos/seed/proj3cover/1600/900',
    description:
      'Full marketing art suite for a major MMORPG launch, including key art, social media assets, store banners, and animated video thumbnails.',
    challenge:
      'NetEase needed a unified visual campaign for a global game launch across 12 markets, requiring culturally adaptable key art and 200+ sized assets in 8 weeks.',
    solution:
      'We created a master key art composition first, then developed a modular asset system that allowed rapid resizing and localization without quality loss.',
    artDirection:
      'Epic cinematic fantasy with hyper-detailed backgrounds. Influenced by classic western RPG box art and modern Korean MMORPG aesthetics.',
    process:
      'Phase 1: Key art (rough → sketch → render → final). Phase 2: Adaptation system design. Phase 3: Asset production. Phase 4: Final delivery with version management.',
    gallery: [
      'https://picsum.photos/seed/proj3g1/1600/900',
      'https://picsum.photos/seed/proj3g2/1080/1080',
      'https://picsum.photos/seed/proj3g3/1200/628',
      'https://picsum.photos/seed/proj3g4/1600/900',
      'https://picsum.photos/seed/proj3g5/1000/500',
    ],
    deliverables: [
      '1 master key art (4K resolution)',
      '200+ sized banner variants',
      '12 localized versions',
      'App store screenshot set (iOS + Android)',
      'Animated teaser thumbnail',
    ],
    testimonial: {
      clientName: 'Chen Wei',
      position: 'Global Marketing Director',
      company: 'NetEase Games',
      avatar: 'https://picsum.photos/seed/avatar3/120/120',
      quote:
        'The key art instantly became one of our most shared pieces. 7Swords understood both the creative vision and the business requirements perfectly.',
    },
    featured: true,
  },
  {
    slug: 'veloria-concept-art',
    title: 'Veloria — World & Concept Art Bible',
    client: 'Indie Studio (NDA)',
    type: 'Concept Art',
    year: 2025,
    category: 'Concept Art',
    coverImage: 'https://picsum.photos/seed/proj4cover/1600/900',
    description:
      'A complete world-building concept art bible for an upcoming narrative RPG, establishing visual direction for environments, characters, creatures, and UI.',
    challenge:
      'The studio had a strong narrative vision but needed visual coherence before entering full production. The bible would be used to onboard artists for 3 years.',
    solution:
      'We ran a 2-week discovery workshop before touching a single pixel, producing a world mood board and tone language that guided every piece.',
    artDirection:
      'Biopunk meets ancient mythology. Organic architecture, bioluminescent color accents, detailed ruins layered over living technology.',
    process:
      'Discovery → Tone & Mood exploration → Environment concepts → Character archetypes → Creature designs → UI visual language → Bible compilation.',
    gallery: [
      'https://picsum.photos/seed/proj4g1/1200/800',
      'https://picsum.photos/seed/proj4g2/900/1200',
      'https://picsum.photos/seed/proj4g3/1200/800',
      'https://picsum.photos/seed/proj4g4/1000/700',
      'https://picsum.photos/seed/proj4g5/1200/900',
      'https://picsum.photos/seed/proj4g6/900/1200',
    ],
    deliverables: [
      '60-page visual bible PDF',
      '12 environment concepts',
      '8 hero character concepts',
      '15 creature/monster concepts',
      'UI visual language guide',
      'Color and material reference library',
    ],
    featured: false,
  },
]

export async function getProjects(): Promise<Project[]> {
  return mockProjects
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return mockProjects.find((p) => p.slug === slug)
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return mockProjects.filter((p) => p.featured)
}
