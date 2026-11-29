import { work, earlierWork } from "@/data/work";
import { projects } from "@/data/projects";
import { openSource } from "@/data/open-source";
import { testimonials } from "@/data/testimonials";

export type Section = { id: string; label: string; count?: string };

const pad = (n: number) => String(n).padStart(2, "0");

export const sections: Section[] = [
  { id: "work", label: "Work", count: pad(work.length + earlierWork.length) },
  { id: "projects", label: "Projects", count: pad(projects.length) },
  { id: "open-source", label: "Open Source", count: pad(openSource.length) },
  ...(testimonials.length > 0 ? [{ id: "kind-words", label: "Kind Words" }] : []),
  { id: "about", label: "About" },
];
