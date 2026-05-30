'use client'

import { useState } from 'react'

const SERVICES = [
  'Character Design', 'Environment Art', 'Concept Art',
  'Illustration', 'UI/UX Art', 'Props & Assets',
  'Marketing Art', 'Spine Animation', 'Other',
]

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    await new Promise(r => setTimeout(r, 1000))
    setStatus('success')
  }

  return (
    <section id="contact" className="bg-[#080808]">

      {/* Section label */}
      <div className="px-5 md:px-8 py-8 flex items-center justify-between border-b border-white/[0.05]">
        <h2
          className="text-white text-sm font-bold tracking-[0.25em] uppercase"
          style={{ fontFamily: 'var(--font-space-grotesk)' }}
        >
          Contact
        </h2>
      </div>

      <div className="px-5 md:px-8 lg:px-14 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">

        {/* Heading */}
        <div>
          <h3
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-none tracking-tight mb-6"
            style={{ fontFamily: 'var(--font-space-grotesk)' }}
          >
            Start a<br />
            <span style={{ color: '#FFAE00' }}>Project</span>
          </h3>
          <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-10">
            Tell us about your game. We'll get back to you within 24 hours.
          </p>

          <div className="space-y-5">
            <div>
              <p className="text-white/25 text-[9px] font-bold tracking-[0.2em] uppercase mb-1.5">Email</p>
              <a href="mailto:hello@7swords.studio"
                className="text-white/55 hover:text-white text-sm transition-colors">
                hello@7swords.studio
              </a>
            </div>
            <div>
              <p className="text-white/25 text-[9px] font-bold tracking-[0.2em] uppercase mb-1.5">Follow</p>
              <div className="flex gap-5">
                {['LinkedIn', 'Discord', 'ArtStation'].map(s => (
                  <a key={s} href="#" className="text-white/35 hover:text-white text-xs transition-colors">{s}</a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div>
          {status === 'success' ? (
            <div className="flex flex-col items-start gap-4 py-8">
              <div className="w-10 h-10 border border-[#FFAE00]/50 flex items-center justify-center">
                <svg width="18" height="18" fill="none">
                  <path d="M4 9l4 4 7-7" stroke="#FFAE00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p className="text-white font-bold text-xl" style={{ fontFamily: 'var(--font-space-grotesk)' }}>Message received.</p>
              <p className="text-white/40 text-sm">We'll reply within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-5">
                {[
                  { key: 'name',  label: 'Name',  type: 'text',  ph: 'Your name' },
                  { key: 'email', label: 'Email', type: 'email', ph: 'your@email.com' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-white/25 text-[9px] font-bold tracking-[0.2em] uppercase mb-2">{f.label}</label>
                    <input
                      type={f.type} required placeholder={f.ph}
                      value={(form as Record<string, string>)[f.key]}
                      onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                      className="w-full bg-transparent border-b border-white/10 focus:border-[#FFAE00] text-white text-sm py-2.5 placeholder-white/20 outline-none transition-colors duration-200"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-white/25 text-[9px] font-bold tracking-[0.2em] uppercase mb-2">Service</label>
                <select
                  value={form.service}
                  onChange={e => setForm({ ...form, service: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 focus:border-[#FFAE00] text-white text-sm py-2.5 outline-none transition-colors appearance-none cursor-pointer"
                  style={{ colorScheme: 'dark' }}
                >
                  <option value="" style={{ background: '#0d0d0d' }}>Select a service...</option>
                  {SERVICES.map(s => <option key={s} value={s} style={{ background: '#0d0d0d' }}>{s}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-white/25 text-[9px] font-bold tracking-[0.2em] uppercase mb-2">Message</label>
                <textarea
                  required rows={4} placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 focus:border-[#FFAE00] text-white text-sm py-2.5 placeholder-white/20 outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="px-8 py-3 border border-white/30 hover:border-white text-white text-xs font-bold tracking-[0.15em] uppercase transition-all duration-200 hover:bg-white/10 disabled:opacity-50"
              >
                {status === 'loading' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
