import type { Metadata } from "next";
import CompareTable from "@/components/products/CompareTable";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Compare Energy Storage Products",
  description: "Compare the 261 kWh, 522 kWh and 5 MWh liquid-cooled LFP energy storage systems side by side.",
  alternates: { canonical: "/products/compare/" },
};

export default function ComparePage() {
  return (
    <>
      <PageHero tone="light" eyebrow="Products / Compare" title="Compare systems side by side." intro="Select the systems you want to compare and highlight where they differ. All values are from the manufacturer datasheets." />
      <CompareTable />
    </>
  );
}
