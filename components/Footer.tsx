import { site } from "@/site.config";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line pt-8 pb-14">
      <p className="font-display text-xl font-light leading-snug text-ink md:text-2xl">
        Don't be shy!
      </p>

      <a
        href={`mailto:${site.email}`}
        className="mt-4 block rounded-md bg-accent px-4 py-3.5 text-center text-[0.845rem] font-medium text-bg transition-opacity hover:opacity-90 md:inline-block md:px-5"
      >
        {site.email}
      </a>

      <p className="mt-4 text-center font-mono text-[0.688rem] uppercase tracking-[0.1em] text-faint md:text-left">
        {site.location} · {site.timezone}
      </p>

      <p className="mt-2 text-center font-mono text-[0.688rem] text-faint md:text-left">
        This page ships under {site.pageWeightBudgetKb} KB. A test fails the build if it grows.
      </p>
    </footer>
  );
}
