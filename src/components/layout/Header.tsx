"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
import { products } from "@/lib/products";
import Logo from "./Logo";
import ProductGlyph from "@/components/ui/ProductGlyph";

// Pages whose top section is dark (header starts transparent with light text)
const DARK_HERO = [/^\/$/, /^\/about\/?$/, /^\/technology\/?$/, /^\/solutions\/.+/, /^\/products\/[^/]+\/?$/];

export default function Header() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const darkHero = DARK_HERO.some((r) => r.test(pathname)) && pathname !== "/products/compare/";
  const solid = scrolled || !darkHero || open !== null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const enter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,color,box-shadow] duration-500 ease-expo ${
        solid ? "bg-ice/95 text-graphite shadow-[0_1px_0_rgba(8,29,48,0.08)] backdrop-blur-md" : "bg-transparent text-ice"
      }`}
      onMouseLeave={leave}
    >
      <div className="container-site flex h-[var(--nav-h)] items-center justify-between gap-6">
        <Logo tone={solid ? "dark" : "light"} />

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.slice(1).map((item) => (
              <li key={item.label} onMouseEnter={() => (item.children ? enter(item.label) : setOpen(null))}>
                {item.children ? (
                  <button
                    type="button"
                    aria-expanded={open === item.label}
                    aria-controls={`mega-${item.label}`}
                    onClick={() => setOpen(open === item.label ? null : item.label)}
                    className={`flex items-center gap-1.5 px-3.5 py-2 text-[14px] transition-opacity ${isActive(item.href) ? "opacity-100" : "opacity-80 hover:opacity-100"}`}
                  >
                    {item.label}
                    <ChevronDown size={14} className={`transition-transform duration-300 ${open === item.label ? "rotate-180" : ""}`} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className={`relative block px-3.5 py-2 text-[14px] transition-opacity ${isActive(item.href) ? "opacity-100" : "opacity-80 hover:opacity-100"}`}
                  >
                    {item.label}
                    {isActive(item.href) && <span className="absolute inset-x-3.5 -bottom-0.5 h-px bg-volt" />}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact/?type=quote" className="btn btn-primary hidden !py-2.5 sm:inline-flex">
            Request a Quote <ArrowUpRight size={16} />
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center xl:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile((m) => !m)}
          >
            {mobile ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mega menus */}
      {nav.map(
        (item) =>
          item.children && (
            <div
              key={item.label}
              id={`mega-${item.label}`}
              onMouseEnter={() => enter(item.label)}
              className={`absolute inset-x-0 top-full hidden border-t border-graphite/10 bg-ice text-graphite shadow-[0_30px_60px_-30px_rgba(8,29,48,0.35)] transition-[opacity,transform] duration-500 ease-expo xl:block ${
                open === item.label ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
              }`}
              hidden={open !== item.label}
            >
              {item.label === "Products" ? (
                <div className="container-site grid grid-cols-[1fr_1fr_1fr_0.8fr] gap-px py-8">
                  {products.map((p) => (
                    <Link key={p.slug} href={`/products/${p.slug}/`} className="group relative flex flex-col bg-white p-6 transition-colors hover:bg-navy hover:text-ice">
                      <div className="mb-5 h-28">
                        <ProductGlyph product={p} className="h-full w-auto transition-transform duration-700 ease-expo group-hover:scale-105" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-volt-600 group-hover:text-volt">{p.category}</span>
                      <span className="mt-1 font-display text-[28px] leading-none tracking-[-0.03em]">{p.shortName}</span>
                      <span className="mt-2 text-[13px] opacity-70">
                        {p.specs.ratedPower?.replace(" (via PCS connection)", "")} · {p.specs.model}
                      </span>
                      <ArrowUpRight size={18} className="absolute right-5 top-5 opacity-40 transition-all group-hover:opacity-100" />
                    </Link>
                  ))}
                  <div className="flex flex-col justify-between bg-navy p-6 text-ice">
                    <div>
                      <p className="eyebrow-dark">Side by side</p>
                      <p className="mt-3 font-display text-[22px] leading-tight tracking-[-0.02em]">Compare all three systems</p>
                    </div>
                    <div className="space-y-3 text-[14px]">
                      <Link href="/products/compare/" className="flex items-center justify-between border-b border-white/15 pb-2 hover:text-volt">
                        Compare products <ArrowUpRight size={16} />
                      </Link>
                      <Link href="/resources/datasheets/" className="flex items-center justify-between border-b border-white/15 pb-2 hover:text-volt">
                        Datasheets <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="container-site grid grid-cols-[0.9fr_2fr] gap-12 py-10">
                  <div>
                    <p className="eyebrow">{item.label}</p>
                    <Link href={item.href} className="mt-3 inline-flex items-center gap-2 font-display text-[28px] tracking-[-0.02em] hover:text-energy">
                      All {item.label.toLowerCase()} <ArrowUpRight size={20} />
                    </Link>
                  </div>
                  <ul className="grid grid-cols-2 gap-x-10">
                    {item.children.map((c, i) => (
                      <li key={c.href}>
                        <Link href={c.href} className="group flex items-baseline gap-4 border-b border-graphite/10 py-4 text-[17px]">
                          <span className="font-mono text-[11px] text-graphite-400">0{i + 1}</span>
                          <span className="link-underline">{c.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ),
      )}

      {/* Mobile drawer */}
      <div
        className={`fixed inset-x-0 bottom-0 top-[var(--nav-h)] overflow-y-auto bg-navy text-ice transition-[opacity,visibility] duration-300 xl:hidden ${mobile ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <nav aria-label="Mobile" className="container-site py-6">
          <ul>
            {nav.map((item) => (
              <li key={item.label} className="border-b border-white/10">
                {item.children ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-display text-[22px]">
                      {item.label}
                      <ChevronDown size={18} className="transition-transform group-open:rotate-180" />
                    </summary>
                    <ul className="pb-4">
                      <li>
                        <Link href={item.href} className="block py-2 text-[15px] text-volt">
                          Overview
                        </Link>
                      </li>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block py-2 text-[15px] text-ice/75">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={item.href} className="block py-4 font-display text-[22px]">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <Link href="/contact/?type=quote" className="btn btn-primary mt-8 w-full justify-center">
            Request a Quote <ArrowUpRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
