import Link from "next/link";
import { Sidebar } from "@/components/Sidebar";
import { MobileBar } from "@/components/MobileBar";
import { SectionLabel } from "@/components/SectionLabel";
import { WorkList } from "@/components/WorkList";
import { ProjectGrid } from "@/components/ProjectGrid";
import { OpenSourceList } from "@/components/OpenSourceList";
import { Testimonials } from "@/components/Testimonials";
import { Footer } from "@/components/Footer";
import { work, earlierWork } from "@/data/work";
import { projects } from "@/data/projects";
import { openSource } from "@/data/open-source";
import { testimonials } from "@/data/testimonials";
import { sections } from "@/data/sections";
import { getCaseStudies, getNote, getNotes } from "@/lib/content";
import { site } from "@/site.config";

const AI_NOTE_SLUG = "how-i-build-with-ai";

const inlineLink =
  "text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:decoration-muted";

/** A row may only link to a case study that is actually published (drafts vanish in production). */
function linkPublished<T extends { caseStudy?: string }>(items: T[], published: Set<string>): T[] {
  return items.map((item) =>
    item.caseStudy && !published.has(item.caseStudy) ? { ...item, caseStudy: undefined } : item,
  );
}

export default function Home() {
  const hasNotes = getNotes().length > 0;
  const aiNote = getNote(AI_NOTE_SLUG);
  const published = new Set(getCaseStudies().map((s) => s.slug));

  return (
    <>
      <MobileBar sections={sections} />

      <div id="top" className="mx-auto max-w-5xl px-6 pt-10 md:px-10 md:pt-14">
        <div className="md:grid md:grid-cols-[212px_1fr] md:items-start md:gap-16">
          <Sidebar hasNotes={hasNotes} />

          <main id="main">
            <h1 className="max-w-[22ch] font-display text-[2rem] font-light leading-[1.14] tracking-tight text-ink md:text-[2.75rem]">
              {site.headline.lead} <em className="italic text-accent">{site.headline.accent}</em>
            </h1>

            <p className="mt-5 max-w-[52ch] text-[0.938rem] leading-[1.72] text-muted">
              I&apos;m a software engineer who sweats the details, even when an agent writes half the
              code. I&apos;ve built payments infrastructure, SaaS products and AI-powered full-stack
              products, and owned the P95 nobody else wanted. Currently building at{" "}
              <a href="https://useprefix.com" target="_blank" rel="noreferrer" className={inlineLink}>
                Prefix
              </a>
              .
            </p>

            {aiNote && (
              <Link
                href={`/notes/${aiNote.slug}`}
                className="mt-4 inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-faint transition-colors hover:text-ink"
              >
                How I build with AI
                <span aria-hidden>→</span>
              </Link>
            )}

            <section id="work" className="scroll-mt-24">
              <SectionLabel>Selected work</SectionLabel>
              <WorkList work={linkPublished(work, published)} />

              <p className="label mt-10 uppercase">Earlier</p>
              <WorkList work={earlierWork} />
            </section>

            <section id="projects" className="scroll-mt-24">
              <SectionLabel>Projects</SectionLabel>
              <ProjectGrid projects={linkPublished(projects, published)} />
            </section>

            <section id="open-source" className="scroll-mt-24">
              <SectionLabel>Open source</SectionLabel>
              <OpenSourceList contributions={openSource} />
            </section>

            {testimonials.length > 0 && (
              <section id="kind-words" className="scroll-mt-24">
                <SectionLabel>Kind words</SectionLabel>
                <Testimonials testimonials={testimonials} />
              </section>
            )}

            <section id="about" className="scroll-mt-24">
              <SectionLabel>About</SectionLabel>
              <div className="mt-5 max-w-[62ch] space-y-4 text-[0.888rem] leading-[1.72] text-muted">
                <p>
                  I studied Computer Science at ITESO in Guadalajara and have spent the decade since
                  in startups. I&apos;ve been both an engineer and a manager. It depends on the
                  company, but I usually end up leading after joining as an engineer.
                </p>
                <p>
                  Half the companies on this page no longer exist: Keep, Neurelo, Pesto and GoExpedi.
                  I would rather work on something that might fail than something that cannot matter.
                </p>
                <p>
                  Away from the keyboard I play padel, which is why I built a{" "}
                  <a href="https://padeldeuce.com" target="_blank" rel="noreferrer" className={inlineLink}>
                    padel app
                  </a>{" "}
                  that now has three paying customers. I also{" "}
                  <a
                    href="https://soundcloud.com/watashiwabeto"
                    target="_blank"
                    rel="noreferrer"
                    className={inlineLink}
                  >
                    compose music
                  </a>
                  .
                </p>
              </div>
            </section>

            <Footer />
          </main>
        </div>
      </div>
    </>
  );
}
