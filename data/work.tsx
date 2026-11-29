import type { ReactNode } from "react";
import { Metric } from "@/components/Metric";

export type Role = {
  company: string;
  role: string;
  period: string;
  href?: string;
  /** Slug of a case study in content/work. Absent, or a draft, means the row does not link to one. */
  caseStudy?: string;
  /**
   * Rendered inside a link, so no <a> tags here. Paragraphs and lists are fine:
   * write <p> and <ul>, not Markdown — JSX collapses newlines and "- " bullets.
   */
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
        <p>
          I own projects end to end: PRDs, design, building, measuring and shipping. One of three
          product engineers who helped raise our seed round.
        </p>
        <ul>
          <li>
            Cut P95 initial load from <Metric>8s → 500ms</Metric> and CI from{" "}
            <Metric>18min → 4min</Metric>.
          </li>
          <li>
            Added Datadog APM and logs to catch critical failures, and PostHog to show with evidence
            whether a feature is working.
          </li>
          <li>
            Heavy Claude Code user: Superpowers to write specs and implement them, MCPs to pull
            information and build dashboards.
          </li>
        </ul>
      </>
    ),
  },
  {
    company: "Keep",
    role: "Engineering Manager",
    period: "2023 — 25",
    href: "https://web.archive.org/web/2025/https://trykeep.com/",
    caseStudy: "keep",
    description: (
      <>
        <p>
          Joined as the Banking EM; the CTO later promoted me to DX & Infra Manager. TypeScript,
          Prisma, Turborepo, Next.js, Terraform and AWS.
        </p>
        <ul>
          <li>
            Built payments and currency conversion moving <Metric>$10M CAD/mo</Metric> across six
            currencies, in my first four months.
          </li>
          <li>
            Cut CI from <Metric>27min → 10min</Metric> at P95 and <Metric>15min → 5min</Metric> on
            average runs.
          </li>
          <li>
            Introduced DORA metrics across 25 engineers; time to merge fell{" "}
            <Metric>9d → 2d</Metric> in some teams.
          </li>
          <li>Owned infrastructure in Terraform and security: SOC 2 reports and vendor management.</li>
        </ul>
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
      <p>
        Connect a database, get an API. Designed the first UI in Figma and built it in Next.js,
        shipped Custom Queries in the Rust engine, and helped hire the founding product team. Shut
        down in 2024.
      </p>
    ),
  },
  {
    company: "Pesto",
    role: "Software Engineer",
    period: "2022",
    href: "https://web.archive.org/web/20220313122453/https://pesto.app/",
    description: (
      <p>
        Joined a virtual meetings platform I had spent two years reporting bugs to as a user, as its
        5th engineer. Worked on Pesto V2 in TypeScript and React, and shipped in-meeting Reactions, a
        feature most competitors later copied. It shut down that October and we all met in San
        Francisco to say goodbye.
      </p>
    ),
  },
  {
    company: "ShipHero",
    role: "Software Engineer",
    period: "2021 — 22",
    href: "https://www.shiphero.com",
    description: (
      <p>
        Backend for the logistics and backstage teams in Python and Flask. Scaled AWS SQS FIFO
        throughput past the <Metric>20k</Metric> in-flight job ceiling that was bottlenecking us,
        and worked on the React Native app warehouse crews use to find and pack products.
      </p>
    ),
  },
];

/** Older roles: one line each, so the first ten years are on the page without crowding it. */
export const earlierWork: Role[] = [
  {
    company: "GoExpedi",
    role: "Engineering Manager",
    period: "2020 — 21",
    description: (
      <p>
        Promoted from engineer to manager within four months, leading <Metric>14</Metric> engineers.
        Introduced feature flags to end long-lived branches. Shut down in 2022.
      </p>
    ),
  },
  {
    company: "Rever",
    role: "Senior Product Engineer",
    period: "2018 — 20",
    href: "https://reverscore.com/",
    description: (
      <p>
        One of the first engineers, after a seed round led by Sequoia (its first investment in a
        Mexican startup). Built offline-first APIs for manufacturing plants with no reliable Wi-Fi.
      </p>
    ),
  },
  {
    company: "Wizeline",
    role: "Software Engineer",
    period: "2016 — 18",
    href: "https://www.wizeline.com/",
    description: (
      <p>
        Founding engineer of the Bots Platform. Owned the engine that compiled customer requests into
        chatbots for Messenger and Intercom; the biggest customer was the Australian Open.
      </p>
    ),
  },
];
