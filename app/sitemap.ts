import type { MetadataRoute } from "next";
import { projects } from "@/content/portfolio";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL || "http://localhost:3000";
  return [
    "",
    "/about",
    "/projects",
    "/products",
    "/lab",
    "/contact",
    ...projects.map((p) => `/projects/${p.slug}`),
  ].map((path) => ({ url: `${base}${path}` }));
}
