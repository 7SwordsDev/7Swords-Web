import { Testimonial } from '@/lib/types'

const mockTestimonials: Testimonial[] = [
  {
    clientName: 'Park Jisoo',
    position: 'Art Director',
    company: 'Nexon Mobile',
    avatar: 'https://picsum.photos/seed/avatar1/120/120',
    quote:
      '7Swords delivered beyond expectations. The characters felt alive from the very first sketch. Every milestone was hit on time and the production-ready assets exceeded our quality bar.',
  },
  {
    clientName: 'Mikael Lindqvist',
    position: 'Lead Game Designer',
    company: 'Supercell',
    avatar: 'https://picsum.photos/seed/avatar2/120/120',
    quote:
      'The level of polish on each environment tile is remarkable. Our players immediately noticed the quality jump. 7Swords is now our permanent art partner for environment work.',
  },
  {
    clientName: 'Chen Wei',
    position: 'Global Marketing Director',
    company: 'NetEase Games',
    avatar: 'https://picsum.photos/seed/avatar3/120/120',
    quote:
      'The key art instantly became one of our most shared campaign pieces. 7Swords understood both the creative vision and the business requirements perfectly — a rare combination.',
  },
  {
    clientName: 'Jessica Torres',
    position: 'Executive Producer',
    company: 'Gearbox Software',
    avatar: 'https://picsum.photos/seed/avatar4/120/120',
    quote:
      'We brought 7Swords in for a critical concept phase and they transformed our vague brief into a fully realized visual world in three weeks. Incredibly professional and collaborative.',
  },
  {
    clientName: 'Ryan O\'Brien',
    position: 'Founder',
    company: 'Pixel Forge Studios (Indie)',
    avatar: 'https://picsum.photos/seed/avatar5/120/120',
    quote:
      'As an indie studio, finding a partner that delivers AAA quality at a reasonable pace was a game changer. 7Swords treated our project with the same care as their biggest clients.',
  },
]

export async function getTestimonials(): Promise<Testimonial[]> {
  return mockTestimonials
}
