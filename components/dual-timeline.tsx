"use client"

import { useState, useMemo, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { Pin } from "lucide-react"
import { SchematicTexture } from "./schematic-texture"
import type { Experience } from "@/content/experience"

// ─── Constants ────────────────────────────────────────────────────────────────
const PX_PER_MONTH  = 10
const LOGO_SIZE     = 54
const CARD_HEIGHT   = 76
const ROW_SPACING   = CARD_HEIGHT + 20
const SPINE_LEFT    = 0           // px from container left edge to the spine
const CARD_INSET    = 48          // px from spine to left edge of card text
const BAR_BASE_W    = 5
const BAR_ACTIVE_W  = 11
const SPINE_INSET   = 2           // gap from spine to nearest bar edge
const WORK_COLOR    = "#5C3310"   // dark bark brown
const LEAD_COLOR    = "#1E4A10"   // dark forest green

// ─── Helpers ─────────────────────────────────────────────────────────────────
function monthsBetween(a: Date, b: Date): number {
  return (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth())
}
function estimateExpandedExtra(e: Experience): number {
  // 14px text, leading-relaxed (~1.625), ~44 chars/line in the card width.
  // Each bullet averages ~2 lines = ~46px, plus 6px gap. Add 20px top/bottom margin.
  const charsPerLine = 44
  const lineH = 23
  const bulletHeights = e.bullets.map(b => Math.ceil(b.length / charsPerLine) * lineH + 6)
  return 14 + bulletHeights.reduce((a, b) => a + b, 0)
}

// ─── Bar geometry ─────────────────────────────────────────────────────────────
function barGeometry(e: Experience, now: Date) {
  const effectiveEnd = e.endDate ? new Date(e.endDate) : now
  const barTop    = Math.max(0, monthsBetween(effectiveEnd, now)) * PX_PER_MONTH
  const barHeight = Math.max(PX_PER_MONTH, monthsBetween(new Date(e.startDate), effectiveEnd) * PX_PER_MONTH)
  return { barTop, barHeight }
}

// ─── Layout: single right-side column, sorted by startDate desc ───────────────
function computeLayout(entries: Experience[]): Record<string, number> {
  const sorted = [...entries].sort((a, b) => b.startDate.localeCompare(a.startDate))
  const result: Record<string, number> = {}
  sorted.forEach((e, i) => { result[e.id] = i * ROW_SPACING })
  return result
}

// ─── Expansion pushes entries below down ─────────────────────────────────────
function computeAdjustedTops(
  base: Record<string, number>,
  entries: Experience[],
  expanded: Set<string>,
): Record<string, number> {
  const sorted = [...entries].sort((a, b) => (base[a.id] ?? 0) - (base[b.id] ?? 0))
  const result: Record<string, number> = {}
  let shift = 0
  for (const e of sorted) {
    result[e.id] = (base[e.id] ?? 0) + shift
    if (expanded.has(e.id)) shift += estimateExpandedExtra(e)
  }
  return result
}

// ─── Bar slot assignment (temporally non-overlapping bars share a slot) ────────
function computeBarSlots(entries: Experience[], now: Date): Record<string, number> {
  const slots: Record<string, number> = {}
  const bars = entries
    .map(e => { const { barTop, barHeight } = barGeometry(e, now); return { id: e.id, top: barTop, bottom: barTop + barHeight } })
    .sort((a, b) => a.top - b.top)
  const slotBottoms: number[] = []
  for (const bar of bars) {
    let placed = false
    for (let s = 0; s < slotBottoms.length; s++) {
      if (bar.top >= slotBottoms[s]) { slots[bar.id] = s; slotBottoms[s] = bar.bottom; placed = true; break }
    }
    if (!placed) { slots[bar.id] = slotBottoms.length; slotBottoms.push(bar.bottom) }
  }
  return slots
}

// ─── Dynamic bar offsets: adjacent bars flush, never overlapping ─────────────
function computeBarOffsets(
  entries: Experience[],
  barSlots: Record<string, number>,
  expanded: Set<string>,
): Record<string, number> {
  const maxSlot = Math.max(0, ...entries.map(e => barSlots[e.id] ?? 0))
  const slotWidths = Array.from({ length: maxSlot + 1 }, (_, s) => {
    const inSlot = entries.filter(e => (barSlots[e.id] ?? 0) === s)
    return inSlot.some(e => expanded.has(e.id)) ? BAR_ACTIVE_W : BAR_BASE_W
  })
  const offsets: Record<string, number> = {}
  let cum = SPINE_INSET
  for (let s = 0; s <= maxSlot; s++) {
    entries.filter(e => (barSlots[e.id] ?? 0) === s).forEach(e => { offsets[e.id] = cum })
    cum += slotWidths[s]
  }
  return offsets
}

// ─── Logo ─────────────────────────────────────────────────────────────────────
function LogoSlot({ logo, alt }: { logo?: string; alt: string }) {
  return (
    <div
      className="flex-shrink-0 border border-[var(--hairline)] overflow-hidden bg-[var(--bg)]"
      style={{ width: LOGO_SIZE, height: LOGO_SIZE, borderRadius: 10 }}
      title={alt}
    >
      {logo && <Image src={logo} alt={alt} width={LOGO_SIZE} height={LOGO_SIZE} className="object-cover w-full h-full" />}
    </div>
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────
function Card({ entry, isExpanded, isPinned, onEnter, onLeave, onPin }: {
  entry: Experience; isExpanded: boolean; isPinned: boolean
  onEnter: () => void; onLeave: () => void; onPin: () => void
}) {
  return (
    <div
      tabIndex={0}
      onMouseEnter={onEnter} onMouseLeave={onLeave}
      onFocus={onEnter} onBlur={onLeave}
      onClick={onPin}
      className="outline-none cursor-pointer select-none focus-visible:ring-1 focus-visible:ring-[var(--sky)] focus-visible:ring-offset-1 rounded-sm"
    >
      <div className="flex items-start gap-3">
        <LogoSlot logo={entry.logo} alt={entry.org} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[11px] tracking-widest uppercase opacity-40 leading-none mb-0.5">
              {entry.displayDate}
            </p>
            {isPinned && <Pin size={13} className="opacity-50 flex-shrink-0 -mt-0.5" />}
          </div>
          <h3 className="text-base font-bold tracking-tight leading-snug">{entry.role}</h3>
          <p className="font-mono text-[11px] opacity-50 leading-snug mt-0.5">{entry.org}</p>
          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div key="bullets"
                initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                style={{ overflow: "hidden" }}
              >
                <ul className="mt-2 space-y-1.5">
                  {entry.bullets.map((b, i) => (
                    <li key={i} className="text-sm opacity-60 leading-relaxed border-l border-[var(--hairline)] pl-3 flex gap-2">
                      <span className="mt-0.5 flex-shrink-0 opacity-60 text-base">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

// ─── DualTimeline ─────────────────────────────────────────────────────────────
export function DualTimeline({ entries, onHeightChange }: { entries: Experience[]; onHeightChange?: (h: number) => void }) {
  const [hovered, setHovered] = useState<string | null>(null)
  const [pinned, setPinned]   = useState<Set<string>>(new Set())

  const expandedSet = useMemo(
    () => {
      const ids = new Set<string>(pinned)
      if (hovered) ids.add(hovered)
      return ids
    },
    [hovered, pinned]
  )

  const { adjustedTops, barSlots, barOffsets, totalHeight } = useMemo(() => {
    const now        = new Date()
    const baseTops   = computeLayout(entries)
    const barSlots   = computeBarSlots(entries, now)
    const barOffsets = computeBarOffsets(entries, barSlots, expandedSet)
    const adjTops    = computeAdjustedTops(baseTops, entries, expandedSet)

    const totalHeight = Math.max(...entries.map(e => {
      const cardBot = adjTops[e.id] + (expandedSet.has(e.id) ? CARD_HEIGHT + estimateExpandedExtra(e) : CARD_HEIGHT)
      const { barTop, barHeight } = barGeometry(e, now)
      return Math.max(cardBot, barTop + barHeight)
    })) + 40

    return { adjustedTops: adjTops, barSlots, barOffsets, totalHeight }
  }, [entries, expandedSet])

  useEffect(() => { onHeightChange?.(totalHeight) }, [totalHeight, onHeightChange])

  return (
    <div>
      <SchematicTexture />

      {/* Canvas */}
      <motion.div className="relative"
        animate={{ height: totalHeight }}
        transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
      >
        {/* Spine */}
        <div
          className="absolute top-0 bottom-0 pointer-events-none"
          style={{ left: SPINE_LEFT, width: 1, background: "var(--hairline)" }}
          aria-hidden
        />

        {entries.map(e => {
          const now       = new Date()
          const cardTop   = adjustedTops[e.id]
          const { barTop, barHeight } = barGeometry(e, now)
          const active    = expandedSet.has(e.id)
          const barOffset = barOffsets[e.id] ?? SPINE_INSET
          const barColor  = e.track === "work" ? WORK_COLOR : LEAD_COLOR
          const barW      = active ? BAR_ACTIVE_W : BAR_BASE_W

          return (
            <div key={e.id}>
              <motion.div
                className="absolute rounded-sm cursor-pointer"
                style={{ left: SPINE_LEFT + barOffset, background: barColor }}
                animate={{ top: barTop, height: barHeight, width: barW, opacity: active ? 0.72 : 0.28 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                onMouseEnter={() => setHovered(e.id)}
                onMouseLeave={() => setHovered(h => h === e.id ? null : h)}
                onClick={() => setPinned(p => { const n = new Set(p); n.has(e.id) ? n.delete(e.id) : n.add(e.id); return n })}
              />

              <motion.div
                className="absolute"
                style={{ left: SPINE_LEFT + CARD_INSET, right: 0 }}
                animate={{ top: cardTop }}
                transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
              >
                <Card
                  entry={e} isExpanded={expandedSet.has(e.id)} isPinned={pinned.has(e.id)}
                  onEnter={() => setHovered(e.id)}
                  onLeave={() => setHovered(h => h === e.id ? null : h)}
                  onPin={() => setPinned(p => { const n = new Set(p); n.has(e.id) ? n.delete(e.id) : n.add(e.id); return n })}
                />
              </motion.div>
            </div>
          )
        })}
      </motion.div>

    </div>
  )
}
