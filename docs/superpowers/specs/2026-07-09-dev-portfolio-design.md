# Developer Portfolio — Design

**Date:** 2026-07-09
**Owner:** Alberto Romero

## Goal

A personal site that helps Alberto land a senior or staff engineering role. It must survive a
thirty-second skim by a recruiter and reward a ten-minute read by an engineering manager.

## Constraints

- **No images.** No screenshots, diagrams, or photography. Typography carries the page.
- The site is itself a work sample. It claims Alberto took P95 load from 8s to 500ms; if the page
  is slow, the claim is worthless. Performance is an acceptance criterion, not a nice-to-have.
- Every factual claim must match the CV. No inflation.

## Visual direction

Warm dark. Espresso background rather than black, bone text rather than white — the palette of a
book jacket, not a code editor. A fixed left column (name, role, section nav, contact) holds while
work, projects, and open source scroll past.

Seven tokens. Nothing else gets a color.

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#14120f` | Page |
| `--ink` | `#f2ede3` | Primary text |
| `--muted` | `#a29a8c` | Body prose |
| `--faint` | `#857c6c` | Meta labels, years |
| `--line` | `#23201a` | Structural rules |
| `--line-soft` | `#1d1a15` | Row separators |
| `--accent` | `#c9a882` | See below |

Type: Fraunces (display), Inter (body), JetBrains Mono (metadata and numbers).

### The one rule

The accent marks the four things a reader must find **without reading**: the thesis (the hero's
italic clause), the numbers (`<Metric>`), where they are (active section), and how to reach
Alberto (the single call to action). Nothing else. Never decoration, never emphasis, never links.

Mono and tan together always mean a measured quantity. That equivalence is what makes a page with
no images scannable, and it is the first thing that will erode.

## Mobile

The sticky column cannot survive at 340px, so it splits. Its *content* (name, role, contact)
becomes a header block read once. Its *function* (persistent identity) becomes a slim sticky bar
showing the active section. No hamburger: four anchors on a page you are already scrolling is
theater.

Work rows drop their second column — the year pairs with the job title in a mono meta line above
the company name. The footer gains a real CTA with email and timezone, because the desktop
sidebar's contact line has scrolled away.

## Architecture

Next.js App Router, statically generated. Tailwind v4 with CSS custom properties. MDX read off the
filesystem via `gray-matter` + `next-mdx-remote/rsc`, with Zod validating frontmatter at build time
so a typo fails the build rather than the page. Fonts self-hosted through `next/font/google`.

Client JavaScript is limited to one `IntersectionObserver` for section tracking.

Analytics: Plausible (~1KB), not PostHog (~50KB). The perf budget does not survive PostHog.

### Content model

```
content/work/{prefix,keep,neurelo}.mdx   Case studies
content/notes/*.mdx                       Writing (empty at launch)
data/work.ts                              Landing-page role entries
data/projects.ts                          Side projects (link out, no case study)
data/open-source.ts                       Merged PRs
site.config.ts                            Email, socials, availability line
```

Role entries and case studies are deliberately separate. Five roles list on the landing page; three
have case studies. A `caseStudy` slug on a role, present or absent, decides whether the row links.

## Scope

**In:** landing page, three case studies (Prefix, Keep, Neurelo), projects grid linking out, open
source list, CV PDF download, Plausible, notes infrastructure.

**Out:** light mode. The design commits to warm dark; a light theme is a second design to maintain.

The `Writing` nav link renders only when at least one note exists. An empty section is worse than
an absent one.

## Content decisions

- **Availability is neutral at launch.** "Currently at Prefix · Mexico City", no green dot, no
  "open to roles". Alberto is employed and his colleagues can read this page. The line is a single
  value in `site.config.ts`, so it flips the day he starts looking.
- **Keep:** managed *multiple teams*, including managers. Introduced DORA across the 25-engineer
  org — he did not manage 25 people. Time-to-merge fell 9d → 2d *in some teams*; the hedge stays.
- **Neurelo shut down.** The case study says so. Writing honestly about a company that failed is
  more impressive than omitting it.
- Hero: "Ten years making software that holds up." The subtitle carries the specificity.

## Case study shapes

They are different stories and resist a shared template.

- **Prefix** — a performance teardown: profile, hypothesis, fix, measurement.
- **Keep** — domain modeling for money across six currencies; the interesting part is what was
  modeled wrong first.
- **Neurelo** — 0→1, ending in shutdown.

Drafts ship with Alberto's real CV facts and explicit `TODO` markers where only he knows the
detail. Claude does not invent technical specifics.

## Verification

- `tsc --noEmit` and `next build` clean.
- Playwright smoke tests over every route, desktop (Chromium) and mobile (WebKit).
- `@axe-core/playwright` accessibility pass on every route.
- Lighthouse: 100 performance. The budget is the test that matters.

### What verification actually caught

- `--faint` at `#6d6558` reached only 3.25:1 on `--bg` — a WCAG AA failure at the 10.5px mono
  labels and year stamps it is used on. Lightened to `#857c6c` (4.54:1). The design is slightly
  less moody than the approved mockup; it is also legible.
- The mobile bar used `aria-hidden` while containing a focusable link, leaving it reachable by
  keyboard but invisible to screen readers. Replaced with `visibility: hidden`, which removes it
  from both the accessibility tree and the tab order.
- `<Metric>` needed `white-space: nowrap`. "8s → 500ms" is one fact and was breaking across lines.
