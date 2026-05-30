import type { Metadata } from 'next'
import { getLeadership, getArtists } from '@/data/team'
import { TeamGrid } from '@/components/team/TeamGrid'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Team',
  description: 'Meet the talented artists and creative directors behind 7Swords Studio.',
}

export default async function TeamPage() {
  const [leaders, artists] = await Promise.all([getLeadership(), getArtists()])

  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="bg-surface py-20 md:py-28 border-b border-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
          <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-4">Our People</p>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            Meet The Team
          </h1>
          <p className="text-text-muted text-lg max-w-xl">
            A collective of passionate 2D artists with deep expertise across every discipline in game art production.
          </p>
        </div>
      </div>

      <TeamGrid leaders={leaders} artists={artists} />

      {/* CTA */}
      <div className="bg-surface border-t border-border py-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 text-center">
          <h2 className="text-white font-bold text-3xl mb-3" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
            Join Our Team
          </h2>
          <p className="text-text-muted mb-8 max-w-lg mx-auto">
            We're always looking for exceptional 2D artists. Send us your portfolio.
          </p>
          <Button as="link" href="/#contact" variant="primary" size="lg">
            Get in Touch
          </Button>
        </div>
      </div>
    </div>
  )
}
