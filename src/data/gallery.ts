import { Artwork, ServiceCategory } from '@/lib/types'

const mockArtworks: Artwork[] = [
  // Character Design
  { id: 'art1', title: 'Dark Paladin — Hero Concept', category: 'Character Design', image: 'https://picsum.photos/seed/art1/800/1000', description: 'Hero character concept for a dark fantasy RPG.', tags: ['hero', 'fantasy', 'dark', 'armor'], projectSlug: 'shadow-realm-characters' },
  { id: 'art2', title: 'Void Witch — Villain Design', category: 'Character Design', image: 'https://picsum.photos/seed/art2/800/1100', description: 'Main antagonist design with dramatic silhouette.', tags: ['villain', 'magic', 'dark', 'female'], projectSlug: 'shadow-realm-characters' },
  { id: 'art3', title: 'Forest Guardian Spirit', category: 'Character Design', image: 'https://picsum.photos/seed/art3/700/1000', description: 'Nature spirit character with ethereal design.', tags: ['spirit', 'nature', 'fantasy', 'ethereal'] },

  // Environment Art
  { id: 'art4', title: 'Ancient Temple Ruins', category: 'Environment Art', image: 'https://picsum.photos/seed/art4/1200/800', description: 'Detailed environment concept for a jungle biome.', tags: ['environment', 'ruins', 'jungle', 'atmospheric'], projectSlug: 'arcadia-environments' },
  { id: 'art5', title: 'Crystal Cavern Interior', category: 'Environment Art', image: 'https://picsum.photos/seed/art5/1000/700', description: 'Underground cave environment with glowing crystals.', tags: ['cave', 'crystals', 'underground', 'isometric'] },
  { id: 'art6', title: 'Floating Sky City', category: 'Environment Art', image: 'https://picsum.photos/seed/art6/1200/900', description: 'Aerial city concept with steampunk influences.', tags: ['city', 'skyward', 'steampunk', 'fantasy'] },

  // Concept Art
  { id: 'art7', title: 'Biopunk Laboratory', category: 'Concept Art', image: 'https://picsum.photos/seed/art7/1200/800', description: 'Interior concept for a futuristic research lab.', tags: ['scifi', 'biopunk', 'interior', 'atmospheric'], projectSlug: 'veloria-concept-art' },
  { id: 'art8', title: 'Dragon Wyrm — Creature Study', category: 'Concept Art', image: 'https://picsum.photos/seed/art8/900/1100', description: 'Full creature concept with anatomy breakdown.', tags: ['creature', 'dragon', 'fantasy', 'anatomy'] },

  // Illustration
  { id: 'art9', title: 'The Last Battlefield', category: 'Illustration', image: 'https://picsum.photos/seed/art9/1400/900', description: 'Epic battle scene narrative illustration.', tags: ['battle', 'epic', 'narrative', 'cinematic'] },
  { id: 'art10', title: 'Merchant of Worlds', category: 'Illustration', image: 'https://picsum.photos/seed/art10/900/1200', description: 'Character portrait illustration for a trading card game.', tags: ['portrait', 'card game', 'detailed', 'fantasy'] },
  { id: 'art11', title: 'The Oracle\'s Vision', category: 'Illustration', image: 'https://picsum.photos/seed/art11/1000/700', description: 'Mystic scene with surreal visual effects.', tags: ['mystic', 'surreal', 'fantasy', 'light effects'] },

  // UI/UX Art
  { id: 'art12', title: 'RPG HUD Interface', category: 'UI/UX Art', image: 'https://picsum.photos/seed/art12/1200/700', description: 'Complete HUD design for a mobile RPG with animated elements.', tags: ['HUD', 'mobile', 'RPG', 'interface'] },
  { id: 'art13', title: 'Game Menu System', category: 'UI/UX Art', image: 'https://picsum.photos/seed/art13/1000/700', description: 'Main menu and navigation screens for a strategy game.', tags: ['menu', 'strategy', 'UI', 'dark theme'] },

  // Props & Assets
  { id: 'art14', title: 'Fantasy Weapons Pack', category: 'Props & Assets', image: 'https://picsum.photos/seed/art14/1000/800', description: 'Collection of 20 fantasy weapons with rarity tiers.', tags: ['weapons', 'props', 'fantasy', 'icons'] },
  { id: 'art15', title: 'Potion & Alchemy Assets', category: 'Props & Assets', image: 'https://picsum.photos/seed/art15/900/700', description: 'Hand-painted potion bottles and magical reagents.', tags: ['potions', 'icons', 'magic', 'hand-painted'] },

  // Marketing Art
  { id: 'art16', title: 'Epic Launch Key Art', category: 'Marketing Art', image: 'https://picsum.photos/seed/art16/1600/900', description: 'Full composition key art for a game launch campaign.', tags: ['key art', 'launch', 'cinematic', 'wide'], projectSlug: 'chronicles-marketing' },
  { id: 'art17', title: 'App Store Feature Banner', category: 'Marketing Art', image: 'https://picsum.photos/seed/art17/1200/628', description: 'Optimized featured banner for iOS App Store.', tags: ['banner', 'app store', 'marketing', 'mobile'] },

  // Spine Animation
  { id: 'art18', title: 'Hero Idle Animation Rig', category: 'Spine Animation', image: 'https://picsum.photos/seed/art18/800/900', description: 'Spine 2D rig for hero idle, walk, and attack cycles.', tags: ['animation', 'spine', 'rig', 'hero'] },
  { id: 'art19', title: 'UI Transition Effects', category: 'Spine Animation', image: 'https://picsum.photos/seed/art19/1200/700', description: 'Animated UI transitions and particle effects.', tags: ['animation', 'UI', 'transitions', 'particles'] },
  { id: 'art20', title: 'Creature Combat Animations', category: 'Spine Animation', image: 'https://picsum.photos/seed/art20/900/1000', description: 'Full combat animation set for a boss creature.', tags: ['animation', 'creature', 'combat', 'boss'] },
]

export async function getArtworks(): Promise<Artwork[]> {
  return mockArtworks
}

export async function getArtworksByCategory(category: ServiceCategory): Promise<Artwork[]> {
  return mockArtworks.filter((a) => a.category === category)
}
