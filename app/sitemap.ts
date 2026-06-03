import { MetadataRoute } from "next"
import { projects } from "@/content/projects"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://anthonyzhang.dev"
  return [
    { url: base, lastModified: new Date() },
    { url: `${base}/projects`, lastModified: new Date() },
    { url: `${base}/work`, lastModified: new Date() },
    { url: `${base}/about`, lastModified: new Date() },
    { url: `${base}/contact`, lastModified: new Date() },
    ...projects.map(p => ({ url: `${base}/projects/${p.slug}`, lastModified: new Date() })),
  ]
}
