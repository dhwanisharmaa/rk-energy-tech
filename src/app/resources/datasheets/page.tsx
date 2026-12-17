import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileText } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ProductGlyph from "@/components/ui/ProductGlyph";
import { products } from "@/lib/products";
import { assetExists } from "@/lib/assets";
import fs from "node:fs";
import path from "node:path";

export const metadata: Metadata = { title: "Product Datasheets", description: "Download datasheets for the 261 kWh, 522 kWh and 5 MWh energy storage systems.", alternates: { canonical: "/resources/datasheets/" } };

function size(p: string) {
  try {
    const b = fs.statSync(path.join(process.cwd(), "public", p)).size;
    return `${(b / 1024 / 1024).toFixed(1)} MB`;
  } catch {
    return null;
  }
}

export default function DatasheetsPage() {
  return (
    <>
      <PageHero tone="light" eyebrow="Resources / Datasheets" title="Product datasheets." intro="The manufacturer datasheets are the authoritative source for all technical specifications shown on this website." />
      <section className="bg-ice pb-28">
        <div className="container-site">
          <ul className="border-t border-graphite/10">
            {products.map((p) => {
              const ok = assetExists(p.datasheet);
              return (
                <li key={p.slug} className="grid items-center gap-6 border-b border-graphite/10 py-8 md:grid-cols-[120px_1fr_auto]">
                  <ProductGlyph product={p} className="h-20 w-auto" />
                  <div>
                    <p className="font-display text-[22px] tracking-[-0.015em]">{p.name}</p>
                    <p className="mt-1 font-mono text-[12px] text-graphite-500">{p.specs.model} · PDF{ok && size(p.datasheet) ? ` · ${size(p.datasheet)}` : ""}</p>
                  </div>
                  {ok ? (
                    <a href={p.datasheet} download className="btn btn-dark"><Download size={16} /> Download</a>
                  ) : (
                    <Link href={`/contact/?type=product&product=${p.slug}`} className="btn btn-ghost-dark"><FileText size={16} /> Request datasheet</Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
