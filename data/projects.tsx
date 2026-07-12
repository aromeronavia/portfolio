import type { ReactNode } from "react";
import { Metric } from "@/components/Metric";

export type Project = {
  name: string;
  year: string;
  href?: string;
  description: ReactNode;
};

export const projects: Project[] = [
  {
    name: "Padel Deuce",
    year: "2025",
    href: "https://padeldeuce.com",
    description: (
      <>
        League and tournament management for padel clubs, priced <Metric>90%</Metric> under the
        incumbent monopoly. <Metric>3</Metric> paying customers.
      </>
    ),
  },
  {
    name: "r/place clone",
    year: "2024",
    description: (
      <>
        A shared pixel canvas in <Metric>Rust</Metric> and vanilla JavaScript. I posted it to
        Instagram; strangers filled it in under a day.
      </>
    ),
  },
  {
    name: "Fret Explorer",
    year: "2021",
    href: "https://618d475f7af86f000a6111e5--quirky-raman-ae5efa.netlify.app/",
    description: <>Greek scales mapped onto a guitar neck. I built it to learn them. It worked.</>,
  },
  {
    name: "Piano Keyboard",
    year: "2021",
    href: "http://pianokeyboard.xyz",
    description: <>A musician who codes eventually builds an instrument.</>,
  },
];
