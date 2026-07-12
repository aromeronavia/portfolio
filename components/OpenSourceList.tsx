import type { Contribution } from "@/data/open-source";

export function OpenSourceList({ contributions }: { contributions: Contribution[] }) {
  return (
    <ul>
      {contributions.map((c) => (
        <li key={c.repo}>
          <a
            href={c.href}
            target="_blank"
            rel="noreferrer"
            className="group block border-b border-line-soft py-3.5"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[0.863rem] font-medium text-ink">
                <span className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-line">
                  {c.repo}
                </span>
              </h3>
              <span className="shrink-0 font-mono text-[0.675rem] text-faint">{c.year}</span>
            </div>
            <p className="mt-1.5 max-w-[62ch] text-[0.813rem] leading-[1.6] text-muted">
              {c.description}
            </p>
          </a>
        </li>
      ))}
    </ul>
  );
}
