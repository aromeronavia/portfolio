"use client";

import { useActiveSection } from "@/lib/use-active-section";
import type { Section } from "@/data/sections";
import { site } from "@/site.config";

export function SectionNav({ sections, hasNotes }: { sections: Section[]; hasNotes: boolean }) {
  const active = useActiveSection(sections.map((s) => s.id));

  return (
    <nav aria-label="Sections" className="mt-8">
      {sections.map((section) => {
        const isActive = active === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={isActive ? "true" : undefined}
            className={`flex items-center justify-between border-b border-line py-2.5 text-[0.825rem] transition-colors first:border-t hover:text-ink ${
              isActive ? "text-ink" : "text-muted"
            }`}
          >
            {section.label}
            {section.count && (
              <span
                className={`font-mono text-[0.656rem] transition-colors ${
                  isActive ? "text-accent" : "text-faint"
                }`}
              >
                {section.count}
              </span>
            )}
          </a>
        );
      })}

      {hasNotes && (
        <a
          href="/notes"
          className="flex items-center justify-between border-b border-line py-2.5 text-[0.825rem] text-muted transition-colors hover:text-ink"
        >
          Writing
          <span className="font-mono text-[0.656rem] text-faint">↗</span>
        </a>
      )}

      <a
        href={site.cv}
        className="flex items-center justify-between border-b border-line py-2.5 text-[0.825rem] text-muted transition-colors hover:text-ink"
      >
        CV
        <span className="font-mono text-[0.656rem] text-faint">↗</span>
      </a>
    </nav>
  );
}
