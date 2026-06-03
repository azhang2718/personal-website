import { SchematicTexture } from "./schematic-texture"

interface TimelineEntry {
  id: string
  year: string
  role: string
  company: string
  bullets: string[]
}

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="relative">
      <SchematicTexture />
      {/* Spine line */}
      <div className="absolute left-[3.5rem] top-0 bottom-0 w-px bg-[var(--hairline)]" aria-hidden/>
      <div className="space-y-16 relative">
        {entries.map(e => (
          <div key={e.id} className="flex gap-8 pl-0">
            <div className="w-14 flex-shrink-0 text-right">
              <span className="font-mono text-xs opacity-40">{e.id}</span>
            </div>
            {/* Node on spine */}
            <div className="flex-shrink-0 w-px relative">
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border border-[var(--ink)] bg-[var(--bg)]"/>
            </div>
            <div className="flex-1 pb-8">
              <p className="font-mono text-xs tracking-wider opacity-50 mb-2">{e.year}</p>
              <h3 className="text-xl font-bold tracking-tight">{e.role}</h3>
              <p className="font-mono text-sm opacity-60 mb-4">{e.company}</p>
              <ul className="space-y-2">
                {e.bullets.map((b, i) => (
                  <li key={i} className="text-sm opacity-70 leading-relaxed pl-4 border-l border-[var(--hairline)]">{b}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
