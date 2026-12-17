import type { MetadataRoute } from "next";
import { cases, hero, site } from "@/content/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  /* Built once per deploy, so this is the day the site last changed */
  const lastModified = new Date();
  const images = [hero.photo.src, cases.sitesforux.preview.still?.src, ...cases.quibble.platform.tour.screens.map((s) => s.src)]
    .filter(Boolean)
    .map((src) => `${site.url}${src}`);

  return [
    { url: site.url, lastModified, images },
    { url: `${site.url}/report`, lastModified },
  ];
}
