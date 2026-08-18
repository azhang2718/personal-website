"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { DualTimeline } from "@/components/dual-timeline"
import { experiences } from "@/content/experience"

// Tree images: 733×2146 (bg) and 592×1732 (doodle) — aspect ratio 733/2146 ≈ 0.342.
const TREE_WIDTH = 336
const TREE_ASPECT = 733 / 2146

export default function WorkPage() {
  const [doodleIn, setDoodleIn] = useState(false)
  const [timelineHeight, setTimelineHeight] = useState(0)
  const treeWidth = timelineHeight > 0 ? Math.max(TREE_WIDTH, Math.round((timelineHeight + 44) * TREE_ASPECT)) : TREE_WIDTH
  useEffect(() => {
    const t = setTimeout(() => setDoodleIn(true), 500)
    return () => clearTimeout(t)
  }, [])

  // 4-gradient vignette — each edge fades independently; corners compound.
  const maskL = "linear-gradient(to right,  transparent 0%, black 11%)"
  const maskR = "linear-gradient(to left,   transparent 0%, black 16%)"
  const maskT = "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.05) 1.5%, rgba(0,0,0,0.25) 3%, rgba(0,0,0,0.7) 4.5%, black 6%)"
  const maskB = "linear-gradient(to top,    transparent 0%, rgba(0,0,0,0.05) 5%,  rgba(0,0,0,0.25) 15%, rgba(0,0,0,0.7) 30%,  black 42%)"
  const treeMask = `${maskL}, ${maskR}, ${maskT}, ${maskB}`

  return (
    <div className="py-24 max-w-5xl mx-auto">
      <h1
        className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-20 text-center"
        style={{ fontFamily: "var(--font-gochi-hand)" }}
      >
        Work &amp; Leadership Experience
      </h1>

      {/* Grid centered within the full max-w-5xl width (no lateral padding here)
          so justify-center has real space to work with. */}
      <div className="hidden md:block relative mx-auto" style={{ width: "fit-content" }}>
        <div
          className="grid"
          style={{ gridTemplateColumns: `${TREE_WIDTH}px 480px` }}
        >
        {/* ── Tree column — height tracks the timeline ── */}
        <motion.div
          className="relative pointer-events-none overflow-hidden"
          animate={{
            height: timelineHeight > 0 ? timelineHeight + 44 : undefined,
            width: treeWidth,
            marginLeft: -(treeWidth - TREE_WIDTH),
          }}
          transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
          style={{
            marginTop: -18,
            maskImage: treeMask,
            WebkitMaskImage: treeMask,
            maskComposite: "intersect",
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            WebkitMaskComposite: "destination-in" as any,
          }}
        >
          <img
            src="/tree_bg.png"
            alt=""
            aria-hidden
            style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", objectPosition: "right top" }}
          />
          <motion.img
            src="/tree_doodle.png"
            alt=""
            aria-hidden
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: doodleIn ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)" }}
            transition={{ duration: 5.0, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "absolute",
              top: -14,
              left: -4,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "right top",
              filter: "invert(1) brightness(3)",
              mixBlendMode: "screen",
              opacity: 0.8,
            }}
          />
        </motion.div>

        {/* ── Timeline column ── */}
        <div style={{ paddingTop: 44 }}>
          <DualTimeline entries={experiences} onHeightChange={setTimelineHeight} />
        </div>

        </div>

        {/* ── Legend — outside the grid so it doesn't affect centering ── */}
        <div className="absolute left-full flex flex-col gap-2 pl-8" style={{ paddingTop: 44 }}>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-sm flex-shrink-0" style={{ background: "#5C3310", opacity: 0.7 }} />
            <span className="font-sans text-sm tracking-wide opacity-60 whitespace-nowrap">Work &amp; Research</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-sm flex-shrink-0" style={{ background: "#1E4A10", opacity: 0.7 }} />
            <span className="font-sans text-sm tracking-wide opacity-60 whitespace-nowrap">Leadership</span>
          </div>
          <span className="font-sans text-sm opacity-40 mt-1 whitespace-nowrap">Hover to preview · Click to pin</span>
        </div>
      </div>

      {/* Mobile fallback — no tree, just timeline */}
      <div className="md:hidden px-6">
        <DualTimeline entries={experiences} />
      </div>
    </div>
  )
}
