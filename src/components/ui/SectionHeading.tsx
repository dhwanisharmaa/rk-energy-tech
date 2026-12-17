export default function SectionHeading({ index, eyebrow, title, intro, dark = false, className = "" }: { index?: string; eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <div className={`grid gap-6 lg:grid-cols-12 ${className}`}>
      <p data-reveal className={`${dark ? "eyebrow-dark" : "eyebrow"} lg:col-span-3`}>
        {index ? `${index} — ` : ""}
        {eyebrow}
      </p>
      <div className="lg:col-span-9">
        <h2 data-reveal className="max-w-[18ch] text-display-lg">{title}</h2>
        {intro ? (
          <p data-reveal data-delay="0.1" className={`mt-6 max-w-prose text-[17px] leading-relaxed ${dark ? "text-ice/65" : "text-graphite-600"}`}>
            {intro}
          </p>
        ) : null}
      </div>
    </div>
  );
}
