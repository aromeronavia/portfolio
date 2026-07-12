"use client";

import { useEffect, useState } from "react";
import { useActiveSection } from "@/lib/use-active-section";
import type { Section } from "@/data/sections";
import { site } from "@/site.config";

/**
 * The sidebar cannot stick at 340px, so its function splits from its content.
 * The content becomes a header block read once; the function — persistent
 * identity — becomes this bar. No hamburger: a menu to reach four anchors on a
 * page you are already scrolling is theater.
 */
export function MobileBar({ sections }: { sections: Section[] }) {
  const active = useActiveSection(sections.map((s) => s.id));
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 220);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const label = sections.find((s) => s.id === active)?.label;

  return (
    <div
      data-testid="mobile-bar"
      data-shown={shown}
      /* visibility, not aria-hidden: aria-hidden on a container holding a focusable
         link leaves it reachable by keyboard but invisible to screen readers. */
      className={`fixed inset-x-0 top-0 z-20 border-b border-line bg-bg/85 backdrop-blur-md transition-[opacity,visibility] duration-200 md:hidden ${
        shown ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <a href="#top" className="text-[0.825rem] font-medium text-ink">
          {site.name}
        </a>
        <span className="font-mono text-[0.656rem] uppercase tracking-[0.12em] text-accent">
          {label}
        </span>
      </div>
    </div>
  );
}
