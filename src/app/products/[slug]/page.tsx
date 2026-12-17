import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { fmtSpec, getProduct, products, specLabels, SpecKey, Narrative } from "@/lib/products";
import { solutions } from "@/lib/content";
import { assetExists } from "@/lib/assets";
import { site } from "@/lib/site";
import ProductVisual from "@/components/ui/ProductVisual";
import EnquiryForm from "@/components/ui/EnquiryForm";
import ProductInside from "@/components/products/ProductInside";

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: `${p.name} (${p.specs.model})`,
    description: p.summary,
    alternates: { canonical: `/products/${p.slug}/` },
    openGraph: { title: `${p.name} · ${site.shortName}`, description: p.summary },
  };
}

const SHOW_VERIFY = process.env.NODE_ENV !== "production";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const img = assetExists(p.image) ? p.image : null;
  const hasSheet = assetExists(p.datasheet);
  const related = products.filter((x) => x.slug !== p.slug);
  const relatedImgs = Object.fromEntries(related.map((r) => [r.slug, assetExists(r.image) ? r.image : null]));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    model: p.specs.model,
    description: p.summary,
    category: "Battery energy storage system",
    additionalProperty: (Object.keys(p.specs) as SpecKey[]).filter((k) => p.specs[k]).map((k) => ({ "@type": "PropertyValue", name: specLabels[k], value: p.specs[k] })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy pt-[calc(var(--nav-h)+48px)] text-ice">
        <div className="grid-lines pointer-events-none absolute inset-0" />
        <div className="container-site relative grid gap-10 pb-16 lg:grid-cols-12 lg:pb-24">
          <div className="flex flex-col lg:col-span-5 lg:pt-12">
            <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.16em] text-ice/45">
              <Link href="/products/" className="hover:text-ice">Products</Link> <span className="mx-2">/</span> <span className="text-ice/70">{p.shortName}</span>
            </nav>
            <p data-reveal className="mt-10 font-mono text-[12px] uppercase tracking-[0.2em] text-volt">{p.specs.model}</p>
            <h1 data-reveal className="mt-4 text-display-md">{p.name}</h1>
            <p data-reveal className="mt-6 max-w-[44ch] text-[17px] leading-relaxed text-ice/70">{p.headline} {p.summary}</p>
            <div data-reveal className="mt-10 flex flex-wrap gap-3">
              <a href="#enquire" className="btn btn-primary">Request a Quote <ArrowUpRight size={16} /></a>
              {hasSheet ? (
                <a href={p.datasheet} download className="btn btn-ghost-light"><Download size={16} /> Download datasheet</a>
              ) : (
                <Link href="/resources/datasheets/" className="btn btn-ghost-light"><FileText size={16} /> Datasheet</Link>
              )}
            </div>
          </div>
          <div className="relative lg:col-span-7">
            <div className="relative aspect-[5/4]">
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[clamp(8rem,22vw,20rem)] font-medium leading-none tracking-[-0.06em] text-white/[0.04]">
                {p.capacityValue}
              </span>
              <ProductVisual product={p} src={img} tone="light" priority className="absolute inset-[8%]" />
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <dl className="container-site grid grid-cols-2 md:grid-cols-4">
            {[["Rated energy", p.specs.ratedEnergy], ["Rated power", p.specs.ratedPower?.replace(" (via PCS connection)", "")], ["DC voltage", p.specs.dcVoltage], ["Round-trip efficiency", fmtSpec(p.specs.efficiency)]].map(([k, v], i) => (
              <div key={k} data-reveal data-delay={String(i * 0.06)} className={`py-8 ${i ? "md:border-l md:border-white/10 md:pl-8" : ""} ${i % 2 ? "border-l border-white/10 pl-6 md:pl-8" : ""}`}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ice/45">{k}</dt>
                <dd className="mt-2 font-display text-[clamp(1.4rem,2.4vw,2.2rem)] tracking-[-0.02em]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Features */}
      <section className="bg-ice py-24 lg:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p data-reveal className="eyebrow">Key features</p>
            <h2 data-reveal className="mt-5 text-display-sm">Engineered as one integrated system.</h2>
          </div>
          <ol className="lg:col-span-8">
            {p.features.map((f, i) => (
              <li key={f} data-reveal data-delay={String(i * 0.05)} className="flex gap-6 border-t border-graphite/10 py-6">
                <span className="font-mono text-[11px] text-volt-600">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-display text-[clamp(1.15rem,1.6vw,1.5rem)] tracking-[-0.015em]">{f}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Specs */}
      <section className="bg-white py-24 lg:py-32" id="specifications">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p data-reveal className="eyebrow">Technical specifications</p>
            <h2 data-reveal className="mt-5 text-display-sm">{p.specs.model}</h2>
            <p data-reveal className="mt-4 max-w-[36ch] text-[14px] text-graphite-500">Source: manufacturer datasheet ({p.datasheetFile}). Values not stated in the datasheet are shown as &ldquo;Not specified&rdquo;.</p>
          </div>
          <dl className="border-t border-graphite/10 lg:col-span-8">
            {(Object.keys(specLabels) as SpecKey[]).map((k) => (
              <div key={k} className="spec-row !text-[15px]">
                <dt className="text-graphite-500">{specLabels[k]}</dt>
                <dd className={`font-mono text-[14px] ${p.specs[k] ? "" : "text-graphite-400"}`}>{fmtSpec(p.specs[k])}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Thermal / safety / fire */}
      <section className="bg-navy py-24 text-ice lg:py-32">
        <div className="container-site">
          <p data-reveal className="eyebrow-dark">Thermal, safety &amp; fire protection</p>
          <h2 data-reveal className="mt-5 max-w-[20ch] text-display-sm">Protection designed in at every layer.</h2>
          <div className="mt-14 grid gap-px bg-white/10 md:grid-cols-3">
            {([["Thermal management", p.thermal], ["Safety architecture", p.safety], ["Fire protection", p.fire]] as [string, Narrative[]][]).map(([title, items]) => (
              <div key={title} data-reveal className="bg-navy p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-volt">{title}</p>
                <ul className="mt-6 space-y-6">
                  {items.map((n) => (
                    <li key={n.title}>
                      <p className="font-display text-[18px]">{n.title}</p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-ice/65">{n.body}</p>
                      {SHOW_VERIFY && n.verify && <p className="mt-2 inline-block border border-[#E2B04A]/50 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#E2B04A]">Verify against datasheet</p>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[12px] text-ice/40">For certified safety, thermal and fire-protection details, always refer to the official product datasheet.</p>
        </div>
      </section>

      <ProductInside />

      {/* Applications */}
      <section className="bg-ice py-24 lg:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p data-reveal className="eyebrow">Applications</p>
            <h2 data-reveal className="mt-5 text-display-sm">Where it fits.</h2>
          </div>
          <div className="lg:col-span-8">
            <ul className="grid gap-x-8 sm:grid-cols-2">
              {p.applications.map((a) => (
                <li key={a} data-reveal className="border-t border-graphite/10 py-5 font-display text-[19px]">{a}</li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              {p.solutions.map((s) => {
                const sol = solutions.find((x) => x.slug === s)!;
                return <Link key={s} href={`/solutions/${s}/`} className="btn btn-ghost-dark !py-2.5 text-[13px]">{sol.title} <ArrowUpRight size={14} /></Link>;
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" className="scroll-mt-24 bg-white py-24 lg:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p data-reveal className="eyebrow">Enquire</p>
            <h2 data-reveal className="mt-5 text-display-sm">Request a quote for the {p.shortName} system.</h2>
            <p data-reveal className="mt-4 text-[15px] text-graphite-500">Share your site and requirements and our team will respond.</p>
          </div>
          <div className="lg:col-span-8">
            <Suspense fallback={null}>
              <EnquiryForm defaultProduct={p.slug} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="bg-ice py-24">
        <div className="container-site">
          <p className="eyebrow">Related products</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/products/${r.slug}/`} className="group grid grid-cols-[1fr_1.4fr] items-center gap-6 bg-white p-6 transition-colors hover:bg-navy hover:text-ice">
                <ProductVisual product={r} src={relatedImgs[r.slug]} className="aspect-square" showNote={false} />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-60">{r.category}</p>
                  <p className="mt-2 font-display text-[28px] tracking-[-0.02em]">{r.shortName}</p>
                  <p className="mt-1 text-[13px] opacity-70">{r.specs.model}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] text-volt-600 group-hover:text-volt">View system <ArrowUpRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
