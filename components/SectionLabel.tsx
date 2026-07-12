export function SectionLabel({ children }: { children: string }) {
  return (
    <div className="mt-14 mb-1 flex items-center gap-3.5 md:mt-16">
      <h2 className="label uppercase">{children}</h2>
      <span aria-hidden className="h-px flex-1 bg-line" />
    </div>
  );
}
