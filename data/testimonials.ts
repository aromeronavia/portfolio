export type Testimonial = {
  /** Their words, verbatim, with their permission. Two or three sentences at most. */
  quote: string;
  name: string;
  /** Their title when you worked together, e.g. "CTO". */
  role: string;
  /** Where you worked together, e.g. "Keep". */
  company: string;
  /** Optional link to their LinkedIn or site. */
  href?: string;
};

/**
 * Empty on purpose: the section and its nav entry appear only once this has
 * entries. Ask two or three former managers or teammates for a sentence each.
 */
export const testimonials: Testimonial[] = [];
