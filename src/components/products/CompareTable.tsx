"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { fmtSpec, products, specLabels, SpecKey } from "@/lib/products";
import ProductGlyph from "@/components/ui/ProductGlyph";

export default function CompareTable() {
  const [sel, setSel] = useState<string[]>(products.map((p) => p.slug));
  const [diff, setDiff] = useState(false);
  const shown = products.filter((p) => sel.includes(p.slug));
  const keys = (Object.keys(specLabels) as SpecKey[]).filter((k) => !diff || new Set(shown.map((p) => p.specs[k] ?? "—")).size > 1);
  const maxE = Math.max(...products.map((p) => p.capacityKWh));
  const toggle = (s: string) => setSel((cur) => (cur.includes(s) ? (cur.length > 2 ? cur.filter((x) => x !== s) : cur) : [...cur, s]));

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 border-b border-graphite/10 pb-8 md:flex-row md:items-center md:justify-between">
          <fieldset className="flex flex-wrap gap-2">
            <legend className="eyebrow mb-3 w-full">Systems (minimum two)</legend>
            {products.map((p) => (
              <label key={p.slug} className={`flex cursor-pointer items-center gap-2 border px-4 py-2 text-[13px] transition-colors ${sel.includes(p.slug) ? "border-navy bg-navy text-ice" : "border-graphite/20"}`}>
                <input type="checkbox" className="sr-only" checked={sel.includes(p.slug)} onChange={() => toggle(p.slug)} />
                {p.shortName} {p.category}
              </label>
            ))}
          </fieldset>
          <label className="flex cursor-pointer items-center gap-3 text-[14px]">
            <span className={`relative h-6 w-11 rounded-full transition-colors ${diff ? "bg-volt" : "bg-graphite/20"}`}>
              <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${diff ? "translate-x-6" : "translate-x-1"}`} />
            </span>
            <input type="checkbox" className="sr-only" checked={diff} onChange={(e) => setDiff(e.target.checked)} />
            Show differences only
          </label>
        </div>

        <div className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">Specification comparison</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[22%] align-bottom pb-6"><span className="eyebrow">Specification</span></th>
                {shown.map((p) => (
                  <th key={p.slug} scope="col" className="pb-6 pr-6 align-bottom font-normal">
                    <div className="h-28"><ProductGlyph product={p} className="h-full w-auto" /></div>
                    <p className="mt-4 font-display text-[26px] tracking-[-0.02em]">{p.shortName}</p>
                    <p className="text-[12px] text-graphite-500">{p.category}</p>
                    <div className="mt-3 h-1 w-full bg-ice" aria-hidden><div className="h-full bg-volt" style={{ width: `${Math.max(4, (p.capacityKWh / maxE) * 100)}%` }} /></div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {keys.map((k) => (
                <tr key={k} className="border-t border-graphite/10">
                  <th scope="row" className="py-4 pr-6 text-[14px] font-normal text-graphite-500">{specLabels[k]}</th>
                  {shown.map((p) => (
                    <td key={p.slug} className={`py-4 pr-6 font-mono text-[13px] ${p.specs[k] ? "" : "text-graphite-400"}`}>{fmtSpec(p.specs[k])}</td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-graphite/10">
                <th scope="row" />
                {shown.map((p) => (
                  <td key={p.slug} className="py-6 pr-6">
                    <div className="flex flex-col items-start gap-2">
                      <Link href={`/products/${p.slug}/`} className="inline-flex items-center gap-1.5 text-[14px] text-navy link-underline">View product <ArrowUpRight size={14} /></Link>
                      <Link href={`/contact/?type=quote&product=${p.slug}`} className="inline-flex items-center gap-1.5 text-[14px] text-volt-600 link-underline">Request a quote</Link>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-[12px] text-graphite-400">Capacity bars are scaled relative to the largest system. &ldquo;Not specified&rdquo; means the value is not stated in the supplied datasheet.</p>
      </div>
    </section>
  );
}
