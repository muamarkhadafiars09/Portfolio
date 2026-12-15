import type { MetadataRoute } from "next";
import { projects } from "@/src/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://muamar-khadafi.vercel.app";
  return [
    { url: base, lastModified: new Date() },
    ...projects.map((p) => ({
      url: `${base}/karya/${p.slug}`,
      lastModified: new Date(),
    })),
  ];
}
