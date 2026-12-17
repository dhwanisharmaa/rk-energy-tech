export default function PageHero({ eyebrow, title, intro, children, tone = "dark" }: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode; tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <section className={`relative overflow-hidden pb-20 pt-[calc(var(--nav-h)+80px)] lg:pb-28 lg:pt-[calc(var(--nav-h)+120px)] ${dark ? "bg-navy text-ice" : "bg-ice text-graphite"}`}>
      <div className={`pointer-events-none absolute inset-0 ${dark ? "grid-lines" : "grid-lines-light"}`} />
      <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full" viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden>
        <path d="M0 90 C 400 60, 900 110, 1600 40" fill="none" stroke={dark ? "#ffffff" : "#081D30"} strokeOpacity="0.08" />
        <path d="M0 90 C 400 60, 900 110, 1600 40" fill="none" stroke="#76C442" strokeWidth="2" pathLength={200} className="energy-dash" />
      </svg>
      <div className="container-site relative">
        <p data-reveal className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</p>
        <h1 data-reveal className="mt-6 max-w-[16ch] text-display-lg">{title}</h1>
        {intro ? <p data-reveal data-delay="0.1" className={`mt-8 max-w-[58ch] text-[18px] leading-relaxed ${dark ? "text-ice/70" : "text-graphite-600"}`}>{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}
