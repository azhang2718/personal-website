import type { Metadata } from "next"
import { SkyCutout } from "@/components/sky-cutout"

export const metadata: Metadata = { title: "About" }

export default function AboutPage() {
  return (
    <div className="px-6 md:px-12 py-24 max-w-7xl mx-auto">

      <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-16 text-center" style={{ fontFamily: "var(--font-gochi-hand)" }}>About Me :)</h1>
      <div className="grid md:grid-cols-2 gap-12 md:gap-24">
        <SkyCutout src="/sky/sky1.jpg" alt="Sky" className="aspect-[3/4] w-full" />
        <div className="flex flex-col justify-center gap-8">
          <div className="space-y-4 text-base leading-relaxed opacity-80 max-w-[48ch]">
            <p>I&apos;m Anthony Zhang, an ECE student at Rice University interested in the boundary between analog hardware and digital systems — from transistor-level IC design to full-stack software.</p>
            <p>I build things that are careful: circuits that don&apos;t waste power, interfaces that don&apos;t waste attention, code that doesn&apos;t waste cycles.</p>
            <p>Outside of engineering: I think about typography, editorial design, and what it means to make something look like it was inevitable.</p>
          </div>
          <div>
            <p className="font-mono text-xs tracking-widest uppercase opacity-40 mb-4">Tools · Focus</p>
            <ul className="font-mono text-sm space-y-1 opacity-60">
              {["Cadence Virtuoso", "KiCad", "Python / NumPy", "TypeScript / Next.js", "C / C++", "Java", "Analog IC Design", "Embedded Systems"].map(t => (
                <li key={t} className="flex items-center gap-2 before:content-['—'] before:opacity-30">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
