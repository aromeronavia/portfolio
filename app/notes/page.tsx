import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/site.config";
import { getNotes } from "@/lib/content";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = { title: "Writing" };

export default function NotesPage() {
  const notes = getNotes();

  return (
    <div className="mx-auto max-w-5xl px-6 pt-10 md:px-10 md:pt-14">
      <div className="md:grid md:grid-cols-[212px_1fr] md:items-start md:gap-16">
        <aside className="mb-9 border-b border-line pb-6 md:sticky md:top-14 md:mb-0 md:self-start md:border-0 md:pb-0">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[0.8rem] text-muted transition-colors hover:text-ink"
          >
            <span aria-hidden className="font-mono">
              ←
            </span>
            {site.name}
          </Link>
        </aside>

        <main id="main">
          <h1 className="font-display text-[1.75rem] font-light tracking-tight text-ink md:text-[2.25rem]">
            Writing
          </h1>

          {notes.length === 0 ? (
            <p className="mt-5 max-w-[52ch] text-[0.938rem] leading-[1.72] text-muted">
              Nothing here yet.
            </p>
          ) : (
            <ul className="mt-10">
              {notes.map((note) => (
                <li key={note.slug}>
                  <Link
                    href={`/notes/${note.slug}`}
                    className="group block border-b border-line-soft py-5"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="text-[0.97rem] font-medium text-ink">
                        <span className="underline decoration-transparent decoration-1 underline-offset-[6px] transition-colors group-hover:decoration-line">
                          {note.title}
                        </span>
                        {/* Drafts only exist in `next dev`; this marks them so they aren't mistaken for published. */}
                        {note.draft && (
                          <span className="ml-2.5 rounded border border-dashed border-faint/60 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-faint">
                            Draft
                          </span>
                        )}
                      </h2>
                      <time
                        dateTime={note.date}
                        className="shrink-0 font-mono text-[0.675rem] text-faint"
                      >
                        {note.date}
                      </time>
                    </div>
                    <p className="mt-2 max-w-[62ch] text-[0.863rem] leading-[1.65] text-muted">
                      {note.summary}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <Footer />
        </main>
      </div>
    </div>
  );
}
