import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { site } from "@/site.config";
import { getNote, getNotes } from "@/lib/content";
import { mdxComponents } from "@/components/mdx";
import { Footer } from "@/components/Footer";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getNotes().map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return {};
  return { title: note.title, description: note.summary };
}

export default async function NotePage({ params }: Params) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  return (
    <div className="mx-auto max-w-5xl px-6 pt-10 md:px-10 md:pt-14">
      <div className="md:grid md:grid-cols-[212px_1fr] md:items-start md:gap-16">
        <aside className="mb-9 border-b border-line pb-6 md:sticky md:top-14 md:mb-0 md:self-start md:border-0 md:pb-0">
          <Link
            href="/notes"
            className="inline-flex items-center gap-2 text-[0.8rem] text-muted transition-colors hover:text-ink"
          >
            <span aria-hidden className="font-mono">
              ←
            </span>
            Writing
          </Link>
          <p className="mt-6 hidden font-mono text-[0.72rem] text-faint md:block">{note.date}</p>
          <p className="mt-1.5 hidden text-[0.8rem] text-muted md:block">{site.name}</p>
        </aside>

        <main id="main">
          <h1 className="max-w-[24ch] font-display text-[1.75rem] font-light leading-[1.2] tracking-tight text-ink md:text-[2.25rem]">
            {note.title}
          </h1>
          <time dateTime={note.date} className="mt-4 block font-mono text-[0.72rem] text-faint md:hidden">
            {note.date}
          </time>

          <article className="mt-10 max-w-[68ch]">
            <MDXRemote source={note.body} components={mdxComponents} />
          </article>

          <Footer />
        </main>
      </div>
    </div>
  );
}
