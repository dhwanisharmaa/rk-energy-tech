"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="grid min-h-[70svh] place-items-center bg-ice px-6 pt-[var(--nav-h)]">
      <div className="text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-5 text-display-md">We couldn&apos;t load this section.</h1>
        <button onClick={reset} className="btn btn-dark mt-8">Try again</button>
      </div>
    </section>
  );
}
