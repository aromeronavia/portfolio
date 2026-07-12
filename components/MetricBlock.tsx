export function MetricBlock({ metrics }: { metrics: { value: string; label: string }[] }) {
  return (
    <dl className="mt-9 grid grid-cols-1 gap-7 border-y border-line py-7 sm:grid-cols-3">
      {metrics.map((m) => (
        <div key={m.label}>
          <dt className="sr-only">{m.label}</dt>
          <dd>
            <span className="font-display text-2xl font-light tracking-tight text-ink md:text-[1.75rem]">
              {m.value}
            </span>
            <span aria-hidden className="mt-2.5 block label uppercase">
              {m.label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
