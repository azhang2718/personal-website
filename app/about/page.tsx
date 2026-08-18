import type { Metadata } from "next"
import { SkyCutout } from "@/components/sky-cutout"

export const metadata: Metadata = { title: "About" }

export default function AboutPage() {
  return (
    <div className="px-6 md:px-12 py-24 max-w-7xl mx-auto">

      <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-16 text-center" style={{ fontFamily: "var(--font-gochi-hand)" }}>About Me :)</h1>
      <div className="grid md:grid-cols-2 gap-12 md:gap-24">
        <SkyCutout src="/about/headshot.png" alt="Anthony Zhang" className="aspect-[3/4] w-full" />
        <div className="flex flex-col justify-center gap-8">
          <div className="space-y-4 text-base leading-relaxed opacity-80 max-w-[48ch]">
            <p>I&apos;m Anthony Zhang, an Electrical and Computer Engineering student at Rice University who loves keeping up with the latest technological advancements in AI computing and robotics. I love learning new skills and building new projects, whether it be from transistor-level IC design to full-stack software. Most importantly though, I am constantly looking for ways in which my projects and skills can be used to create tangible social impact and help others.</p>
          </div>
          <p className="text-base leading-relaxed opacity-80 max-w-[48ch]">When engineering gets too stressful, I enjoy rock climbing, playing volleyball, doing arts &amp; crafts, and spending time with my two cats.</p>
          <div>
            <p className="font-mono text-xs tracking-widest uppercase opacity-40 mb-4">Skills · Tools</p>
            <ul className="font-mono text-sm flex flex-wrap gap-x-5 gap-y-1 opacity-60">
              {[
                "Python", "C", "C++", "Java", "Verilog",
                "Cadence Virtuoso", "KiCad", "ngspice",
                "PID Control", "Communication Protocols",
                "Analog IC Design", "Embedded Systems", "Microcontrollers", "Linux",
              ].map(t => (
                <li key={t} className="flex items-center gap-2 before:content-['—'] before:opacity-30">{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
