import Link from "next/link";
import type { Project } from "@/data/projects";

function Card({ project }: { project: Project }) {
  const marker = project.caseStudy ? "Case study →" : project.href ? "↗" : project.year;

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[0.9rem] font-medium text-ink">{project.name}</h3>
        <span className="whitespace-nowrap font-mono text-[0.62rem] uppercase tracking-[0.1em] text-faint transition-colors group-hover:text-ink">
          {marker}
        </span>
      </div>
      <p className="mt-2 text-[0.813rem] leading-[1.6] text-muted">{project.description}</p>
    </>
  );
}

// A lone last card spans both columns rather than leaving an empty cell beside it.
const cell = "bg-bg p-5 sm:odd:last:col-span-2";
const linkClass = `group ${cell} transition-colors hover:bg-raised`;

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="mt-3.5 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line-soft bg-line-soft sm:grid-cols-2">
      {projects.map((project) => {
        if (project.caseStudy) {
          return (
            <Link key={project.name} href={`/work/${project.caseStudy}`} className={linkClass}>
              <Card project={project} />
            </Link>
          );
        }

        if (project.href) {
          return (
            <a key={project.name} href={project.href} target="_blank" rel="noreferrer" className={linkClass}>
              <Card project={project} />
            </a>
          );
        }

        return (
          <div key={project.name} className={cell}>
            <Card project={project} />
          </div>
        );
      })}
    </div>
  );
}
