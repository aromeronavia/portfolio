import { Sidebar } from "@/components/Sidebar";
import { MobileBar } from "@/components/MobileBar";
import { SectionLabel } from "@/components/SectionLabel";
import { WorkList } from "@/components/WorkList";
import { ProjectGrid } from "@/components/ProjectGrid";
import { OpenSourceList } from "@/components/OpenSourceList";
import { Footer } from "@/components/Footer";
import { work } from "@/data/work";
import { projects } from "@/data/projects";
import { openSource } from "@/data/open-source";
import { sections } from "@/data/sections";
import { getNotes } from "@/lib/content";

export default function Home() {
  const hasNotes = getNotes().length > 0;

  return (
    <>
      <MobileBar sections={sections} />

      <div id="top" className="mx-auto max-w-5xl px-6 pt-10 md:px-10 md:pt-14">
        <div className="md:grid md:grid-cols-[212px_1fr] md:items-start md:gap-16">
          <Sidebar hasNotes={hasNotes} />

          <main id="main">
            <h1 className="max-w-[16ch] font-display text-[2rem] font-light leading-[1.14] tracking-tight text-ink md:text-[2.75rem]">
              Ten years working at <em className="italic text-accent">Startups.</em>
            </h1>

            <p className="mt-5 max-w-[52ch] text-[0.938rem] leading-[1.72] text-muted">
              Software engineer that puts attention to detail in AI times. I've built Payments Infrastructure, SaaS Products, AI Fullstack Companies and owned the P95 nobody wants to. Currently building at{" "}
              <a
                href="https://useprefix.com"
                target="_blank"
                rel="noreferrer"
                className="text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:decoration-muted"
              >
                Prefix
              </a>
              .
            </p>

            <section id="work" className="scroll-mt-24">
              <SectionLabel>Selected work</SectionLabel>
              <WorkList work={work} />
            </section>

            <section id="projects" className="scroll-mt-24">
              <SectionLabel>Projects</SectionLabel>
              <ProjectGrid projects={projects} />
            </section>

            <section id="open-source" className="scroll-mt-24">
              <SectionLabel>Open source</SectionLabel>
              <OpenSourceList contributions={openSource} />
            </section>

            <section id="about" className="scroll-mt-24">
              <SectionLabel>About</SectionLabel>
              <div className="mt-5 max-w-[62ch] space-y-4 text-[0.888rem] leading-[1.72] text-muted">
                <p>
                  I studied Computer Science at ITESO in Guadalajara and have spent the decade since
                  in startups. I've been both a Software Engineer and a Manager, it depends on the company but
                  I usually take leadership roles once I join as an Engineer.
                </p>
                <p>
                  Most of the companies on this page no longer exist (Keep, Neurelo, Pesto, GoExpedi).
                  I would rather work on something that might fail than something that cannot matter.
                </p>
                <p>
                  Away from the keyboard I play padel, I created a <a
                    href="https://padeldeuce.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:decoration-muted"
                  >padel app</a> with 3 paying customers, and <a
                    href="https://soundcloud.com/watashiwabeto"
                    target="_blank"
                    rel="noreferrer"
                    className="text-ink underline decoration-line decoration-1 underline-offset-4 transition-colors hover:decoration-muted">
                    compose music.
                  </a>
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
