import type { Project } from "@/data/projects";

function Card({ project }: { project: Project }) {
  return (
    <>
      <div className="flex items-center justify-between">
        <h3 className="text-[0.9rem] font-medium text-ink">{project.name}</h3>
        <span className="font-mono text-[0.688rem] text-faint transition-colors group-hover:text-ink">
          {project.href ? "↗" : project.year}
        </span>
      </div>
      <p className="mt-2 text-[0.813rem] leading-[1.6] text-muted">{project.description}</p>
    </>
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="mt-3.5 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line-soft bg-line-soft sm:grid-cols-2">
      {projects.map((project) =>
        project.href ? (
          <a
            key={project.name}
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="group bg-bg p-5 transition-colors hover:bg-raised"
          >
            <Card project={project} />
          </a>
        ) : (
          <div key={project.name} className="bg-bg p-5">
            <Card project={project} />
          </div>
        ),
      )}
    </div>
  );
}
