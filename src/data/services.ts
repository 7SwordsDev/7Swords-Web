import { Service } from '@/lib/types'

const mockServices: Service[] = [
  {
    id: 'character-design',
    name: 'Character Design',
    description: 'Hero, villain, and NPC designs from concept to final art. Expression sheets, turnarounds, and costume variations.',
    icon: 'character',
    sampleImage: 'https://picsum.photos/seed/svc1/400/300',
  },
  {
    id: 'environment-art',
    name: 'Environment Art',
    description: 'Modular tilesets, parallax backgrounds, and full environment paintings for any game genre.',
    icon: 'environment',
    sampleImage: 'https://picsum.photos/seed/svc2/400/300',
  },
  {
    id: 'concept-art',
    name: 'Concept Art',
    description: 'Visual development, world-building bibles, creature designs, and production-ready concept packages.',
    icon: 'concept',
    sampleImage: 'https://picsum.photos/seed/svc3/400/300',
  },
  {
    id: 'illustration',
    name: 'Illustration',
    description: 'Narrative illustrations, loading screens, card art, and cutscene art with cinematic quality.',
    icon: 'illustration',
    sampleImage: 'https://picsum.photos/seed/svc4/400/300',
  },
  {
    id: 'ui-ux-art',
    name: 'UI/UX Art',
    description: 'Game HUD design, icon sets, menu systems, and complete UI art kits optimized for mobile and desktop.',
    icon: 'ui',
    sampleImage: 'https://picsum.photos/seed/svc5/400/300',
  },
  {
    id: 'props-assets',
    name: 'Props & Assets',
    description: 'Hand-crafted weapons, items, vehicles, and environment props. Isolated or integrated into full sets.',
    icon: 'props',
    sampleImage: 'https://picsum.photos/seed/svc6/400/300',
  },
  {
    id: 'marketing-art',
    name: 'Marketing Art',
    description: 'Launch key art, app store banners, social media assets, and full campaign visual suites.',
    icon: 'marketing',
    sampleImage: 'https://picsum.photos/seed/svc7/400/300',
  },
  {
    id: 'spine-animation',
    name: 'Spine Animation',
    description: 'Spine 2D character rigs, combat animations, UI motion effects, and particle system art.',
    icon: 'animation',
    sampleImage: 'https://picsum.photos/seed/svc8/400/300',
  },
]

export async function getServices(): Promise<Service[]> {
  return mockServices
}
