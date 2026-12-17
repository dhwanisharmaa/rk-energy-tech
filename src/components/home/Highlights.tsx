"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 261.248, decimals: 3, unit: "kWh", label: "Cabinet storage capacity", note: "CHESSB-125/261L-I" },
  { value: 522.496, decimals: 3, unit: "kWh", label: "Larger integrated cabinet capacity", note: "CHESSB-250/522L-I" },
  { value: 5.015, decimals: 3, unit: "MWh", label: "Containerised storage capacity", note: "CHESSB-2500/5000L-I" },
  { value: null, text: "−30°C to +55°C", label: "Specified operating ambient temperature range", note: "Per datasheet" },
];

export default function Highlights() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const reduce = document.documentElement.classList.contains("reduced-motion");
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const dec = Number(el.dataset.decimals ?? 0);
        if (reduce) return;
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 2,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => (el.textContent = obj.v.toFixed(dec)),
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative overflow-hidden bg-navy py-28 text-ice lg:py-36" aria-labelledby="hl-title">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p data-reveal className="eyebrow-dark">08 — Technical highlights</p>
            <h2 id="hl-title" data-reveal className="mt-6 max-w-[18ch] text-display-md">Specified capability, in numbers.</h2>
          </div>
          <p data-reveal className="max-w-[40ch] text-[14px] text-ice/50">Figures are product specifications from the manufacturer datasheets for the listed models.</p>
        </div>
        <div className="mt-16 grid border-t border-white/10 md:grid-cols-2">
          {STATS.map((s, i) => (
            <div key={s.label} className={`border-b border-white/10 py-10 md:py-14 ${i % 2 === 0 ? "md:border-r md:pr-10" : "md:pl-10"}`}>
              <p className="font-display text-[clamp(3rem,7vw,6.5rem)] font-medium leading-none tracking-[-0.045em] tabular-nums">
                {s.value !== null ? (
                  <>
                    <span data-count={s.value} data-decimals={s.decimals}>{s.value.toFixed(s.decimals)}</span>
                    <span className="ml-2 text-[0.38em] tracking-[-0.02em] text-volt">{s.unit}</span>
                  </>
                ) : (
                  <span className="text-[0.62em] tracking-[-0.03em]">{s.text}</span>
                )}
              </p>
              <div className="mt-5 flex items-baseline justify-between gap-6">
                <p className="text-[16px] text-ice/75">{s.label}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ice/35">{s.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
