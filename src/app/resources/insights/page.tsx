import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { insights } from "@/lib/content";

export const metadata: Metadata = { title: "Energy Storage Insights", description: "Explainers on peak shaving, LFP chemistry and thermal management in battery energy storage.", alternates: { canonical: "/resources/insights/" } };

export default function InsightsPage() {
  return (
    <>
      <PageHero tone="light" eyebrow="Resources / Insights" title="Energy storage insights." />
      <section className="bg-ice pb-28">
        <div className="container-site grid gap-6 md:grid-cols-3">
          {insights.map((a) => (
            <Link key={a.slug} href={`/resources/insights/${a.slug}/`} className="group flex min-h-[320px] flex-col bg-white p-8 transition-colors hover:bg-navy hover:text-ice">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-volt-600 group-hover:text-volt">{a.tag}</span>
              <p className="mt-6 font-display text-[26px] leading-tight tracking-[-0.02em]">{a.title}</p>
              <p className="mt-4 text-[14px] leading-relaxed opacity-70">{a.excerpt}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-[13px]">Read <ArrowUpRight size={14} /></span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
