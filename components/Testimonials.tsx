import type { Testimonial } from "@/data/testimonials";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <ul className="mt-5 space-y-8">
      {testimonials.map((t) => (
        <li key={t.name}>
          <figure>
            <blockquote className="max-w-[56ch] font-display text-[1.06rem] font-light italic leading-relaxed text-ink">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-3 text-[0.8rem] text-muted">
              {t.href ? (
                <a
                  href={t.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:decoration-muted"
                >
                  {t.name}
                </a>
              ) : (
                <span className="text-ink">{t.name}</span>
              )}
              <span className="font-mono text-[0.72rem] text-faint">
                {" · "}
                {t.role}, {t.company}
              </span>
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
