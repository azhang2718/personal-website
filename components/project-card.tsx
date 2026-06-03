"use client"

import Link from "next/link"
import Image from "next/image"
import { Folder, ArrowUpRight } from "lucide-react"
import type { Project, TagCategory } from "@/content/projects"

// ─── Tag color map ───────────────────────────────────────────────────────────
const TAG_COLORS: Record<TagCategory, string> = {
  leadership: "var(--tag-leadership)",
}

// ─── Showcase card (light, editorial, image-led) ────────────────────────────
function ShowcaseCard({ project }: { project: Project }) {
  const { slug, title, blurb, thumbnail, categories = [], period } = project
  const dest = `/projects/${slug}`
  const firstColor = categories[0] ? TAG_COLORS[categories[0]] : "var(--ink)"

  return (
    <Link
      href={dest}
      aria-label={`${title} — view project`}
      className="group block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--sky)] rounded-[4px]"
    >
      {/* Thumbnail */}
      <div
        className="relative overflow-hidden"
        style={{ borderRadius: 16, aspectRatio: "16/10" }}
      >
        <Image
          src={thumbnail ?? "/sky/placeholder.jpg"}
          alt={title}
          fill
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.02]"
        />
      </div>

      {/* Text */}
      <div style={{ marginTop: 20 }}>
        {/* Title */}
        <h3
          className="font-sans font-semibold leading-tight tracking-[-0.01em] transition-colors duration-200"
          style={{
            fontSize: "clamp(22px, 2.2vw, 28px)",
            color: "var(--ink)",
          }}
        >
          <span className="group-hover:text-[var(--hover-color)]" style={{ "--hover-color": firstColor } as React.CSSProperties}>
            {title}
          </span>
        </h3>

        {/* Blurb */}
        <p
          className="font-sans leading-snug mt-3"
          style={{ fontSize: 17, color: "#5A5F66", maxWidth: "34ch", lineHeight: 1.4 }}
        >
          {blurb}
        </p>

        {/* Tags */}
        {categories.length > 0 && (
          <div className="flex flex-wrap mt-5" style={{ gap: 18 }}>
            {categories.map(cat => (
              <span
                key={cat}
                className="font-sans font-medium lowercase"
                style={{ fontSize: 15, color: TAG_COLORS[cat] }}
              >
                {cat}
              </span>
            ))}
          </div>
        )}

        {/* Period */}
        {period && (
          <p
            className="font-sans font-medium uppercase tracking-[0.06em] mt-[18px]"
            style={{ fontSize: 13, color: "#8A8F96" }}
          >
            {period}
          </p>
        )}
      </div>
    </Link>
  )
}

// ─── Terminal card (dark, monospace, icon-led) ───────────────────────────────
function TerminalCard({ project }: { project: Project }) {
  const { slug, title, blurb, tech = [], href, repo } = project
  const dest = href ?? repo ?? `/projects/${slug}`
  const externalDest = href ?? repo

  return (
    <Link
      href={dest}
      aria-label={`${title} — view project`}
      className="group block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--terminal-accent)] rounded-[18px]"
      {...(dest.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <article
        className="terminal-card-border h-full flex flex-col transition-all duration-[250ms] ease-in-out motion-safe:group-hover:-translate-y-1"
        style={{
          background: "var(--terminal-card)",
          border: "1px solid var(--terminal-border)",
          borderRadius: 18,
          padding: 36,
        }}
      >
        {/* Icon row */}
        <div className="flex items-start justify-between">
          <Folder
            aria-hidden
            style={{ width: 38, height: 38, color: "var(--terminal-accent)", strokeWidth: 1.75 }}
          />
          {externalDest && (
            <ArrowUpRight
              aria-hidden
              style={{
                width: 30,
                height: 30,
                color: "var(--terminal-accent)",
                strokeWidth: 1.75,
                transition: "transform 250ms ease",
              }}
              className="motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          )}
        </div>

        {/* Title */}
        <h3
          className="font-mono font-bold mt-10 leading-tight"
          style={{
            fontSize: "clamp(20px, 2vw, 26px)",
            color: "var(--terminal-title)",
          }}
        >
          {title}
        </h3>

        {/* Blurb */}
        <p
          className="font-mono mt-4 flex-1"
          style={{
            fontSize: 15,
            lineHeight: 1.55,
            color: "var(--terminal-blurb)",
            maxWidth: "46ch",
          }}
        >
          {blurb}
        </p>

        {/* Tech tags */}
        {tech.length > 0 && (
          <div className="flex flex-wrap mt-8" style={{ gap: "8px 28px" }}>
            {tech.map(t => (
              <span
                key={t}
                className="font-mono"
                style={{ fontSize: 14, color: "var(--terminal-tag)" }}
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </article>
    </Link>
  )
}

// ─── Public export ───────────────────────────────────────────────────────────
interface ProjectCardProps {
  project: Project
  variant?: "showcase" | "terminal"
}

export function ProjectCard({ project, variant = "showcase" }: ProjectCardProps) {
  return variant === "terminal"
    ? <TerminalCard project={project} />
    : <ShowcaseCard project={project} />
}
