const items = ['Technology meets creativity', 'Strategy meets execution', 'Websites', 'Search', 'Social', 'Paid Media', 'Business Growth']

export function ValueStrip() {
  const row = [...items, ...items]
  return (
    <section aria-label="What GROVIX stands for" className="overflow-hidden border-y border-line bg-surface/60 py-6">
      <p className="sr-only">Technology meets creativity. Strategy meets execution.</p>
      <div aria-hidden="true" className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap motion-reduce:animate-none">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-xl uppercase tracking-wide text-muted md:text-2xl">
            <span className={i % 7 < 2 ? 'text-white' : ''}>{t}</span>
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </section>
  )
}
