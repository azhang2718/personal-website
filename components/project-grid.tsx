import { ProjectCard } from "@/components/project-card"
import type { Project } from "@/content/projects"

interface ProjectGridProps {
  projects: Project[]
  variant?: "showcase" | "terminal"
}

export function ProjectGrid({ projects, variant = "showcase" }: ProjectGridProps) {
  const isTerminal = variant === "terminal"

  return (
    <div
      style={
        isTerminal
          ? {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
              gap: 32,
            }
          : {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
              columnGap: 40,
              rowGap: 56,
            }
      }
    >
      {projects.map(p => (
        <ProjectCard key={p.slug} project={p} variant={variant} />
      ))}
    </div>
  )
}
