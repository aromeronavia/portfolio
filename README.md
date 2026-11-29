# aromeronavia.com

Personal site. Next.js, statically generated, no images — the typography carries it.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # static output; drafts are left out
npx playwright test  # routes, a11y, drafts, weight budget, mobile
```

## Where things live

| I want to change… | Edit |
| --- | --- |
| Headline, email, socials, availability line, weight budget | `site.config.ts` |
| A job on the landing page (or an older one under "Earlier") | `data/work.tsx` |
| A side project | `data/projects.tsx` |
| An open source PR | `data/open-source.ts` |
| A quote from a colleague | `data/testimonials.ts` |
| A case study | `content/work/*.mdx` |
| A blog post | `content/notes/*.mdx` |

Frontmatter is validated with Zod at build time. A typo fails `next build` rather than shipping a
page with an undefined heading.

## Two rules worth keeping

**The accent color is not decoration.** `--accent` marks the four things a reader must find
without reading: the hero's italic clause, every number (`<Metric>` and the bars in
`<BeforeAfter>`), the active section, and the one call to action. If it starts appearing on links and hover states, the numbers stop standing
out and the page loses the thing that replaces screenshots.

**The site is the work sample.** It claims P95 load went from 8s to 500ms. If this page is slow,
that claim reads as decoration too. Client JavaScript is one `IntersectionObserver`; keep it that
way. `pageWeightBudgetKb` in `site.config.ts` is enforced by a Playwright test and printed in the
footer, so the claim and the check can't drift apart. Most of the weight is fonts and the framework;
load only the font weights you use.

## Drafts

Anything unfinished goes in a `<Draft>` block. It renders as a dashed box in `npm run dev` and
disappears from `npm run build`:

```mdx
<Draft>

What did the P95 waterfall actually show?

</Draft>
```

A whole case study or note can be held back with `draft: true` in its frontmatter: it shows in dev
(notes get a "Draft" label), and in production it has no route, no sitemap entry, and no link from
the landing page.

The word `TODO` anywhere in `content/` fails the build. A TODO once shipped as a pull quote.

## Drawing numbers

There are no screenshots, so improvements are drawn as two bars at true scale:

```mdx
<BeforeAfter label="P95 initial load" before="8s" after="500ms" />
```

Durations take `ms`, `s`, `min`, `h` or `d`. Props must be plain strings: MDX expressions in
braces are blocked by next-mdx-remote.

## Adding a case study

Drop an MDX file in `content/work/`, then set `caseStudy: '<slug>'` on the matching entry in
`data/work.tsx` or `data/projects.tsx`. The row or card becomes a link. Without the slug it stays
plain text or links to the company. Each case study also gets its own social card, generated from
its title and first two metrics.

Frontmatter:

```yaml
title: Eight seconds to five hundred milliseconds
company: Prefix
role: Senior Product Engineer
period: 2025 —
summary: One or two sentences. This is the page description and the OG description.
href: https://useprefix.com   # optional; shown in the sidebar for products that are still live
draft: false                  # optional; true keeps it out of production
stack: [TypeScript, Next.js, PostgreSQL]
metrics:                      # max 3 — more and none of them read as important
  - value: "8s → 500ms"
    label: P95 initial load
```

## Kind words

`data/testimonials.ts` ships empty. Add a quote (verbatim, with permission) and a "Kind words"
section and nav entry appear. Remove them all and both disappear.

## Availability

`site.config.ts` ships neutral (`Currently at Prefix`) because Alberto is employed and his
colleagues can read this page. Flip `availability` and `availabilityIsOpen` when that changes; a
green dot appears and nothing else moves.

## Analytics

Set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` to enable Plausible (~1KB). Unset, no script loads at all.

## Publishing

Deploy to Vercel. Set the real domain in `site.config.ts` — `url` feeds the sitemap, robots.txt,
and OG tags.
