import { site } from "@/site.config";
import { sections } from "@/data/sections";
import { SectionNav } from "@/components/SectionNav";

function Socials({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-3.5 ${className}`}>
      {site.socials.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            aria-label={s.name}
            className="font-mono text-[0.72rem] text-faint transition-colors hover:text-ink"
          >
            {s.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Availability() {
  return (
    <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[0.72rem] text-muted md:mt-7 md:border-0 md:px-0 md:py-0">
      {site.availabilityIsOpen && (
        <span
          aria-hidden
          className="size-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_0_3px_rgba(201,168,130,0.16)]"
        />
      )}
      {site.availability}
    </p>
  );
}

export function Sidebar({ hasNotes }: { hasNotes: boolean }) {
  return (
    <aside className="mb-9 border-b border-line pb-6 md:sticky md:top-14 md:mb-0 md:self-start md:border-0 md:pb-0">
      <div className="flex items-start justify-between md:block">
        <div>
          <p className="text-base font-medium tracking-tight text-ink md:text-[1.05rem]">
            {site.name}
          </p>
          <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">
            {site.role}
            <br />
            {site.location}
          </p>
        </div>
        <Socials className="pt-1 md:hidden" />
      </div>

      <div className="hidden md:block">
        <SectionNav sections={sections} hasNotes={hasNotes} />
      </div>

      <Availability />
      <Socials className="mt-7 hidden md:flex" />
    </aside>
  );
}
