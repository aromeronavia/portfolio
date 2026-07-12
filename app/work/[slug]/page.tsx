import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { CaseStudySidebar } from "@/components/CaseStudySidebar";
import { MetricBlock } from "@/components/MetricBlock";
import { Footer } from "@/components/Footer";
import { mdxComponents } from "@/components/mdx";
import { getCaseStudies, getCaseStudy } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  return {
    title: study.title,
    description: study.summary,
    openGraph: { title: study.title, description: study.summary },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return (
    <div className="mx-auto max-w-5xl px-6 pt-10 md:px-10 md:pt-14">
      <div className="md:grid md:grid-cols-[212px_1fr] md:items-start md:gap-16">
        <CaseStudySidebar study={study} />

        <main id="main">
          <p className="label uppercase">{study.company}</p>

          <h1 className="mt-4 max-w-[20ch] font-display text-[1.75rem] font-light leading-[1.2] tracking-tight text-ink md:text-[2.25rem]">
            {study.title}
          </h1>

          <p className="mt-5 max-w-[56ch] text-[0.938rem] leading-[1.72] text-muted">
            {study.summary}
          </p>

          <MetricBlock metrics={study.metrics} />

          <article className="mt-12 max-w-[68ch]">
            <MDXRemote source={study.body} components={mdxComponents} />
          </article>

          <Footer />
        </main>
      </div>
    </div>
  );
}
