import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { showDrafts } from "@/lib/drafts";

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
  /** External link shown in the sidebar, for products that are still live. */
  href: z.string().url().optional(),
  draft: z.boolean().default(false),
});

const noteFrontmatter = z.object({
  title: z.string(),
  // YAML reads an unquoted 2026-11-28 as a Date; accept both spellings.
  date: z.preprocess(
    (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v),
    z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD."),
  ),
  summary: z.string(),
  draft: z.boolean().default(false),
});

export type CaseStudy = z.infer<typeof caseStudyFrontmatter> & { slug: string; body: string };
export type Note = z.infer<typeof noteFrontmatter> & { slug: string; body: string };

/**
 * A "TODO" in content once shipped to production as a pull quote. Notes to
 * yourself go inside <Draft>…</Draft>, which renders only in development.
 */
const FORBIDDEN_MARKER = /\bTODO\b/;

function readDir(dir: string): string[] {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full).filter((f) => f.endsWith(".mdx"));
}

/**
 * Frontmatter is validated at build time, so a typo fails `next build` rather
 * than rendering a page with an undefined heading.
 */
function parse<T>(
  dir: string,
  file: string,
  schema: z.ZodType<T, z.ZodTypeDef, unknown>,
): T & { slug: string; body: string } {
  const slug = file.replace(/\.mdx$/, "");
  const raw = fs.readFileSync(path.join(CONTENT_DIR, dir, file), "utf8");
  const { data, content } = matter(raw);

  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Invalid frontmatter in content/${dir}/${file}:\n${result.error.message}`);
  }

  if (FORBIDDEN_MARKER.test(content)) {
    throw new Error(
      `content/${dir}/${file} contains "TODO". Wrap notes to yourself in <Draft>…</Draft> instead.`,
    );
  }

  return { ...result.data, slug, body: content };
}

export function getCaseStudies(): CaseStudy[] {
  return readDir("work")
    .map((f) => parse("work", f, caseStudyFrontmatter))
    .filter((s) => showDrafts || !s.draft);
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return getCaseStudies().find((s) => s.slug === slug);
}

export function getNotes(): Note[] {
  return readDir("notes")
    .map((f) => parse("notes", f, noteFrontmatter))
    .filter((n) => showDrafts || !n.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getNote(slug: string): Note | undefined {
  return getNotes().find((n) => n.slug === slug);
}
