const UNIT_MS = {
  ms: 1,
  s: 1_000,
  min: 60_000,
  h: 3_600_000,
  d: 86_400_000,
} as const;

type Unit = keyof typeof UNIT_MS;

const PATTERN = new RegExp(`^(\\d+(?:\\.\\d+)?)\\s*(${Object.keys(UNIT_MS).join("|")})$`);

/**
 * Reads the durations the case studies are written in ("8s", "500ms", "18min",
 * "9d") so a chart can be drawn from the same string the reader sees. Throws at
 * build time rather than drawing a bar of the wrong length.
 */
export function parseDuration(text: string): number {
  const match = PATTERN.exec(text.trim());
  if (!match) {
    throw new Error(
      `Cannot read "${text}" as a duration. Write a number followed by one of: ${Object.keys(UNIT_MS).join(", ")}.`,
    );
  }
  return Number(match[1]) * UNIT_MS[match[2] as Unit];
}
