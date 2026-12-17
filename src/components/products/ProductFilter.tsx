"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";
import { solutions } from "@/lib/content";
import ProductVisual from "@/components/ui/ProductVisual";

const FORMATS = ["All", "Cabinet", "Container"] as const;

export default function ProductFilter({ images }: { images: Record<string, string | null> }) {
  const [format, setFormat] = useState<(typeof FORMATS)[number]>("All");
  const [app, setApp] = useState<string>("all");
  const list = useMemo(
    () => products.filter((p) => (format === "All" || p.category === format) && (app === "all" || p.solutions.includes(app))),
    [format, app],
  );
  return (
    <section className="bg-ice py-20 lg:py-28">
      <div className="container-site">
        <div className="flex flex-col gap-6 border-b border-graphite/10 pb-8 md:flex-row md:items-end md:justify-between">
          <fieldset>
            <legend className="eyebrow">Format</legend>
            <div className="mt-3 flex gap-2">
              {FORMATS.map((f) => (
                <button key={f} type="button" aria-pressed={format === f} onClick={() => setFormat(f)} className={`border px-4 py-2 text-[13px] transition-colors ${format === f ? "border-navy bg-navy text-ice" : "border-graphite/20 hover:border-graphite/60"}`}>
                  {f}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="block md:w-72">
            <span className="eyebrow">Application</span>
            <select value={app} onChange={(e) => setApp(e.target.value)} className="field mt-1">
              <option value="all">All applications</option>
              {solutions.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
            </select>
          </label>
        </div>
        <p className="mt-6 text-[13px] text-graphite-500" aria-live="polite">{list.length} {list.length === 1 ? "system" : "systems"}</p>
        <ul className="mt-8 space-y-6">
          {list.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}/`} className="group grid overflow-hidden bg-white transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(8,29,48,0.3)] md:grid-cols-[1fr_1.3fr]">
                <div className="grid-lines-light relative aspect-[4/3] bg-ice md:aspect-auto">
                  <ProductVisual product={p} src={images[p.slug]} className="absolute inset-[12%] transition-transform duration-700 ease-expo group-hover:scale-[1.04]" showNote={false} />
                </div>
                <div className="flex flex-col p-8 lg:p-12">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-volt-600">{p.category} · {p.specs.model}</p>
                      <h2 className="mt-3 text-display-sm">{p.name}</h2>
                    </div>
                    <ArrowUpRight className="shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                  <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-graphite-600">{p.summary}</p>
                  <dl className="mt-auto grid grid-cols-2 gap-6 pt-10 sm:grid-cols-4">
                    {[["Energy", p.specs.ratedEnergy], ["Power", p.specs.ratedPower?.replace(" (via PCS connection)", "")], ["DC voltage", p.specs.dcVoltage], ["Efficiency", p.specs.efficiency ?? "Not specified"]].map(([k, v]) => (
                      <div key={k}>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-graphite-400">{k}</dt>
                        <dd className="mt-1 font-display text-[17px] tracking-[-0.01em]">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Link>
            </li>
          ))}
          {list.length === 0 && <li className="py-16 text-center text-graphite-500">No systems match these filters.</li>}
        </ul>
      </div>
    </section>
  );
}
