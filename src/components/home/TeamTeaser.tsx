import Image from 'next/image'
import Link from 'next/link'

export function TeamTeaser() {
  return (
    <section id="team" className="bg-[#080808]">

      {/* Section label */}
      <div className="px-5 md:px-8 py-8 border-b border-white/[0.05]">
        <h2
          className="text-white text-sm font-bold tracking-[0.25em] uppercase"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          Team
        </h2>
      </div>

      {/* Content: full-width image with text overlay — like Coffee Stain careers/publishing */}
      <div className="relative overflow-hidden">
        {/* Large image */}
        <div className="relative w-full aspect-[21/9] min-h-[280px] overflow-hidden">
          <Image
            src="https://picsum.photos/seed/teamhero2/2000/860"
            alt="7Swords Studio Team"
            fill
            className="object-cover"
            sizes="100vw"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/60" />
          {/* Left gradient for text */}
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(to right, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.7) 35%, rgba(8,8,8,0.2) 65%, transparent 100%)' }} />
        </div>

        {/* Overlaid text — left side */}
        <div className="absolute inset-0 flex items-center">
          <div className="px-8 md:px-14 lg:px-20 max-w-xl">
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase mb-4"
              style={{ color: '#FFAE00' }}>
              Meet Our Team
            </p>
            <h2
              className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-none tracking-tight mb-5"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              The Artists<br />Behind the Art
            </h2>
            <p className="text-white/50 text-sm md:text-base leading-relaxed mb-8 max-w-sm">
              A collective of passionate 2D artists who believe great art is what separates a good game from an unforgettable one.
            </p>
            <Link
              href="/team"
              className="inline-flex items-center gap-3 px-7 py-3 border border-white/30 hover:border-white text-white text-xs font-bold tracking-[0.15em] uppercase transition-all duration-200 hover:bg-white/10"
            >
              Meet The Team
              <svg width="14" height="14" fill="none">
                <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
