"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { microgridPanel, solutions } from "@/lib/content";
import SolutionArt from "@/components/ui/SolutionArt";

const PANELS = [...solutions.map((s) => ({ ...s, href: `/solutions/${s.slug}/` })), { ...microgridPanel, slug: "microgrid", href: "/solutions/", benefits: microgridPanel.benefits }];

export default function SolutionPanels() {
  const [i, setI] = useState(0);
  const p = PANELS[i];
  return (
    <section className="relative bg-navy-950 py-28 text-ice lg:py-36" aria-labelledby="sol-title">
      <div className="container-site">
        <div className="grid gap-6 lg:grid-cols-12">
          <p data-reveal className="eyebrow-dark lg:col-span-3">06 — Applications</p>
          <div className="lg:col-span-9">
            <h2 id="sol-title" data-reveal className="max-w-[18ch] text-display-lg">Where energy storage changes the equation.</h2>
            <p data-reveal className="mt-6 max-w-prose text-[16px] text-ice/55">Potential applications for battery energy storage. Illustrations are conceptual and do not depict completed RK projects.</p>
          </div>
        </div>

        {/* Desktop: list + cinematic stage */}
        <div className="mt-16 hidden gap-10 lg:grid lg:grid-cols-12">
          <ul className="lg:col-span-4" role="tablist" aria-label="Applications">
            {PANELS.map((x, k) => (
              <li key={x.slug}>
                <button
                  role="tab"
                  aria-selected={k === i}
                  onMouseEnter={() => setI(k)}
                  onFocus={() => setI(k)}
                  onClick={() => setI(k)}
                  className="group relative flex w-full items-center justify-between border-t border-white/10 py-6 text-left"
                >
                  <span className={`font-display text-[26px] tracking-[-0.02em] transition-opacity duration-500 ${k === i ? "opacity-100" : "opacity-40 group-hover:opacity-75"}`}>{x.short}</span>
                  <span className={`font-mono text-[11px] ${k === i ? "text-volt" : "text-ice/30"}`}>0{k + 1}</span>
                  <span className={`absolute left-0 top-0 h-px bg-volt transition-[width] duration-700 ease-expo ${k === i ? "w-full" : "w-0"}`} />
                </button>
              </li>
            ))}
          </ul>
          <div className="relative lg:col-span-8">
            <div className="relative aspect-[16/10] overflow-hidden bg-navy">
              {PANELS.map((x, k) => (
                <div key={x.slug} className={`absolute inset-0 transition-[opacity,transform] duration-[1200ms] ease-expo ${k === i ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`} aria-hidden={k !== i}>
                  <SolutionArt scene={x.scene} className="h-full w-full" />
                </div>
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
              <div key={p.slug} className="absolute inset-x-0 bottom-0 grid gap-6 p-8 md:grid-cols-2">
                <div>
                  <p className="eyebrow-dark">{p.eyebrow}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-ice/80">
                    <span className="text-ice/45">Challenge — </span>
                    {p.challenge}
                  </p>
                </div>
                <div className="flex flex-col justify-end">
                  <ul className="space-y-1.5 text-[14px] text-ice/80">
                    {p.benefits.slice(0, 3).map((b) => (
                      <li key={b} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 bg-volt" />{b}</li>
                    ))}
                  </ul>
                  <Link href={p.href} className="mt-5 inline-flex items-center gap-2 text-[14px] text-volt hover:underline">
                    Explore {p.short.toLowerCase()} <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile/tablet: stacked panels */}
        <div className="mt-12 space-y-6 lg:hidden">
          {PANELS.map((x) => (
            <Link key={x.slug} href={x.href} className="block overflow-hidden bg-navy">
              <div className="aspect-[16/10]"><SolutionArt scene={x.scene} className="h-full w-full" /></div>
              <div className="p-6">
                <p className="eyebrow-dark">{x.eyebrow}</p>
                <p className="mt-2 font-display text-[24px]">{x.short}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-ice/65">{x.challenge}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
