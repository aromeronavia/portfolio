import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-dvh max-w-5xl flex-col justify-center px-6 md:px-10"
    >
      <p className="label uppercase">404</p>
      <h1 className="mt-4 max-w-[16ch] font-display text-[2rem] font-light leading-[1.14] tracking-tight text-ink md:text-[2.75rem]">
        This page <em className="italic text-accent">does not exist.</em>
      </h1>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 self-start text-[0.875rem] text-muted transition-colors hover:text-ink"
      >
        <span aria-hidden className="font-mono">
          ←
        </span>
        Back to Alberto Romero
      </Link>
    </main>
  );
}
