import type { Metadata } from "next"
import { ProjectGrid } from "@/components/project-grid"
import { projects } from "@/content/projects"

export const metadata: Metadata = { title: "Projects" }

export default function ProjectsPage() {
  return (
    <div className="px-8 md:px-16 py-24 max-w-7xl mx-auto">
      <p className="text-xs tracking-widest uppercase opacity-40 mb-12">All Projects</p>
      <ProjectGrid projects={projects} variant="showcase" />
    </div>
  )
}
