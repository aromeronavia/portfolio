import { work } from "@/data/work";
import { projects } from "@/data/projects";
import { openSource } from "@/data/open-source";

export type Section = { id: string; label: string; count?: string };

const pad = (n: number) => String(n).padStart(2, "0");

export const sections: Section[] = [
  { id: "work", label: "Work", count: pad(work.length) },
  { id: "projects", label: "Projects", count: pad(projects.length) },
  { id: "open-source", label: "Open Source", count: pad(openSource.length) },
  { id: "about", label: "About" },
];
