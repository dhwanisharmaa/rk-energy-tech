"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Download } from "lucide-react";
import { fmtSpec, products, specLabels, SpecKey } from "@/lib/products";
import ProductVisual from "@/components/ui/ProductVisual";

const KEYS: SpecKey[] = ["model", "ratedEnergy", "ratedPower", "dcVoltage", "efficiency", "chemistry", "dimensions", "weight"];

export default function ProductStage({ images, datasheets }: { images: Record<string, string | null>; datasheets: Record<string, boolean> }) {
  const [i, setI] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const p = products[i];

  useEffect(() => {
    if (document.documentElement.classList.contains("reduced-motion") || !stage.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-stage-visual]", { opacity: 0, x: 40, scale: 0.96 }, { opacity: 1, x: 0, scale: 1, duration: 1.1, ease: "expo.out" });
      gsap.fromTo("[data-stage-text]", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", stagger: 0.05 });
      gsap.fromTo("[data-spec]", { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.7, ease: "expo.out", stagger: 0.035, delay: 0.1 });
    }, stage);
    return () => ctx.revert();
  }, [i]);

  return (
    <section className="relative overflow-hidden bg-white py-28 lg:py-36" aria-labelledby="products-title">
      <div className="container-site">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p data-reveal className="eyebrow">04 — Products</p>
            <h2 id="products-title" data-reveal className="mt-6 max-w-[16ch] text-display-lg">Storage at every scale.</h2>
          </div>
          <div role="tablist" aria-label="Select a product" data-reveal className="flex w-full border border-graphite/15 lg:w-auto">
            {products.map((x, k) => (
              <button
                key={x.slug}
                role="tab"
                aria-selected={k === i}
                aria-controls="product-panel"
                onClick={() => setI(k)}
                className={`relative flex-1 px-5 py-4 text-left transition-colors lg:w-44 lg:flex-none ${k === i ? "bg-navy text-ice" : "hover:bg-ice"}`}
              >
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] opacity-60">{x.category}</span>
                <span className="mt-1 block font-display text-[22px] leading-none tracking-[-0.02em]">{x.shortName}</span>
                {k === i && <span className="absolute inset-x-0 bottom-0 h-[3px] bg-volt" />}
              </button>
            ))}
          </div>
        </div>

        <div ref={stage} id="product-panel" role="tabpanel" className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="relative order-1 lg:col-span-7">
            <div className="grid-lines-light relative aspect-[4/3] overflow-hidden bg-ice">
              <span className="pointer-events-none absolute -left-2 top-1/2 -translate-y-1/2 select-none font-display text-[clamp(7rem,18vw,16rem)] font-medium leading-none tracking-[-0.06em] text-navy/[0.05]">
                {p.shortName.split(" ")[0]}
              </span>
              <div data-stage-visual className="absolute inset-[10%]">
                <ProductVisual product={p} src={images[p.slug]} priority={false} showNote={false} />
              </div>
              <div className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.18em] text-graphite-500">{p.specs.model}</div>
              <div className="absolute bottom-5 right-5 font-mono text-[10px] uppercase tracking-[0.18em] text-graphite-400">
                {images[p.slug] ? "Product image" : "Illustration · proportions per datasheet"}
              </div>
            </div>
          </div>

          <div className="order-2 flex flex-col lg:col-span-5">
            <p data-stage-text className="font-mono text-[11px] uppercase tracking-[0.18em] text-volt-600">{p.category} · Liquid-cooled · LFP</p>
            <h3 data-stage-text className="mt-3 text-display-sm">{p.name}</h3>
            <p data-stage-text className="mt-4 text-[16px] leading-relaxed text-graphite-600">{p.summary}</p>

            <dl className="mt-8 border-t border-graphite/10">
              {KEYS.map((k) => (
                <div data-spec key={k} className="spec-row">
                  <dt className="text-graphite-500">{specLabels[k]}</dt>
                  <dd className={`font-mono text-[13px] ${p.specs[k] ? "text-graphite" : "text-graphite-400"}`}>{fmtSpec(p.specs[k])}</dd>
                </div>
              ))}
            </dl>

            <div data-stage-text className="mt-8 flex flex-wrap gap-3">
              <Link href={`/products/${p.slug}/`} className="btn btn-dark">
                Explore Product <ArrowUpRight size={16} />
              </Link>
              {datasheets[p.slug] ? (
                <a href={p.datasheet} download className="btn btn-ghost-dark">
                  <Download size={16} /> Datasheet
                </a>
              ) : (
                <Link href={`/resources/datasheets/`} className="btn btn-ghost-dark">
                  <Download size={16} /> Datasheet
                </Link>
              )}
              <Link href={`/contact/?type=quote&product=${p.slug}`} className="btn px-2 text-graphite link-underline">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
