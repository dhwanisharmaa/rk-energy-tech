import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = { title: "Resources", description: "Product datasheets, frequently asked questions and energy storage insights.", alternates: { canonical: "/resources/" } };

export default function ResourcesPage() {
  const items = [
    { t: "Product Datasheets", d: "Download manufacturer datasheets for each system.", href: "/resources/datasheets/" },
    { t: "Frequently Asked Questions", d: "Answers on BESS technology, sizing, safety and backup.", href: "/resources/faq/" },
    { t: "Energy Storage Insights", d: "Explainers on peak shaving, LFP chemistry and thermal design.", href: "/resources/insights/" },
  ];
  return (
    <>
      <PageHero tone="light" eyebrow="Resources" title="Knowledge for better energy decisions." />
      <section className="bg-ice pb-28">
        <div className="container-site grid gap-px bg-graphite/10 md:grid-cols-3">
          {items.map((i, k) => (
            <Link key={i.href} href={i.href} className="group flex min-h-[280px] flex-col bg-white p-8 transition-colors hover:bg-navy hover:text-ice">
              <span className="font-mono text-[11px] text-volt-600 group-hover:text-volt">0{k + 1}</span>
              <p className="mt-auto font-display text-[26px] tracking-[-0.02em]">{i.t}</p>
              <p className="mt-2 text-[14px] opacity-70">{i.d}</p>
              <ArrowUpRight className="mt-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
