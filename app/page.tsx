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
              Ten years making software <em className="italic text-accent">that holds up.</em>
            </h1>

            <p className="mt-5 max-w-[52ch] text-[0.938rem] leading-[1.72] text-muted">
              I work on the parts that get slow, get tangled, or move money. Payments, migrations,
              CI pipelines, and the P95 nobody wants to own. Currently building at{" "}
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
                  in startups — twice as one of the first engineers, once as the manager, and now
                  back where I am most useful, writing the code.
                </p>
                <p>
                  Two of the companies on this page no longer exist. I would rather work on
                  something that might fail than something that cannot matter.
                </p>
                <p>
                  Away from the keyboard I play padel, badly and constantly, which is why I built a
                  league app for it. I am also a musician, which is why the guitar and piano tools
                  above exist. Every hobby I have eventually becomes a repository.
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
