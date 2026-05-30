'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { TeamMember } from '@/lib/types'
import { Badge } from '@/components/ui/Badge'

interface MemberCardProps {
  member: TeamMember
  variant?: 'leadership' | 'artist'
}

export function MemberCard({ member, variant = 'artist' }: MemberCardProps) {
  return (
    <Link href={`/team/${member.slug}`}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className="group p-6 rounded-xl bg-surface border border-border hover:border-accent/30 transition-colors cursor-pointer"
      >
        {variant === 'leadership' ? (
          <div className="flex flex-col items-center text-center">
            <div className="relative w-24 h-24 rounded-full overflow-hidden mb-4 border-2 border-border group-hover:border-accent/40 transition-colors">
              <Image
                src={member.portrait}
                alt={member.name}
                fill
                className="object-cover"
                sizes="96px"
              />
            </div>
            <h3 className="text-white font-bold text-lg mb-1" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
              {member.name}
            </h3>
            <p className="text-accent text-sm font-medium mb-3">{member.role}</p>
            <p className="text-text-muted text-xs leading-relaxed line-clamp-3">{member.bio}</p>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <div className="relative w-14 h-14 rounded-xl overflow-hidden border border-border shrink-0">
              <Image
                src={member.portrait}
                alt={member.name}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>
            <div className="min-w-0">
              <h3 className="text-white font-semibold text-sm mb-0.5 truncate" style={{ fontFamily: 'var(--font-space-grotesk)' }}>
                {member.name}
              </h3>
              <p className="text-accent text-xs mb-2">{member.role}</p>
              <div className="flex flex-wrap gap-1">
                {member.skills.slice(0, 2).map((skill) => (
                  <Badge key={skill} variant="muted" className="text-[10px] px-2 py-0.5">{skill}</Badge>
                ))}
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </Link>
  )
}
