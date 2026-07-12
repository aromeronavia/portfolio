import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const CONTENT_DIR = path.join(process.cwd(), "content");

const caseStudyFrontmatter = z.object({
  title: z.string(),
  company: z.string(),
  role: z.string(),
  period: z.string(),
  summary: z.string(),
  stack: z.array(z.string()),
  metrics: z
    .array(z.object({ value: z.string(), label: z.string() }))
    .max(3, "More than three metrics and none of them read as important."),
});

const noteFrontmatter = z.object({
  title: z.string(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD."),
  summary: z.string(),
});

export type CaseStudy = z.infer<typeof caseStudyFrontmatter> & { slug: string; body: string };
export type Note = z.infer<typeof noteFrontmatter> & { slug: string; body: string };

function readDir(dir: string): string[] {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full).filter((f) => f.endsWith(".mdx"));
}

/**
 * Frontmatter is validated at build time, so a typo fails `next build` rather
 * than rendering a page with an undefined heading.
 */
function parse<T>(dir: string, file: string, schema: z.ZodType<T>): T & { slug: string; body: string } {
  const slug = file.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(CONTENT_DIR, dir, file), "utf8");
  const { data, content } = matter(raw);

  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid frontmatter in content/${dir}/${file}:\n${result.error.message}`);
  }

  return { ...result.data, slug, body: content };
}

export function getCaseStudies(): CaseStudy[] {
  return readDir("work").map((f) => parse("work", f, caseStudyFrontmatter));
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return getCaseStudies().find((s) => s.slug === slug);
}

export function getNotes(): Note[] {
  return readDir("notes")
    .map((f) => parse("notes", f, noteFrontmatter))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getNote(slug: string): Note | undefined {
  return getNotes().find((n) => n.slug === slug);
}
