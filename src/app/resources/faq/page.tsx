import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Accordion from "@/components/ui/Accordion";
import { faqs } from "@/lib/content";

export const metadata: Metadata = { title: "Frequently Asked Questions", description: "Answers about battery energy storage systems, LFP chemistry, liquid cooling, sizing and backup power.", alternates: { canonical: "/resources/faq/" } };

export default function FaqPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero tone="light" eyebrow="Resources / FAQ" title="Frequently asked questions." />
      <section className="bg-ice pb-28">
        <div className="container-site max-w-4xl"><Accordion items={faqs} /></div>
      </section>
    </>
  );
}
