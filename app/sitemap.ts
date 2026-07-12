import type { MetadataRoute } from "next";
import { site } from "@/site.config";
import { getCaseStudies, getNotes } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const studies = getCaseStudies().map((s) => ({ url: `${site.url}/work/${s.slug}` }));
  const notes = getNotes().map((n) => ({ url: `${site.url}/notes/${n.slug}` }));

  return [{ url: site.url }, ...studies, ...notes];
}
