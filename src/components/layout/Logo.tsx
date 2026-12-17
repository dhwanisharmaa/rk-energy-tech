import Link from "next/link";

/**
 * Typographic wordmark placeholder. Replace with the approved RK logo
 * (e.g. /public/images/brand/rk-logo.svg) once supplied.
 */
export default function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const fg = tone === "light" ? "text-ice" : "text-navy";
  return (
    <Link href="/" aria-label="RK Energy Tech — home" className={`group flex items-center gap-3 ${fg}`}>
      <span className="relative grid h-9 w-9 place-items-center border border-current/30">
        <span className="font-display text-[15px] font-semibold tracking-[-0.04em]">RK</span>
        <span className="absolute -right-px -top-px h-2 w-2 bg-volt transition-transform duration-500 ease-expo group-hover:scale-150" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-[-0.02em]">RK Energy Tech</span>
        <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.24em] opacity-60">India Pvt. Ltd.</span>
      </span>
    </Link>
  );
}
