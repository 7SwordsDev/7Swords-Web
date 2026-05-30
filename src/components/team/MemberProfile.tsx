import Image from 'next/image'
import Link from 'next/link'
import { TeamMember } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'

interface MemberProfileProps {
  member: TeamMember
}

export function MemberProfile({ member }: MemberProfileProps) {
  return (
    <div className="pt-16">
      {/* Header */}
      <div className="bg-surface border-b border-border">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-16">
          <Link
            href="/team"
            className="inline-flex items-center gap-2 text-text-muted hover:text-accent text-sm transition-colors mb-8"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 4L6 8L10 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to Team
          </Link>
          <div className="flex flex-col md:flex-row gap-10">
            <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-2xl overflow-hidden border border-border shrink-0">
              <Image
                src={member.portrait}
                alt={member.name}
                fill
                className="object-cover"
                sizes="224px"
                priority
              />
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-accent text-sm font-semibold tracking-widest uppercase mb-2">{member.role}</p>
              <h1
                className="text-4xl md:text-5xl font-bold text-white mb-4"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                {member.name}
              </h1>
              <p className="text-text-muted text-sm mb-6">{member.experience}</p>
              <div className="flex items-center gap-3">
                {member.social.artstation && (
                  <a href={member.social.artstation} target="_blank" rel="noopener noreferrer"
                    className="text-text-muted hover:text-accent transition-colors text-xs font-medium">
                    ArtStation ↗
                  </a>
                )}
                {member.social.linkedin && (
                  <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer"
                    className="text-text-muted hover:text-accent transition-colors text-xs font-medium">
                    LinkedIn ↗
                  </a>
                )}
                {member.social.twitter && (
                  <a href={member.social.twitter} target="_blank" rel="noopener noreferrer"
                    className="text-text-muted hover:text-accent transition-colors text-xs font-medium">
                    Twitter ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-accent text-xs font-semibold tracking-widest uppercase mb-4">About</h2>
            <p className="text-text leading-relaxed mb-12">{member.bio}</p>

            <h2 className="text-accent text-xs font-semibold tracking-widest uppercase mb-4">Portfolio Samples</h2>
            <div className="grid grid-cols-2 gap-4">
              {member.portfolioSamples.map((img, i) => (
                <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border">
                  <Image
                    src={img}
                    alt={`${member.name} portfolio ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-accent text-xs font-semibold tracking-widest uppercase mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {member.skills.map((skill) => (
                <Badge key={skill} variant="outline">{skill}</Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
