import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ProductFilter from "@/components/products/ProductFilter";
import { products } from "@/lib/products";
import { assetExists } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Energy Storage Products",
  description: "Liquid-cooled LFP battery energy storage systems: 261 kWh and 522 kWh outdoor cabinets and a 5 MWh 20HC container.",
  alternates: { canonical: "/products/" },
};

export default function ProductsPage() {
  const images = Object.fromEntries(products.map((p) => [p.slug, assetExists(p.image) ? p.image : null]));
  return (
    <>
      <PageHero eyebrow="Products" title="Liquid-cooled LFP storage, from cabinet to container." intro="Three integrated systems covering commercial, industrial and utility-scale applications. Specifications are taken from the manufacturer datasheets." />
      <ProductFilter images={images} />
      <section className="bg-navy py-20 text-ice">
        <div className="container-site flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="font-display text-display-sm">Need to see the numbers side by side?</p>
          <Link href="/products/compare/" className="btn btn-primary">Compare products <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
