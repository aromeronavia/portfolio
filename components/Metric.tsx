import type { ReactNode } from "react";

/**
 * The only component permitted to use --color-accent.
 *
 * Mono + tan means "this is a measured quantity". That single rule is what makes
 * a page with no images scannable: the eye finds $10M CAD/mo and 8s → 500ms
 * without reading a word of prose. Using the accent for emphasis, decoration, or
 * links dilutes it into noise.
 */
export function Metric({ children }: { children: ReactNode }) {
  // nowrap: "8s → 500ms" is one fact and must never break across two lines.
  return <span className="whitespace-nowrap font-mono text-[0.9em] text-accent">{children}</span>;
}
