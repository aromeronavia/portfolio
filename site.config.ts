export const site = {
  name: "Alberto Romero",
  role: "Senior Product Engineer",
  location: "Guadalajara, Mexico",
  timezone: "UTC−6",
  email: "aromeronavia@gmail.com",
  url: "https://www.aromeronavia.com/",

  /** The landing page h1 and the social card both read this, so they cannot drift apart. */
  headline: {
    lead: "Ten years at startups. Now shipping with agents,",
    accent: "still owning the P95.",
  },

  availability: "Currently at Prefix",
  availabilityIsOpen: true,

  cv: "/resume.pdf",

  /**
   * Compressed bytes the landing page may transfer, enforced by tests/site.spec.ts
   * and printed in the footer. The site claims a P95 win; it should be fast itself.
   */
  pageWeightBudgetKb: 275,

  socials: [
    { label: "gh", name: "GitHub", href: "https://github.com/aromeronavia" },
    { label: "in", name: "LinkedIn", href: "https://linkedin.com/in/albertoromnav" },
    { label: "@", name: "Email", href: "mailto:aromeronavia@gmail.com" },
  ],
} as const;
