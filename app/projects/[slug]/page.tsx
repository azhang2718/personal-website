import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { projects } from "@/content/projects"

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const p = projects.find(p => p.slug === slug)
  return { title: p?.title ?? "Project" }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const p = projects.find(p => p.slug === slug)
  if (!p) notFound()

  return (
    <div className="px-8 md:px-16 py-20 max-w-4xl mx-auto">

      {/* ── Back ── */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity mb-16"
      >
        ← Projects
      </Link>

      {/* ── Header ── */}
      <header className="mb-14">
        {p.course && (
          <p className="font-mono text-xs tracking-widest uppercase opacity-40 mb-4">
            {p.course}
          </p>
        )}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[0.95] mb-6">
          {p.title}
        </h1>
        <p className="text-xl md:text-2xl opacity-60 leading-snug max-w-[52ch]">
          {p.blurb}
        </p>

        {/* Links */}
        <div className="flex flex-wrap gap-6 mt-8">
          {p.repo && (
            <a
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase border-b border-[var(--ink)] border-opacity-40 pb-px opacity-60 hover:opacity-100 transition-opacity"
            >
              GitHub ↗
            </a>
          )}
          {p.href && !p.href.startsWith("/") && p.href !== p.repo && (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase border-b border-[var(--ink)] border-opacity-40 pb-px opacity-60 hover:opacity-100 transition-opacity"
            >
              Live Site ↗
            </a>
          )}
        </div>
      </header>

      {/* ── Tech stack ── */}
      {p.tech && p.tech.length > 0 && (
        <section className="mb-16">
          <p className="font-mono text-[10px] tracking-widest uppercase opacity-30 mb-4">Skills</p>
          <div className="flex flex-wrap gap-2">
            {p.tech.map(t => (
              <span
                key={t}
                className="font-mono text-xs px-3 py-1 border border-[var(--hairline)] opacity-70"
              >
                {t}
              </span>
            ))}
          </div>
        </section>
      )}

      <div className="border-t border-[var(--hairline)] mb-14" />

      {/* ── Overview ── */}
      {p.overview && (
        <section className="mb-14">
          <p className="font-mono text-[10px] tracking-widest uppercase opacity-30 mb-5">Overview</p>
          <div className="space-y-5 max-w-[65ch]">
            {p.overview.split("\n\n").map((para, i) => (
              <p key={i} className="text-lg leading-relaxed opacity-80">{para}</p>
            ))}
          </div>
        </section>
      )}

      {/* ── Highlights ── */}
      {p.highlights && p.highlights.length > 0 && (
        <section className="mb-14">
          <p className="font-mono text-[10px] tracking-widest uppercase opacity-30 mb-5">Highlights</p>
          <ul className="space-y-3">
            {p.highlights.map((h, i) => (
              <li key={i} className="flex gap-4 items-start">
                <span className="font-mono text-xs opacity-30 mt-[3px] flex-shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-base leading-snug opacity-80">{h}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ── Sections (problem / process / reflection) ── */}
      {p.sections && p.sections.length > 0 && (
        <div className="space-y-14 mb-14">
          {p.sections.map((s, i) => (
            <section key={i}>
              <p className="font-mono text-[10px] tracking-widest uppercase opacity-30 mb-5">{s.heading}</p>
              <div className="space-y-5 max-w-[65ch]">
                {s.body.split("\n\n").map((para, j) => (
                  <p key={j} className="text-lg leading-relaxed opacity-80">{para}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* ── Specs / Results ── */}
      {p.specs && p.specs.length > 0 && (
        <section className="mb-14">
          <p className="font-mono text-[10px] tracking-widest uppercase opacity-30 mb-5">Key Numbers</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-px border border-[var(--hairline)]">
            {p.specs.map(s => (
              <div key={s.label} className="px-5 py-4 border-r border-b border-[var(--hairline)]">
                <p className="font-mono text-[10px] tracking-widest uppercase opacity-30 mb-1">{s.label}</p>
                <p className="text-sm font-semibold">{s.value}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Hardware table ── */}
      {p.hardware && p.hardware.length > 0 && (
        <section className="mb-14">
          <p className="font-mono text-[10px] tracking-widest uppercase opacity-30 mb-5">Hardware</p>
          <div className="border border-[var(--hairline)]">
            {p.hardware.map((h, i) => (
              <div
                key={i}
                className="grid grid-cols-[1fr_1.5fr_2fr] gap-4 px-5 py-3 border-b border-[var(--hairline)] last:border-b-0 text-sm"
              >
                <span className="opacity-40">{h.component}</span>
                <span className="font-medium">{h.part}</span>
                <span className="opacity-60">{h.role}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Footer nav ── */}
      <div className="border-t border-[var(--hairline)] pt-10 mt-10 flex justify-between items-center">
        <Link
          href="/projects"
          className="font-mono text-xs tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity"
        >
          ← All Projects
        </Link>
        {(p.repo || p.href) && (
          <a
            href={p.repo ?? p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity"
          >
            View on GitHub ↗
          </a>
        )}
      </div>

    </div>
  )
}
