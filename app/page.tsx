"use client"
import { useRef, useState, useEffect } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ProjectGrid } from "@/components/project-grid"
import { projects } from "@/content/projects"
import { site, accomplishments } from "@/content/site"

export default function Home() {
  // ── Phase 1 → 2: name fades to about text ──
  const stickyRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: stickyRef,
    offset: ["start start", "end start"],
  })

  const nameOpacity  = useTransform(scrollYProgress, [0, 0.38], [1, 0])
  const nameY        = useTransform(scrollYProgress, [0, 0.42], [0, -40])
  const aboutOpacity = useTransform(scrollYProgress, [0.32, 0.60], [0, 1])
  const aboutY       = useTransform(scrollYProgress, [0.32, 0.60], [40, 0])
  const hintOpacity  = useTransform(scrollYProgress, [0, 0.10], [1, 0])

  // Doodle layer fades out AS the name fades and about-me comes in
  const doodleOpacity = useTransform(scrollYProgress, [0.10, 0.48], [1, 0])

  // ── Hero fade-out: synced with nav entry ──
  const [vh, setVh] = useState(900)
  useEffect(() => {
    const update = () => setVh(window.innerHeight)
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  const { scrollY } = useScroll()
  const enterPx   = vh * 1.1
  const settledPx = vh * 1.80

  // Fade speed between previous two attempts (55% → 90% of nav travel range)
  const heroOpacity = useTransform(scrollY, [enterPx, enterPx + (settledPx - enterPx) * 0.85], [1, 0])
  const tldrOpacity = useTransform(scrollY, [enterPx, enterPx + vh * 0.08], [0, 1])
  // T_start = vh*0.30 - 56 → section content (pt-14) always flush with nav bottom during travel
  const tldrY       = useTransform(scrollY, [enterPx, settledPx], [vh * 0.30 - 56, 0])

  return (
    <>
      {/* ══ HERO (sticky 180vh) — -mt-14 cancels layout padding so image fills full viewport ══ */}
      <div ref={stickyRef} className="h-[180vh] relative -mt-14">
        <motion.div
          style={{ opacity: heroOpacity }}
          className="sticky top-0 h-screen overflow-hidden"
        >
          {/* Layer 1 — plain sky background, always visible */}
          <Image
            src="/sky/background.png"
            alt="Sky"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />

          {/* Layer 2 — doodles: load-in left-to-right sweep (outer) × scroll fade (inner) */}
          <motion.div
            className="absolute inset-0 z-10"
            initial={{ "--sweep": "-30%" } as any}
            animate={{ "--sweep": "100%" } as any}
            transition={{ duration: 2.4, ease: "easeOut", delay: 0.6 }}
            style={{
              WebkitMaskImage: "linear-gradient(to right, black var(--sweep), transparent calc(var(--sweep) + 30%))",
              maskImage: "linear-gradient(to right, black var(--sweep), transparent calc(var(--sweep) + 30%))",
            } as React.CSSProperties}
          >
            <motion.div className="absolute inset-0" style={{ opacity: doodleOpacity }}>
              <Image
                src="/sky/doodles-transparent.png"
                alt=""
                fill
                priority
                className="object-cover object-center"
                sizes="100vw"
              />
            </motion.div>
          </motion.div>

          {/* Vignette for text readability */}
          <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/10 via-transparent to-black/20 pointer-events-none" />

          {/* Seamless bottom fade — blends image edge into page background */}
          <div
            className="absolute bottom-0 left-0 right-0 z-20 h-40 pointer-events-none"
            style={{ background: "linear-gradient(to bottom, transparent, var(--bg))" }}
          />

          {/* ── Phase 1: Name — fades in on load alongside doodles ── */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2.0, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
            className="absolute inset-0 z-20 pointer-events-none"
          >
            <motion.div
              style={{ opacity: nameOpacity, y: nameY }}
              className="absolute inset-0 flex flex-col items-center justify-start pt-10"
            >
              <h1
                className="text-[clamp(4rem,11vw,10rem)] font-bold leading-[0.95] tracking-[-0.02em] text-center text-[#F0EBE3]"
                style={{ fontFamily: "var(--font-gochi-hand)" }}
              >
                {site.name}
              </h1>
            </motion.div>
          </motion.div>

          {/* ── Phase 2: About ── */}
          <motion.div
            style={{ opacity: aboutOpacity, y: aboutY }}
            className="absolute inset-0 z-20 flex flex-col justify-center px-8 md:px-16 pointer-events-none"
          >
            <div className="max-w-[68ch] space-y-5">
              <p className="text-[clamp(1.6rem,3.5vw,2.8rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white drop-shadow-sm" style={{ fontFamily: "var(--font-gochi-hand)" }}>
                Hi! I'm Anthony, a student at Rice University studying Electrical & Computer Engineering.
              </p>
              <p className="text-[clamp(1.4rem,2.8vw,2.2rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white/50 drop-shadow-sm" style={{ fontFamily: "var(--font-gochi-hand)" }}>
                I'm interested in how microelectronics, embedded systems, robotics can be used to enhance and improve people's lives.
              </p>
            </div>
          </motion.div>

          {/* Scroll hint */}
          <motion.p
            style={{ opacity: hintOpacity }}
            className="absolute bottom-8 left-8 md:left-16 z-20 font-mono text-[10px] tracking-widest uppercase text-white/50 pointer-events-none"
          >
            Scroll
          </motion.p>
        </motion.div>
      </div>

      {/* ══ TL;DR ══ */}
      <motion.section
        style={{ opacity: tldrOpacity, y: tldrY }}
        className="min-h-screen flex flex-col justify-center px-8 md:px-16 pt-14 pb-24 bg-[var(--bg)]"
      >
        <div className="max-w-4xl space-y-12 mx-auto text-center">
          <p className="text-3xl md:text-4xl font-bold leading-snug opacity-40" style={{ fontFamily: "var(--font-gochi-hand)" }}>
            aside from exploding circuits and debugging code at 2am, i also:
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <p className="text-xl md:text-2xl font-bold leading-snug opacity-70">
              led Rice&apos;s largest cultural organization, CSA, as President
            </p>
            <p className="text-xl md:text-2xl font-bold leading-snug opacity-50">
              teach kids with disabilities to ice skate through Adaptive Skate
            </p>
            <p className="text-xl md:text-2xl font-bold leading-snug opacity-40">
              ran a half marathon, and am preparing to run a full!
            </p>
          </div>
          <p className="text-3xl md:text-4xl font-bold leading-snug opacity-40" style={{ fontFamily: "var(--font-gochi-hand)" }}>
            in everything i do, i'm always looking to learn and experience new things!
          </p>
        </div>
      </motion.section>

      {/* ══ SELECTED WORK ══ */}
      <div className="border-t border-[var(--hairline)] mx-8 md:mx-16" />
      <section className="px-8 md:px-16 py-24 max-w-7xl mx-auto">
        <div className="flex items-baseline justify-between mb-12">
          <p className="text-xs tracking-widest uppercase opacity-40">Selected Work</p>
          <Link href="/projects" className="font-mono text-xs tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity border-b border-[var(--ink)] border-opacity-20 pb-px">
            All Projects →
          </Link>
        </div>
        <ProjectGrid projects={projects.filter(p => p.featured)} variant="showcase" />
      </section>

    </>
  )
}
