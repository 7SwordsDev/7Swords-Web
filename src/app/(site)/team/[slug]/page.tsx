import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getTeamMembers, getMemberBySlug } from '@/data/team'
import { MemberProfile } from '@/components/team/MemberProfile'

export async function generateStaticParams() {
  const members = await getTeamMembers()
  return members.map((m) => ({ slug: m.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const member = await getMemberBySlug(slug)
  if (!member) return {}
  return {
    title: `${member.name} — ${member.role}`,
    description: member.bio.slice(0, 160),
  }
}

export default async function TeamMemberPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const member = await getMemberBySlug(slug)
  if (!member) notFound()
  return <MemberProfile member={member} />
}
