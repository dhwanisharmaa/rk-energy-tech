import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import SolutionArt from "@/components/ui/SolutionArt";
import LoadCurve from "@/components/home/LoadCurve";
import ProductVisual from "@/components/ui/ProductVisual";
import { solutions } from "@/lib/content";
import { products } from "@/lib/products";
import { assetExists } from "@/lib/assets";

export const dynamicParams = false;
export const generateStaticParams = () => solutions.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: s.title, description: s.challenge, alternates: { canonical: `/solutions/${s.slug}/` } };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  if (!s) notFound();
  const rec = s.products.map((p) => products.find((x) => x.slug === p)!);
  const others = solutions.filter((x) => x.slug !== s.slug);
  return (
    <>
      <section className="relative min-h-[88svh] overflow-hidden bg-navy text-ice">
        <div data-parallax="14" className="absolute inset-0 opacity-90">
          <SolutionArt scene={s.scene} className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy to-transparent" />
        <div className="container-site relative flex min-h-[88svh] flex-col justify-end pb-20 pt-40">
          <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.16em] text-ice/45">
            <Link href="/solutions/" className="hover:text-ice">Solutions</Link> <span className="mx-2">/</span> <span className="text-ice/70">{s.short}</span>
          </nav>
          <p data-reveal className="eyebrow-dark mt-8">{s.eyebrow}</p>
          <h1 data-reveal className="mt-5 max-w-[14ch] text-display-xl">{s.title}</h1>
          <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.2em] text-ice/35">Conceptual illustration</p>
        </div>
      </section>

      <section className="bg-ice py-24 lg:py-32">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p data-reveal className="eyebrow">The challenge</p>
            <p data-reveal className="mt-6 font-display text-[clamp(1.4rem,2.2vw,2rem)] leading-snug tracking-[-0.015em]">{s.challenge}</p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p data-reveal className="eyebrow">How storage helps</p>
            <p data-reveal className="mt-6 text-[17px] leading-relaxed text-graphite-600">{s.approach}</p>
            <ul className="mt-10 border-t border-graphite/10">
              {s.benefits.map((b) => (
                <li key={b} data-reveal className="flex items-start gap-4 border-b border-graphite/10 py-4 text-[16px]"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-volt" />{b}</li>
              ))}
            </ul>
            <p className="mt-4 text-[12px] text-graphite-400">Potential benefits depend on site conditions, tariffs and system configuration.</p>
          </div>
        </div>
      </section>

      {(s.slug === "commercial-energy-storage" || s.slug === "industrial-energy-storage") && (
        <section className="bg-white py-24">
          <div className="container-site grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow">Illustrative scenario</p>
              <h2 className="mt-5 text-display-sm">Reshape the demand curve.</h2>
            </div>
            <div className="lg:col-span-8"><LoadCurve /></div>
          </div>
        </section>
      )}

      <section className="bg-navy py-24 text-ice lg:py-32">
        <div className="container-site">
          <p className="eyebrow-dark">Suggested systems</p>
          <h2 className="mt-5 text-display-sm">Systems commonly considered for this application.</h2>
          <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-3">
            {rec.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}/`} className="group flex flex-col bg-navy p-8 transition-colors hover:bg-navy-800">
                <ProductVisual product={p} src={assetExists(p.image) ? p.image : null} tone="light" className="aspect-[4/3]" showNote={false} />
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-volt">{p.category}</p>
                <p className="mt-2 font-display text-[26px] tracking-[-0.02em]">{p.shortName}</p>
                <p className="mt-1 text-[13px] text-ice/55">{p.specs.model}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[13px] text-volt">View system <ArrowUpRight size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ice py-20">
        <div className="container-site flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">Other applications</p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {others.map((o) => <li key={o.slug}><Link href={`/solutions/${o.slug}/`} className="btn btn-ghost-dark !py-2.5 text-[13px]">{o.title}</Link></li>)}
            </ul>
          </div>
          <Link href={`/contact/?type=quote`} className="btn btn-dark">Discuss your project <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
