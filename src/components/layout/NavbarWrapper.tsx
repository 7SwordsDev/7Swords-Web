'use client'

import { usePathname } from 'next/navigation'
import { Navbar } from './Navbar'

export function NavbarWrapper() {
  const pathname = usePathname()
  // Homepage uses HeroIdentity's own sticky header — no Navbar needed
  if (pathname === '/') return null
  return <Navbar />
}
