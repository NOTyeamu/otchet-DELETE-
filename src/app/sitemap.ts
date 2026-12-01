import type { MetadataRoute } from "next";

import { site } from "@/content/site";
import { getAllSoftware, latestRelease } from "@/lib/software";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/software", "/about", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const programs = getAllSoftware().map((item) => ({
    url: `${site.url}/software/${item.slug}`,
    lastModified: latestRelease(item).date,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...pages, ...programs];
}
