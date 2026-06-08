import type { Metadata } from "next"
import { ProjectGrid } from "@/components/project-grid"
import { projects } from "@/content/projects"

export const metadata: Metadata = { title: "Projects" }

export default function ProjectsPage() {
  return (
    <div className="px-8 md:px-16 py-24 max-w-7xl mx-auto">
      <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none mb-20 text-center" style={{ fontFamily: "var(--font-gochi-hand)" }}>All Projects</h1>
      <ProjectGrid projects={projects} variant="showcase" />
    </div>
  )
}
