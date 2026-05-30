import Image from 'next/image'
import Link from 'next/link'
import { TeamMember } from '@/lib/types'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Button } from '@/components/ui/Button'

interface TeamPreviewProps {
  leaders: TeamMember[]
}

export function TeamPreview({ leaders }: TeamPreviewProps) {
  return (
    <section className="py-20 md:py-28 lg:py-36 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-end justify-between mb-12">
          <SectionHeader
            eyebrow="The Team"
            heading="Meet Our Leaders"
            subtitle="The creative minds driving every project."
            className="mb-0"
          />
          <Button as="link" href="/team" variant="ghost" size="sm" className="hidden md:flex shrink-0 ml-8">
            Meet The Team
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leaders.map((member) => (
            <Link
              key={member.slug}
              href={`/team/${member.slug}`}
              className="group flex flex-col items-center text-center p-8 rounded-xl bg-surface border border-border hover:border-accent/30 transition-all duration-300"
            >
              <div className="relative w-28 h-28 rounded-full overflow-hidden mb-5 border-2 border-border group-hover:border-accent/40 transition-colors">
                <Image
                  src={member.portrait}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="112px"
                />
              </div>
              <h3 className="text-white font-bold text-lg mb-1" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                {member.name}
              </h3>
              <p className="text-accent text-sm font-medium">{member.role}</p>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center md:hidden">
          <Button as="link" href="/team" variant="ghost" size="md">
            Meet The Team
          </Button>
        </div>
      </div>
    </section>
  )
}
