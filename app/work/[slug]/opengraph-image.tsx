import { site } from "@/site.config";
import { getCaseStudies, getCaseStudy } from "@/lib/content";
import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = `Case study — ${site.name}`;

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getCaseStudies().map((study) => ({ slug: study.slug }));
}

/** A shared case study link should carry its own headline and numbers, not the homepage's. */
export default async function CaseStudyImage({ params }: Params) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) throw new Error(`No case study "${slug}"`);

  return renderOgCard({
    eyebrow: `${study.company} · ${study.role}`,
    title: study.title,
    signature: site.name,
    metrics: study.metrics.slice(0, 2).map((m) => m.value),
  });
}
