import type { Project } from '@/types'

export function Mockup({ p }: { p: Project }) {
  if (p.image) return <img src={p.image} alt={`${p.name} website: ${p.industry} project by VIXROG`} width={1200} height={700} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
  const chrome = (
    <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
      <i className="h-1.5 w-1.5 rounded-full bg-line" /><i className="h-1.5 w-1.5 rounded-full bg-line" /><i className="h-1.5 w-1.5 rounded-full bg-line" />
      <span className="ml-2 h-3 w-1/3 rounded-sm bg-bg" />
    </div>
  )
  const body: Record<Project['mockup'], JSX.Element> = {
    saas: (<div className="space-y-2 p-4"><div className="mx-auto h-2 w-12 bg-accent" /><div className="mx-auto h-4 w-3/4 bg-white/85" /><div className="mx-auto h-4 w-1/2 bg-white/85" /><div className="mx-auto h-6 w-20 bg-accent" /><div className="grid grid-cols-3 gap-2 pt-3">{[0,1,2].map(i=><div key={i} className="h-12 border border-line bg-bg" />)}</div></div>),
    store: (<div className="grid grid-cols-3 gap-2 p-4">{[0,1,2,3,4,5].map(i=><div key={i} className="space-y-1"><div className={`aspect-square ${i===1?'bg-accent/80':'bg-bg border border-line'}`} /><div className="h-1.5 w-3/4 bg-line" /></div>)}</div>),
    local: (<div className="grid grid-cols-2 gap-3 p-4"><div className="space-y-2"><div className="h-4 w-full bg-white/85" /><div className="h-4 w-2/3 bg-white/85" /><div className="h-2 w-full bg-line" /><div className="h-6 w-16 bg-accent" /></div><div className="h-24 border border-line bg-bg" /></div>),
    agency: (<div className="space-y-3 p-4"><div className="h-6 w-4/5 bg-white/85" /><div className="h-px w-full bg-line" /><div className="grid grid-cols-2 gap-2"><div className="h-14 border border-line bg-bg" /><div className="h-14 border border-accent/60" /></div><div className="h-2 w-1/2 bg-line" /></div>),
  }
  return (
    <div role="img" aria-label={`${p.name} illustrative website mockup`} className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface to-bg p-6">
      <div className="w-full max-w-[85%] border border-line bg-surface shadow-xl shadow-black/50 transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-[1.03]">{chrome}{body[p.mockup]}</div>
    </div>
  )
}
