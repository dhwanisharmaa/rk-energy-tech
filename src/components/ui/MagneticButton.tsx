"use client";

import Link from "next/link";
import { useRef } from "react";

/** Subtle magnetic pull on fine pointers. Purely decorative; no effect on touch. */
export default function MagneticButton({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.18;
    const y = (e.clientY - r.top - r.height / 2) * 0.28;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <Link ref={ref} href={href} className={className} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </Link>
  );
}
