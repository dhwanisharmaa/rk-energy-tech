import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { products } from "@/lib/products";
import { insights, solutions } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/about/", "/products/", "/products/compare/", "/solutions/", "/technology/", "/resources/", "/resources/datasheets/", "/resources/faq/", "/resources/insights/", "/contact/", "/privacy/", "/terms/",
    ...products.map((p) => `/products/${p.slug}/`),
    ...solutions.map((s) => `/solutions/${s.slug}/`),
    ...insights.map((a) => `/resources/insights/${a.slug}/`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "/" ? 1 : p.startsWith("/products/") ? 0.9 : 0.7 }));
}
