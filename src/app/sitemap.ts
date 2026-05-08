import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/locales";

export const dynamic = "force-static";

const BASE = "https://findmybook.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const localePages = LOCALES.flatMap((locale) => [
    {
      url: `${BASE}/${locale}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 1,
    },
    {
      url: `${BASE}/${locale}/privacy`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    },
    {
      url: `${BASE}/${locale}/terms`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    },
  ]);

  return localePages;
}
