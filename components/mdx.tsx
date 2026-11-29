import type { MDXComponents } from "mdx/types";
import { Metric } from "@/components/Metric";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Draft } from "@/components/Draft";

export const mdxComponents: MDXComponents = {
  Metric,
  BeforeAfter,
  Draft,
  h2: (props) => (
    <h2
      className="mt-14 mb-4 font-display text-2xl font-light tracking-tight text-ink"
      {...props}
    />
  ),
  h3: (props) => <h3 className="mt-10 mb-3 text-base font-medium text-ink" {...props} />,
  p: (props) => <p className="mb-5 text-[0.938rem] leading-[1.75] text-muted" {...props} />,
  a: (props) => (
    <a
      className="text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:decoration-accent"
      {...props}
    />
  ),
  ul: (props) => <ul className="mb-5 list-disc space-y-2 pl-5" {...props} />,
  ol: (props) => <ol className="mb-5 list-decimal space-y-2 pl-5" {...props} />,
  li: (props) => (
    <li
      className="relative text-[0.938rem] leading-[1.75] text-muted marker:text-faint before:absolute before:-left-5 before:text-faint"
      {...props}
    />
  ),
  strong: (props) => <strong className="font-medium text-ink" {...props} />,
  em: (props) => <em className="font-display italic text-ink" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="my-7 border-l border-line py-1 pl-5 font-display text-lg font-light italic leading-relaxed text-ink"
      {...props}
    />
  ),
  hr: () => <hr className="my-12 border-line" />,
  code: (props) => (
    <code className="rounded bg-raised px-1.5 py-0.5 font-mono text-[0.82em] text-accent" {...props} />
  ),
  pre: (props) => (
    <pre
      className="mb-6 overflow-x-auto rounded-lg border border-line bg-raised p-4 font-mono text-[0.8rem] leading-relaxed text-muted [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit"
      {...props}
    />
  ),
};
