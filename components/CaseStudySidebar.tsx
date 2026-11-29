import Link from "next/link";
import { site } from "@/site.config";
import type { CaseStudy } from "@/lib/content";

export function CaseStudySidebar({ study }: { study: CaseStudy }) {
  return (
    <aside className="mb-9 border-b border-line pb-6 md:sticky md:top-14 md:mb-0 md:self-start md:border-0 md:pb-0">
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 text-[0.8rem] text-muted transition-colors hover:text-ink"
      >
        <span aria-hidden className="font-mono">
          ←
        </span>
        {site.name}
      </Link>

      <dl className="mt-8 hidden md:block">
        <div className="border-t border-line py-2.5">
          <dt className="label uppercase">Role</dt>
          <dd className="mt-1.5 text-[0.8rem] text-muted">{study.role}</dd>
        </div>
        <div className="border-t border-line py-2.5">
          <dt className="label uppercase">Period</dt>
          <dd className="mt-1.5 font-mono text-[0.75rem] text-muted">{study.period}</dd>
        </div>
        {study.href && (
          <div className="border-t border-line py-2.5">
            <dt className="label uppercase">Site</dt>
            <dd className="mt-1.5 text-[0.8rem]">
              <a
                href={study.href}
                target="_blank"
                rel="noreferrer"
                className="text-muted underline decoration-line decoration-1 underline-offset-4 transition-colors hover:text-ink"
              >
                {new URL(study.href).hostname.replace(/^www\./, "")}
                <span aria-hidden className="ml-1 font-mono text-faint">
                  ↗
                </span>
              </a>
            </dd>
          </div>
        )}
        <div className="border-y border-line py-2.5">
          <dt className="label uppercase">Stack</dt>
          <dd className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono text-[0.72rem] text-muted">
            {study.stack.map((tech, i) => (
              <span key={tech} className="flex items-center gap-1.5">
                {i > 0 && (
                  <span aria-hidden className="text-faint">
                    ·
                  </span>
                )}
                {tech}
              </span>
            ))}
          </dd>
        </div>
      </dl>
    </aside>
  );
}
