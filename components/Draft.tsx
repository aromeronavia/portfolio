import type { ReactNode } from "react";
import { showDrafts } from "@/lib/drafts";

/**
 * A note from the author to the author. Visible in `next dev`, absent from the
 * production build — so a case study can carry its own unanswered questions
 * without ever publishing them.
 */
export function Draft({ children }: { children: ReactNode }) {
  if (!showDrafts) return null;

  return (
    <aside
      data-draft
      className="my-7 rounded-md border border-dashed border-faint/60 px-5 py-4 text-[0.85rem] leading-relaxed text-faint [&_p]:mb-2 [&_p]:text-[0.85rem] [&_p:last-child]:mb-0 [&_p]:text-faint"
    >
      <p className="label mb-3 uppercase">Draft · only visible in dev</p>
      {children}
    </aside>
  );
}
