import type { ReactNode } from "react";
import { Metric } from "@/components/Metric";

export type Project = {
  name: string;
  year: string;
  /** External link. Ignored when a published case study exists; the case study links out instead. */
  href?: string;
  /** Slug of a case study in content/work. */
  caseStudy?: string;
  /** Links are allowed only when the card has neither href nor caseStudy (no nested links). */
  description: ReactNode;
};

const inlineLink =
  "text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:decoration-muted";

export const projects: Project[] = [
  {
    name: "Padel Deuce",
    year: "2025",
    href: "https://padeldeuce.com",
    caseStudy: "padel-deuce",
    description: (
      <>
        League and tournament management for padel clubs, priced <Metric>90%</Metric> under the
        incumbent. <Metric>3</Metric> paying customers.
      </>
    ),
  },
  {
    name: "r/place clone",
    year: "2024",
    description: (
      <>
        A shared pixel canvas in Rust and vanilla JavaScript. I posted it on Instagram, friends
        started filling it in within a day, and around <Metric>10k</Metric> pixels got drawn.
      </>
    ),
  },
  {
    name: "Music tools",
    year: "2021",
    description: (
      <>
        A{" "}
        <a href="http://pianokeyboard.xyz" target="_blank" rel="noreferrer" className={inlineLink}>
          piano keyboard
        </a>{" "}
        built with Vue, hand-written CSS and the Web Audio API, and{" "}
        <a
          href="https://618d475f7af86f000a6111e5--quirky-raman-ae5efa.netlify.app/"
          target="_blank"
          rel="noreferrer"
          className={inlineLink}
        >
          Fret Explorer
        </a>
        , which maps the Greek modes onto a guitar neck. Not pretty, but I learned from both.
      </>
    ),
  },
];
