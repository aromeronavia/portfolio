import { Metric } from "@/components/Metric";
import { parseDuration } from "@/lib/duration";

type Props = {
  /** What was measured, e.g. "P95 initial load". */
  label: string;
  /** Durations as the reader should see them: "8s", "500ms", "18min", "9d". */
  before: string;
  after: string;
};

function formatFactor(factor: number): string {
  return factor >= 10 ? String(Math.round(factor)) : String(Number(factor.toFixed(1)));
}

function Bar({ name, value, width, highlight }: { name: string; value: string; width: number; highlight: boolean }) {
  return (
    <div className="grid grid-cols-[3.25rem_1fr_4.25rem] items-center gap-3">
      <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-faint">{name}</span>
      <span className="h-1.5 rounded-full bg-line">
        <span
          className={`block h-full rounded-full ${highlight ? "bg-accent" : "bg-faint/45"}`}
          style={{ width: `${width}%` }}
        />
      </span>
      <span className={`text-right font-mono text-[0.75rem] ${highlight ? "text-accent" : "text-muted"}`}>
        {value}
      </span>
    </div>
  );
}

/**
 * The site has no screenshots, so improvements are drawn instead: two bars at
 * true scale, built from the same strings the prose uses. Server-rendered, no
 * client JavaScript. The bars are decorative; the numbers are in the text.
 */
export function BeforeAfter({ label, before, after }: Props) {
  const beforeMs = parseDuration(before);
  const afterMs = parseDuration(after);

  if (afterMs >= beforeMs) {
    throw new Error(`<BeforeAfter label="${label}">: "${after}" is not an improvement on "${before}".`);
  }

  const factor = formatFactor(beforeMs / afterMs);
  // A 500ms bar against 8s is 6% wide. Never let it shrink to an invisible sliver.
  const afterWidth = Math.max((afterMs / beforeMs) * 100, 1.5);

  return (
    <figure className="my-9 max-w-[52ch]">
      <figcaption className="flex items-baseline justify-between gap-4">
        <span className="label uppercase">{label}</span>
        <Metric>{factor}× faster</Metric>
      </figcaption>
      <div aria-hidden className="mt-4 space-y-2.5">
        <Bar name="Before" value={before} width={100} highlight={false} />
        <Bar name="After" value={after} width={afterWidth} highlight />
      </div>
      <p className="sr-only">{`${before} before, ${after} after.`}</p>
    </figure>
  );
}
