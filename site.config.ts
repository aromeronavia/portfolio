export const site = {
  name: "Alberto Romero",
  role: "Senior Product Engineer",
  location: "Mexico City",
  timezone: "UTC−6",
  email: "aromeronavia@gmail.com",
  url: "https://albertoromero.dev",

  /**
   * Alberto is employed and his colleagues can read this page. Neutral by default.
   * Swap to the commented line the day he starts looking — nothing else changes.
   */
  availability: "Currently at Prefix",
  // availability: "Open to senior & staff roles",
  availabilityIsOpen: false,

  cv: "/alberto-romero-cv.pdf",

  socials: [
    { label: "gh", name: "GitHub", href: "https://github.com/aromeronavia" },
    { label: "in", name: "LinkedIn", href: "https://linkedin.com/in/albertoromnav" },
    { label: "@", name: "Email", href: "mailto:aromeronavia@gmail.com" },
  ],
} as const;
