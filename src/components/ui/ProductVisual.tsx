import Image from "next/image";
import type { Product } from "@/lib/products";
import ProductGlyph from "./ProductGlyph";

/** Original product photo when available, otherwise a labelled external-form illustration. */
export default function ProductVisual({ product, src, tone = "auto", className = "", priority = false, showNote = true }: { product: Product; src: string | null; tone?: "auto" | "light"; className?: string; priority?: boolean; showNote?: boolean }) {
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative h-full w-full"} ${className}`}>
      {src ? (
        <Image src={src} alt={`${product.name} (${product.specs.model})`} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-contain" priority={priority} />
      ) : (
        <ProductGlyph product={product} tone={tone} className="absolute inset-0 m-auto h-full max-h-full w-full max-w-full" />
      )}
      {!src && showNote && (
        <p className={`absolute bottom-0 right-0 font-mono text-[9px] uppercase tracking-[0.18em] ${tone === "light" ? "text-ice/35" : "text-graphite-400"}`}>Illustration · proportions per datasheet</p>
      )}
    </div>
  );
}
