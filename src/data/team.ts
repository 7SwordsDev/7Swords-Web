import { TeamMember } from '@/lib/types'

const mockTeam: TeamMember[] = [
  // Leadership
  {
    slug: 'alex-morgan',
    name: 'Alex Morgan',
    role: 'Creative Director',
    portrait: 'https://picsum.photos/seed/team1/600/700',
    bio: 'With over 12 years in the game art industry, Alex has led visual development at studios including Riot Games and CD Projekt Red before founding 7Swords Studio. Alex brings a deep understanding of both creative vision and production pipeline management.',
    skills: ['Art Direction', 'Character Design', 'Concept Art', 'Team Leadership', 'Pipeline Management'],
    experience: '12+ years in game art, formerly at Riot Games and CD Projekt Red.',
    portfolioSamples: [
      'https://picsum.photos/seed/alexp1/600/500',
      'https://picsum.photos/seed/alexp2/600/800',
      'https://picsum.photos/seed/alexp3/600/500',
      'https://picsum.photos/seed/alexp4/600/600',
    ],
    social: {
      linkedin: 'https://linkedin.com',
      artstation: 'https://artstation.com',
      twitter: 'https://twitter.com',
    },
    isLeadership: true,
  },
  {
    slug: 'sara-chen',
    name: 'Sara Chen',
    role: 'Head of Character Art',
    portrait: 'https://picsum.photos/seed/team2/600/700',
    bio: 'Sara is a specialist in character design and illustration with a focus on mobile and console games. Her work spans from indie titles to AAA character rosters, always blending narrative depth with striking visual impact.',
    skills: ['Character Design', 'Illustration', 'Anatomy', 'Color Theory', 'Narrative Design'],
    experience: '9 years specializing in character design for games and entertainment.',
    portfolioSamples: [
      'https://picsum.photos/seed/sarap1/600/800',
      'https://picsum.photos/seed/sarap2/600/700',
      'https://picsum.photos/seed/sarap3/600/800',
      'https://picsum.photos/seed/sarap4/600/600',
    ],
    social: {
      linkedin: 'https://linkedin.com',
      artstation: 'https://artstation.com',
    },
    isLeadership: true,
  },
  {
    slug: 'tom-yates',
    name: 'Tom Yates',
    role: 'Head of Environment Art',
    portrait: 'https://picsum.photos/seed/team3/600/700',
    bio: 'Tom leads the environment art department with expertise in both 2D and 3D concept work. His environments are known for strong atmospheric storytelling and technical efficiency for game production.',
    skills: ['Environment Art', 'Concept Art', 'World Building', 'Lighting', 'Technical Art'],
    experience: '10 years in environment art, with expertise in isometric and perspective environments.',
    portfolioSamples: [
      'https://picsum.photos/seed/tomp1/800/600',
      'https://picsum.photos/seed/tomp2/800/600',
      'https://picsum.photos/seed/tomp3/700/500',
      'https://picsum.photos/seed/tomp4/800/600',
    ],
    social: {
      linkedin: 'https://linkedin.com',
      artstation: 'https://artstation.com',
      twitter: 'https://twitter.com',
    },
    isLeadership: true,
  },
  // Artists
  {
    slug: 'mia-nakamura',
    name: 'Mia Nakamura',
    role: 'Senior Character Artist',
    portrait: 'https://picsum.photos/seed/team4/400/500',
    bio: 'Mia specializes in anime-inspired character design with a focus on expressive storytelling and dynamic poses.',
    skills: ['Character Design', 'Illustration', 'Anime Style', 'Expression Sheets'],
    experience: '6 years in character art.',
    portfolioSamples: [
      'https://picsum.photos/seed/miap1/600/800',
      'https://picsum.photos/seed/miap2/600/700',
      'https://picsum.photos/seed/miap3/600/800',
      'https://picsum.photos/seed/miap4/600/600',
    ],
    social: { artstation: 'https://artstation.com' },
    isLeadership: false,
  },
  {
    slug: 'leo-park',
    name: 'Leo Park',
    role: 'Marketing Art Specialist',
    portrait: 'https://picsum.photos/seed/team5/400/500',
    bio: 'Leo creates high-impact marketing visuals for game launches, combining cinematic composition with deep genre knowledge.',
    skills: ['Marketing Art', 'Key Art', 'Illustration', 'Composition', 'Typography'],
    experience: '5 years in game marketing art.',
    portfolioSamples: [
      'https://picsum.photos/seed/leop1/1200/600',
      'https://picsum.photos/seed/leop2/800/600',
      'https://picsum.photos/seed/leop3/1200/600',
      'https://picsum.photos/seed/leop4/900/600',
    ],
    social: { artstation: 'https://artstation.com', linkedin: 'https://linkedin.com' },
    isLeadership: false,
  },
  {
    slug: 'zoe-williams',
    name: 'Zoe Williams',
    role: 'UI/UX Artist',
    portrait: 'https://picsum.photos/seed/team6/400/500',
    bio: 'Zoe bridges the gap between visual design and user experience, creating game interfaces that are both beautiful and intuitive.',
    skills: ['UI/UX Art', 'Icon Design', 'HUD Design', 'Motion', 'UX Research'],
    experience: '7 years in game UI/UX design.',
    portfolioSamples: [
      'https://picsum.photos/seed/zoep1/1200/700',
      'https://picsum.photos/seed/zoep2/1000/700',
      'https://picsum.photos/seed/zoep3/1200/700',
      'https://picsum.photos/seed/zoep4/800/600',
    ],
    social: { artstation: 'https://artstation.com', twitter: 'https://twitter.com' },
    isLeadership: false,
  },
  {
    slug: 'kai-reeves',
    name: 'Kai Reeves',
    role: 'Spine Animation Artist',
    portrait: 'https://picsum.photos/seed/team7/400/500',
    bio: 'Kai brings characters and interfaces to life with fluid Spine 2D animations, from combat sequences to subtle idle movements.',
    skills: ['Spine Animation', 'Rigging', '2D Animation', 'Character Animation', 'VFX'],
    experience: '5 years in 2D animation and rigging.',
    portfolioSamples: [
      'https://picsum.photos/seed/kaip1/800/900',
      'https://picsum.photos/seed/kaip2/900/700',
      'https://picsum.photos/seed/kaip3/800/900',
      'https://picsum.photos/seed/kaip4/900/600',
    ],
    social: { artstation: 'https://artstation.com' },
    isLeadership: false,
  },
  {
    slug: 'priya-sharma',
    name: 'Priya Sharma',
    role: 'Concept & Illustration Artist',
    portrait: 'https://picsum.photos/seed/team8/400/500',
    bio: 'Priya creates vivid narrative illustrations and concept art with a signature style that blends western and eastern visual traditions.',
    skills: ['Concept Art', 'Illustration', 'Storyboarding', 'World Building', 'Creature Design'],
    experience: '8 years in concept art and illustration.',
    portfolioSamples: [
      'https://picsum.photos/seed/priyap1/1000/700',
      'https://picsum.photos/seed/priyap2/800/1000',
      'https://picsum.photos/seed/priyap3/1000/700',
      'https://picsum.photos/seed/priyap4/800/900',
    ],
    social: { artstation: 'https://artstation.com', linkedin: 'https://linkedin.com', twitter: 'https://twitter.com' },
    isLeadership: false,
  },
]

export async function getTeamMembers(): Promise<TeamMember[]> {
  return mockTeam
}

export async function getLeadership(): Promise<TeamMember[]> {
  return mockTeam.filter((m) => m.isLeadership)
}

export async function getArtists(): Promise<TeamMember[]> {
  return mockTeam.filter((m) => !m.isLeadership)
}

export async function getMemberBySlug(slug: string): Promise<TeamMember | undefined> {
  return mockTeam.find((m) => m.slug === slug)
}
