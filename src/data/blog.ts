import { BlogPost } from '@/lib/types'

const mockPosts: BlogPost[] = [
  {
    slug: 'how-to-brief-an-art-studio',
    title: 'How to Brief an Art Studio (And Get Exactly What You Want)',
    coverImage: 'https://picsum.photos/seed/blog1/1400/700',
    category: 'Production Tips',
    tags: ['briefing', 'production', 'communication', 'workflow'],
    excerpt:
      'A clear art brief is the single most effective tool for getting great results from an outsourcing partner. Here\'s how to write one that actually works.',
    content: `
## Why Most Briefs Fail

Most game studios come to us with one of two problems: either the brief is so vague that we have to guess at the vision, or it\'s so rigidly prescriptive that there\'s no room for the artistry that makes a character memorable.

The sweet spot is a brief that explains the **why** clearly while leaving the **how** open for creative interpretation.

## The Five Elements of a Great Art Brief

### 1. Context First

Before you describe what you want, explain the world it lives in. What game is this for? What\'s the tone — gritty realism, vibrant fantasy, retro pixel? Who is the player, and what are they feeling when they see this character?

This context shapes every creative decision. An assassin in a grimdark world looks completely different from an assassin in a colorful action platformer.

### 2. Reference That Inspires, Not Prescribes

Show 5–10 reference images and explain *what* you like about each one — not "make it look like this," but "I love the silhouette read in this one" or "this palette communicates the emotional tone I\'m after."

Prescriptive references clone existing work. Inspirational references unlock new creative territory.

### 3. Hard Requirements vs. Preferences

Be explicit about what is non-negotiable (faction colors, specific gameplay-readable elements, technical specs like resolution and format) versus what is a preference that can flex.

### 4. Delivery Specs Up Front

Nothing derails a project like discovering on delivery day that you needed PSD layers, specific naming conventions, or transparency formats. Specify:
- File format (PSD, PNG, PDF)
- Color space (sRGB, linear)
- Naming convention
- Layer organization requirements
- Resolution / DPI

### 5. A Clear Success Metric

How will you know if the art hit the mark? Is it a stakeholder sign-off? Does it test well with players? Does it perform on the app store?

When everyone knows what "done" looks like, the whole process gets smoother.

## Template

Here\'s a basic template that works for most character briefs:

**Project context**: [Game, genre, platform, tone]
**Character role**: [Who is this person in the game?]
**Core personality traits**: [3–5 adjectives]
**Visual references**: [Images + what you like about each]
**Hard requirements**: [Non-negotiables]
**Delivery specs**: [Formats, resolution, naming]
**Success metric**: [How you\'ll evaluate]

Use this as a starting point and adapt it for your project type.
    `,
    date: '2025-10-15',
    readingTime: 7,
  },
  {
    slug: 'art-direction-for-mobile-games',
    title: 'Art Direction for Mobile: Designing for Tiny Screens',
    coverImage: 'https://picsum.photos/seed/blog2/1400/700',
    category: 'Art Direction',
    tags: ['mobile', 'art direction', 'design', 'readability'],
    excerpt:
      'Mobile game art has unique constraints that most desktop-trained artists underestimate. Here\'s how we approach readability and impact at small sizes.',
    content: `
## The 75px Rule

Everything in a mobile game — characters, icons, environment tiles — will often be seen at 75px wide or smaller. If your character design doesn\'t read clearly at that size, it\'s a production problem, not just an aesthetic one.

## Silhouette First

Start every character design as a black silhouette. If you can\'t identify the character, faction, or role from the silhouette alone, the design needs work before you add color or detail.

This forces you to:
- Create distinctive shape language per character class
- Avoid symmetrical designs that all look the same at distance
- Design for the game\'s camera perspective from day one

## Contrast Over Subtlety

Mobile screens vary wildly — from OLED phones in bright sunlight to older LCD tablets with limited color gamut. Design with high contrast as a requirement, not a nice-to-have.

Rule of thumb: your character should be readable against both a light background and a dark background. If it disappears against one of them, you\'re losing players.

## Color Hierarchy

Use color strategically to communicate hierarchy:
1. **Primary read**: The character\'s most important visual element (usually the head/face)
2. **Secondary read**: Faction or class indicators (armor color, insignia)
3. **Tertiary read**: Decorative details visible on zoom

Many games get this backwards and bury the face under decorative elements.

## The Practical Checklist

Before finalizing any mobile game asset, run it through this checklist:

- [ ] Reads clearly at 75px × 75px
- [ ] Strong silhouette (passes the black silhouette test)
- [ ] Visible on both light and dark backgrounds
- [ ] Key information (face, role indicator) is in the top 30% of the composition
- [ ] Color-blind accessible (test with Coblis or similar)
    `,
    date: '2025-09-02',
    readingTime: 6,
  },
  {
    slug: 'spine-animation-workflow',
    title: 'Our Spine 2D Animation Workflow: From Rig to Runtime',
    coverImage: 'https://picsum.photos/seed/blog3/1400/700',
    category: 'Technical',
    tags: ['spine', 'animation', 'workflow', 'technical'],
    excerpt:
      'A behind-the-scenes look at how we set up Spine 2D rigs for maximum flexibility and minimum runtime overhead in production games.',
    content: `
## Why Spine?

After testing DragonBones, Creature, and custom solutions, Spine remains our tool of choice for most 2D animation work. The combination of mesh deformation, free-form bounding boxes, and runtime libraries for every major engine makes it the most versatile option for production games.

## Our Rigging Philosophy

We rig for animators first, engine performance second. A rig that\'s painful to animate leads to stiff, lifeless motion — and players can always tell.

**Key principles:**
- Separate the rig into functional regions (face, torso, arms, legs, accessories)
- Create IK chains for natural limb movement but keep FK accessible
- Build in deformation points at joints rather than trying to stretch geometry
- Design the attachment system from the start to support skin variations

## Slot Organization

We use a strict slot naming convention:
\`\`\`
[region]/[element]/[variant]
example: arm_right/hand/open
\`\`\`

This makes it trivial to swap skin variants at runtime and keeps the hierarchy navigable for multiple animators working on the same rig.

## Performance Budget

Before we start, we agree on a performance budget with the engineering team:
- Maximum draw calls per character
- Clipping region limits
- Texture atlas size constraints
- Target polygon count for mesh deformation

Starting production without this conversation wastes everyone\'s time.

## The Animation Set

For a standard RPG character we deliver:
- Idle (loop, 60 frames at 30fps)
- Walk (loop)
- Run (loop)
- Attack 1, 2, 3 (one-shot)
- Hit reaction (one-shot)
- Death (one-shot)
- Victory/emote (loop)

Plus any game-specific animations defined in the brief.

## Runtime Integration

We deliver Spine data with a companion integration guide that covers:
- Recommended skin organization
- Event markers for SFX/VFX sync
- Animation mixing curve settings
- Known quirks for the target engine (Unity/Unreal/Godot)
    `,
    date: '2025-07-20',
    readingTime: 9,
  },
  {
    slug: 'building-a-game-art-style-guide',
    title: 'Building a Game Art Style Guide That Actually Gets Used',
    coverImage: 'https://picsum.photos/seed/blog4/1400/700',
    category: 'Production Tips',
    tags: ['style guide', 'production', 'documentation', 'team'],
    excerpt:
      'A style guide is only as good as how often it\'s referenced. Here\'s how to build one that the whole team actually opens.',
    content: `
## The Problem with Most Style Guides

Most game studio style guides are either:
1. Too abstract — mood boards and inspiration with no actionable rules
2. Too prescriptive — pages of dos/don\'ts that read like a legal document
3. Created once and never updated

The best style guides we\'ve worked from are living documents that balance inspiration with clear technical direction.

## Structure We Recommend

### Section 1: Vision Statement (1 page)

What does this game look like and feel like? Three to five sentences maximum. This is the north star — when in doubt, artists refer back here.

### Section 2: Color Palette

- Named colors with hex codes AND descriptive names (don\'t just give engineers hex codes, give artists names they\'ll remember)
- Prohibited colors (what you\'ll never use)
- Palette hierarchy (primary, secondary, accent)
- Color usage examples — right vs. wrong side by side

### Section 3: Line Quality

- Weight range (minimum and maximum stroke weight)
- Tapered vs. uniform lines
- Where and when detail is added vs. simplified

### Section 4: Lighting & Shadow

- Light source conventions (sun angle, ambient fill)
- Shadow style (hard/soft, cast shadow behavior)
- Prohibited lighting approaches
- Example renders with annotations

### Section 5: Character Section

- Silhouette rules per class/faction
- Face proportion guidelines
- Costume complexity guidelines
- Expression style

### Section 6: Environment Section

- Foreground/midground/background treatment
- Ground plane style
- Atmospheric perspective approach
- Modular design conventions

### Section 7: Production Specs

- Layer naming convention
- File format and naming
- Resolution standards
- Delivery checklist

## Keep It Visual

Aim for a 4:1 image-to-text ratio. Artists absorb visual information faster than written rules. For every rule you write, show two examples: one correct, one incorrect.

## Versioning

Treat the style guide like code — version it, date it, and communicate changes. When a rule changes (and it will), send a team note explaining what changed and why.
    `,
    date: '2025-05-11',
    readingTime: 8,
  },
]

export async function getBlogPosts(): Promise<BlogPost[]> {
  return mockPosts
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  return mockPosts.find((p) => p.slug === slug)
}

export async function getBlogCategories(): Promise<string[]> {
  const categories = mockPosts.map((p) => p.category)
  return [...new Set(categories)]
}
