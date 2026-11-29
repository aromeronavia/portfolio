/**
 * Drafts render in `next dev` and vanish from `next build`. Unfinished writing
 * belongs on your screen, not on the internet.
 */
export const showDrafts = process.env.NODE_ENV !== "production";
