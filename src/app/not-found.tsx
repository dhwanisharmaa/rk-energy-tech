import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center bg-navy px-6 pt-[var(--nav-h)] text-ice">
      <div className="text-center">
        <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-volt">404 · Circuit open</p>
        <h1 className="mt-6 text-display-lg">This page isn&apos;t connected.</h1>
        <Link href="/" className="btn btn-primary mt-10">Return home</Link>
      </div>
    </section>
  );
}
