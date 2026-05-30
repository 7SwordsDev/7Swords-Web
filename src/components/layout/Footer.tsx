import Link from 'next/link'
import Image from 'next/image'

const navLinks = [
  { label: 'Projects', href: '/#projects' },
  { label: 'Gallery',  href: '/#gallery' },
  { label: 'Team',     href: '/team' },
  { label: 'Blog',     href: '/blog' },
  { label: 'Contact',  href: '/#contact' },
]

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/[0.05]">
      <div className="px-5 md:px-8 py-10 md:py-14">

        {/* Main row */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 md:gap-8 mb-10 md:mb-14">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-5">
              <div className="relative h-12" style={{ aspectRatio: '1664 / 1719' }}>
                <Image
                  src="/logo.svg"
                  alt="7Swords Studio"
                  fill
                  className="object-contain"
                  sizes="56px"
                />
              </div>
            </Link>
            <p className="text-white/25 text-xs leading-relaxed max-w-[200px]">
              7Swords Studio<br />
              Premium 2D Art Outsourcing
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="text-white/20 text-[9px] font-bold tracking-[0.2em] uppercase mb-4">Navigate</p>
            <ul className="space-y-2.5">
              {navLinks.map(l => (
                <li key={l.label}>
                  <Link href={l.href}
                    className="text-white/40 hover:text-white text-sm transition-colors duration-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white/20 text-[9px] font-bold tracking-[0.2em] uppercase mb-4">Contact</p>
            <div className="space-y-2.5">
              <a href="mailto:hello@7swords.studio"
                className="block text-white/40 hover:text-white text-sm transition-colors duration-200">
                hello@7swords.studio
              </a>
              <p className="text-white/25 text-sm">Remote-first · Worldwide</p>
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="text-white/20 text-[9px] font-bold tracking-[0.2em] uppercase mb-4">Follow</p>
            <div className="flex flex-col gap-2.5">
              {['LinkedIn', 'Discord', 'ArtStation'].map(s => (
                <a key={s} href="#" className="text-white/40 hover:text-white text-sm transition-colors duration-200">{s}</a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] pt-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="text-white/20 text-[11px] font-mono">
            © {new Date().getFullYear()} 7Swords Studio AB. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {['Privacy Notice', 'Cookie Notice'].map(l => (
              <a key={l} href="#" className="text-white/20 hover:text-white/50 text-[11px] transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
