import type { Metadata } from "next"
import { SkyCutout } from "@/components/sky-cutout"
import { ContactForm } from "@/components/contact-form"
import { site } from "@/content/site"

export const metadata: Metadata = { title: "Contact" }

export default function ContactPage() {
  return (
    <>
      {/* Full-bleed sky backdrop */}
      <div className="relative h-[40vh] w-full overflow-hidden">
        <SkyCutout src="/sky/sky1.jpg" alt="Sky" className="absolute inset-0 w-full h-full" parallax />
        <div className="absolute inset-0 bg-[var(--bg)]/40"/>
        <div className="absolute bottom-12 left-6 md:left-12">

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none">Drop me a line.</h1>
        </div>
      </div>

      <div className="px-6 md:px-12 py-24 max-w-7xl mx-auto grid md:grid-cols-2 gap-24">
        <div>
          <ContactForm />
        </div>
        <div className="space-y-6">
          <p className="font-mono text-xs tracking-widest uppercase opacity-40 mb-8">Direct Links</p>
          {[
            { label: "EM · Email", href: `mailto:${site.email}`, value: site.email },
            { label: "GH · GitHub", href: site.github, value: "azhang2718" },
            { label: "LI · LinkedIn", href: site.linkedin, value: "anthony-zhang-rice" },
          ].map(l => (
            <a key={l.label} href={l.href} className="block group" target="_blank" rel="noopener noreferrer">
              <p className="font-mono text-xs tracking-widest uppercase opacity-40 mb-1">{l.label}</p>
              <p className="text-lg border-b border-[var(--hairline)] pb-4 opacity-80 group-hover:opacity-100 transition-opacity">{l.value}</p>
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
