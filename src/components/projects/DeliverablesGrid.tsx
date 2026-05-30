interface DeliverablesGridProps {
  deliverables: string[]
}

export function DeliverablesGrid({ deliverables }: DeliverablesGridProps) {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-8">Deliverables</p>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {deliverables.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-border"
            >
              <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="text-accent">
                  <path d="M1.5 5L4 7.5L8.5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-text text-sm">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
