import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/site"

const routes = [
  { path: "", priority: 1 },
  { path: "/getting-started", priority: 0.8 },
  { path: "/compare", priority: 0.7 },
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return routes.map(({ path, priority }) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }))
}
