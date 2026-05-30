'use client'

import { motion } from 'framer-motion'
import { TeamMember } from '@/lib/types'
import { MemberCard } from './MemberCard'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { staggerContainer } from '@/styles/animations'

interface TeamGridProps {
  leaders: TeamMember[]
  artists: TeamMember[]
}

export function TeamGrid({ leaders, artists }: TeamGridProps) {
  return (
    <div className="py-20 md:py-28 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Leadership */}
        <SectionHeader eyebrow="Leadership" heading="Studio Directors" />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {leaders.map((member) => (
            <MemberCard key={member.slug} member={member} variant="leadership" />
          ))}
        </motion.div>

        {/* Artists */}
        <SectionHeader eyebrow="The Artists" heading="Our Talent" />
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {artists.map((member) => (
            <MemberCard key={member.slug} member={member} variant="artist" />
          ))}
        </motion.div>
      </div>
    </div>
  )
}
