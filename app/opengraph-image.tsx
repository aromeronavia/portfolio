import { site } from "@/site.config";
import { ogContentType, ogSize, renderOgCard } from "@/lib/og";

export const alt = `${site.name} — ${site.role}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOgCard({
    eyebrow: `${site.role} · ${site.location}`,
    title: site.headline.lead,
    accent: site.headline.accent,
    signature: site.name,
    metrics: ["8s → 500ms", "$10M CAD/mo"],
  });
}
