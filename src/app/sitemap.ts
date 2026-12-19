import type { MetadataRoute } from "next";
import { COMPETITORS, INDUSTRIES } from "@/data/seoCatalog";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://starpulse.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const core: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/app`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    {
      url: `${BASE_URL}/tools/google-review-link-generator`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/tools/ai-review-reply-generator`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${BASE_URL}/tools/review-widget-generator`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const comp: MetadataRoute.Sitemap = COMPETITORS.map((c) => ({
    url: `${BASE_URL}/alternatives/${c.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const ind: MetadataRoute.Sitemap = INDUSTRIES.map((i) => ({
    url: `${BASE_URL}/industries/${i.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...core, ...comp, ...ind];
}
