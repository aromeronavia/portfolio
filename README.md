# albertoromero.dev

Personal site. Next.js, statically generated, no images — the typography carries it.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static output, 11 routes
npx playwright test  # routes, a11y, mobile behaviour
```

## Where things live

| I want to change… | Edit |
| --- | --- |
| Email, socials, availability line | `site.config.ts` |
| A job on the landing page | `data/work.tsx` |
| A side project | `data/projects.tsx` |
| An open source PR | `data/open-source.ts` |
| A case study | `content/work/*.mdx` |
| A blog post | `content/notes/*.mdx` |

Frontmatter is validated with Zod at build time. A typo fails `next build` rather than shipping a
page with an undefined heading.

## Two rules worth keeping

**The accent color is not decoration.** `--accent` marks the four things a reader must find
without reading: the hero's italic clause, every number (`<Metric>`), the active section, and the
one call to action. If it starts appearing on links and hover states, the numbers stop standing
out and the page loses the thing that replaces screenshots.

**The site is the work sample.** It claims P95 load went from 8s to 500ms. If this page is slow,
that claim reads as decoration too. Client JavaScript is one `IntersectionObserver`; keep it that
way.

## Adding a case study

Drop an MDX file in `content/work/`, then set `caseStudy: '<slug>'` on the matching entry in
`data/work.tsx`. The row becomes a link. Without the slug it stays plain text or links to the
company. Nothing else changes.

Frontmatter:

```yaml
title: Eight seconds to five hundred milliseconds
company: Prefix
role: Senior Product Engineer
period: 2025 —
summary: One or two sentences. This is the page description and the OG description.
stack: [TypeScript, Next.js, PostgreSQL]
metrics:                      # max 3 — more and none of them read as important
  - value: "8s → 500ms"
    label: P95 initial load
```

## Availability

`site.config.ts` ships neutral (`Currently at Prefix`) because Alberto is employed and his
colleagues can read this page. Flip `availability` and `availabilityIsOpen` when that changes; a
green dot appears and nothing else moves.

## Analytics

Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` to enable Plausible (~1KB). Unset, no script loads at all.

## Publishing

Deploy to Vercel. Set the real domain in `site.config.ts` — `url` feeds the sitemap, robots.txt,
and OG tags.
