import type { ReactNode } from "react";
import { Metric } from "@/components/Metric";

export type Role = {
  company: string;
  role: string;
  period: string;
  href?: string;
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
        Full-stack development from creating PRDs, Design, Execution, Measuring and Completion of projects.

        Established a culture of continuous integration, added monitoring and logging to our system to detect important points of failure, made our app 8x faster to load on the most critical endpoints. Heavy user of Claude Code with plugins like Superpowers to write specifications and implement, alongside with MCPs to fetch information faster and build dashboards.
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
        Joined as the Banking EM, then promoted by CTO to DX & Infra Manager. My stack was Typescript, Prisma, Turborepo, Next.js, Terraform, and AWS.

- Built payments and currency-conversion that moved $10M CAD/month across 6 currencies worldwide (Banking team, first 4 months)

- Cut CI from 27min to 10min (P95) and 15min to 5min on average runs
- Introduced DORA metrics to measure engineering performance and identifying bottlenecks across a team of 25 engineers. Helped reduce our Time to Merge in some teams from 9 days to 2 days
- Worked with Infra Contractor to maintain our infrastructure with Terraform
In charge of our security, collaborating with SOC 2 reports and vendor management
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
        Joined a virtual meetings platform I had spent two years reporting bugs to as a user, as its 5th
        engineer. Worked on Pesto V2 to improve the experience of our users in our meeting rooms.
        It shut down that October and we all met in San Francisco to say goodbye. Mostly used Typescript.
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
