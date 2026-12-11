import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/about", "/services", "/projects", "/certifications", "/skills", "/contact"].map((path, i) => ({
      url: `https://billyammm-portfolio.vercel.app${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: i === 0 ? 1 : 0.8,
    })),
  ];
}
