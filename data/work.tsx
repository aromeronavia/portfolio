import type { ReactNode } from "react";
import { Metric } from "@/components/Metric";

export type Role = {
  company: string;
  role: string;
  period: string;
  href?: string;
  /** Slug of a case study in content/work. Absent means the row does not link. */
  caseStudy?: string;
  description: ReactNode;
};

export const work: Role[] = [
  {
    company: "Prefix",
    role: "Senior Product Engineer",
    period: "2025 —",
    href: "https://useprefix.com",
    caseStudy: "prefix",
    description: (
      <>
        Raised a seed round with a team of three engineers. Cut P95 initial load from{" "}
        <Metric>8s → 500ms</Metric> and CI from <Metric>18min → 4min</Metric>. Set the
        Domain-Driven Design boundaries the product team now argues in.
      </>
    ),
  },
  {
    company: "Keep",
    role: "Engineering Manager",
    period: "2023 — 25",
    href: "https://trykeep.com",
    caseStudy: "keep",
    description: (
      <>
        Managed multiple teams, including managers. Built payments and currency conversion moving{" "}
        <Metric>$10M CAD/mo</Metric> across six currencies. Introduced DORA metrics across the
        25-engineer org; time to merge fell <Metric>9d → 2d</Metric> in some teams.
      </>
    ),
  },
  {
    company: "Neurelo",
    role: "Founding Engineer",
    period: "2022 — 23",
    href: "https://web.archive.org/web/20260202011551/https://neurelo.com/",
    caseStudy: "neurelo",
    description: (
      <>
        Connect a database, get an API. Designed the first UI in Figma, built it in Next.js, then
        wrote query and migration internals in <Metric>Rust</Metric>. Hired the founding product
        team. The company shut down in 2024.
      </>
    ),
  },
  {
    company: "Pesto",
    role: "Software Engineer",
    period: "2022",
    href: "https://web.archive.org/web/20220313122453/https://pesto.app/",
    description: (
      <>
        Joined the platform I had spent two years reporting bugs to as a user, as its third
        engineer. Rebuilt the meeting rooms. It shut down that October and we all met in San
        Francisco to say goodbye.
      </>
    ),
  },
  {
    company: "ShipHero",
    role: "Software Engineer",
    period: "2021 — 22",
    href: "https://www.shiphero.com",
    description: (
      <>
        Backend for the logistics and backstage teams in Python and Flask, plus the React Native app
        warehouse crews used to find products and pack them for delivery.
      </>
    ),
  },
];
