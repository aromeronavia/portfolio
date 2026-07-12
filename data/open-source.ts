export type Contribution = {
  repo: string;
  year: string;
  href: string;
  description: string;
};

export const openSource: Contribution[] = [
  {
    repo: "sunng87/handlebars-rust",
    year: "2023",
    href: "https://github.com/sunng87/handlebars-rust/pull/588",
    description:
      "Building raw SQL from templates at Neurelo, hydration produced syntactically invalid queries. Sent the fix upstream. Merged.",
  },
  {
    repo: "helix-editor/helix",
    year: "2023",
    href: "https://github.com/helix-editor/helix/pull/7569",
    description: "Picked up a good-first-issue while trying out the editor. Stayed for the modal editing.",
  },
  {
    repo: "elixirschool/elixirschool",
    year: "2016",
    href: "https://github.com/elixirschool/elixirschool/pull/224",
    description: "Wrote the lesson on strings, back when I was trying to learn every language there was.",
  },
];
