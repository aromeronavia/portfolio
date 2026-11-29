import Link from "next/link";
import type { Role } from "@/data/work";

function Row({ role }: { role: Role }) {
  return (
    <div className="md:grid md:grid-cols-[1fr_96px] md:items-baseline md:gap-6">
      <div>
        {/* Mobile: the year cannot sit beside the description at 340px, so it
            pairs with the job title in a meta line above the company name. */}
        <div className="flex items-baseline justify-between md:hidden">
          <span className="font-mono text-[0.66rem] uppercase tracking-[0.09em] text-faint">
            {role.role}
          </span>
          <span className="font-mono text-[0.675rem] text-faint">{role.period}</span>
        </div>

        <h3 className="mt-2 text-[0.97rem] font-medium text-ink md:mt-0">
          <span className="underline decoration-transparent decoration-1 underline-offset-[6px] transition-colors group-hover:decoration-line">
            {role.company}
          </span>
          {role.caseStudy && (
            <span className="ml-2.5 whitespace-nowrap font-mono text-[0.62rem] uppercase tracking-[0.1em] text-faint transition-colors group-hover:text-ink">
              Case study →
            </span>
          )}
        </h3>

        <p className="mt-1.5 hidden font-mono text-[0.72rem] uppercase tracking-[0.09em] text-faint md:block">
          {role.role}
        </p>

        {/* A div, not a p: descriptions hold their own paragraphs and lists. */}
        <div className="mt-2.5 max-w-[62ch] space-y-2 text-[0.863rem] leading-[1.65] text-muted [&_li]:relative [&_li]:pl-4 [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:text-faint [&_li]:before:content-['–'] [&_ul]:space-y-1.5">
          {role.description}
        </div>
      </div>

      <p className="hidden text-right font-mono text-xs text-faint md:block">{role.period}</p>
    </div>
  );
}

export function WorkList({ work }: { work: Role[] }) {
  return (
    <div>
      {work.map((role) => {
        const className = "group block border-b border-line-soft py-5";

        if (role.caseStudy) {
          return (
            <Link key={role.company} href={`/work/${role.caseStudy}`} className={className}>
              <Row role={role} />
            </Link>
          );
        }

        if (role.href) {
          return (
            <a
              key={role.company}
              href={role.href}
              target="_blank"
              rel="noreferrer"
              className={className}
            >
              <Row role={role} />
            </a>
          );
        }

        return (
          <div key={role.company} className="border-b border-line-soft py-5">
            <Row role={role} />
          </div>
        );
      })}
    </div>
  );
}
