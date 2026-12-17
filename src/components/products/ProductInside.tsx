"use client";

import { useState } from "react";
import { CabinetDiagram, TOPICS } from "@/components/home/Engineering";

const PICK = ["lfp", "cooling", "bms", "protection", "fire", "comms"] as const;

/** Interactive hotspots over a CONCEPTUAL subsystem diagram (not this product's internal layout). */
export default function ProductInside() {
  const [a, setA] = useState<(typeof PICK)[number]>("lfp");
  const t = TOPICS.find((x) => x.id === a)!;
  const coords: Record<(typeof PICK)[number], [number, number]> = { lfp: [40, 50], cooling: [77, 55], bms: [31, 14], protection: [68, 14], fire: [50, 5], comms: [77, 93] };
  return (
    <section className="bg-navy-950 py-24 text-ice lg:py-32">
      <div className="container-site grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow-dark">Subsystems</p>
          <h2 className="mt-5 text-display-sm">How an integrated storage system works.</h2>
          <p className="mt-4 max-w-[44ch] text-[14px] text-ice/50">Select a hotspot. This diagram explains subsystem functions conceptually and does not depict the internal layout of this specific product.</p>
          <div className="mt-10 min-h-[140px] border-t border-white/10 pt-6" aria-live="polite">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-volt">{t.title}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ice/75">{t.body}</p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="relative mx-auto aspect-square max-w-[560px]">
            <CabinetDiagram active={a} />
            {PICK.map((id, i) => (
              <button
                key={id}
                type="button"
                onClick={() => setA(id)}
                aria-pressed={a === id}
                aria-label={TOPICS.find((x) => x.id === id)!.title}
                className={`absolute grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border font-mono text-[11px] transition-all duration-300 ${a === id ? "scale-110 border-volt bg-volt text-navy" : "border-white/50 bg-navy/80 text-ice hover:border-volt"}`}
                style={{ left: `${coords[id][0]}%`, top: `${coords[id][1]}%` }}
              >
                {i + 1}
                {a !== id && <span className="absolute inset-0 animate-ping rounded-full border border-volt/40" style={{ animationDuration: "2.4s" }} />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
