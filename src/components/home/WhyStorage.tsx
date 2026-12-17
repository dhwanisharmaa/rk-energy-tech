import LoadCurve from "./LoadCurve";

const BENEFITS = [
  { t: "Peak shaving", d: "Discharge during demand peaks to reduce maximum grid import." },
  { t: "Renewable integration", d: "Store surplus solar or wind and use it when generation falls." },
  { t: "Load management", d: "Shift consumption across the day to match tariffs and capacity." },
  { t: "Energy resilience", d: "Reduce exposure to grid disturbances and supply constraints." },
  { t: "Backup power", d: "Supply designated critical loads in appropriately configured systems." },
  { t: "Better utilisation", d: "Make more of every kilowatt-hour that is generated or purchased." },
];

export default function WhyStorage() {
  return (
    <section className="bg-ice py-28 lg:py-40" aria-labelledby="why-title">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12">
          <p data-reveal className="eyebrow lg:col-span-3">07 — Why energy storage</p>
          <h2 id="why-title" data-reveal className="max-w-[16ch] text-display-lg lg:col-span-9">Move energy from when it&apos;s made to when it&apos;s needed.</h2>
        </div>
        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <ol className="grid gap-x-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {BENEFITS.map((b, i) => (
              <li key={b.t} data-reveal data-delay={String(i * 0.04)} className="flex gap-5 border-t border-graphite/10 py-5">
                <span className="font-mono text-[11px] text-volt-600">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-display text-[19px] tracking-[-0.01em]">{b.t}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-graphite-500">{b.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div data-reveal className="bg-white p-6 sm:p-10 lg:col-span-7">
            <p className="eyebrow">Interactive · Illustrative load curve</p>
            <p className="mt-2 max-w-[48ch] text-[14px] text-graphite-500">Drag the slider to see how discharging at peak and recharging overnight can reshape a site&apos;s demand from the grid.</p>
            <div className="mt-8"><LoadCurve /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
