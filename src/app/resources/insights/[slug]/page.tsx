import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { insights } from "@/lib/content";

export const dynamicParams = false;
export const generateStaticParams = () => insights.map((a) => ({ slug: a.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = insights.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.excerpt, alternates: { canonical: `/resources/insights/${a.slug}/` } } : {};
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = insights.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <article className="bg-ice pb-28 pt-[calc(var(--nav-h)+80px)]">
      <div className="container-site max-w-3xl">
        <Link href="/resources/insights/" className="inline-flex items-center gap-2 text-[13px] text-graphite-500 hover:text-navy"><ArrowLeft size={14} /> All insights</Link>
        <p className="eyebrow mt-10">{a.tag}</p>
        <h1 className="mt-5 text-display-lg">{a.title}</h1>
        <p className="mt-8 text-[20px] leading-relaxed text-graphite-600">{a.excerpt}</p>
        <div className="rule my-12" />
        <div className="space-y-6 text-[17px] leading-[1.75] text-graphite">
          {a.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <div className="mt-16 bg-navy p-8 text-ice">
          <p className="font-display text-[22px]">Exploring storage for your site?</p>
          <Link href="/contact/" className="btn btn-primary mt-6">Talk to our team</Link>
        </div>
      </div>
    </article>
  );
}
