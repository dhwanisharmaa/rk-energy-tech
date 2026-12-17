import Hero from "@/components/home/Hero";
import EnergyEcosystem from "@/components/home/EnergyEcosystem";
import CompanyIntro from "@/components/home/CompanyIntro";
import ProductStage from "@/components/home/ProductStage";
import Engineering from "@/components/home/Engineering";
import SolutionPanels from "@/components/home/SolutionPanels";
import WhyStorage from "@/components/home/WhyStorage";
import Highlights from "@/components/home/Highlights";
import Partnerships from "@/components/home/Partnerships";
import FinalCTA from "@/components/home/FinalCTA";
import { assetExists, heroImage } from "@/lib/assets";
import { products } from "@/lib/products";

export default function Home() {
  const images = Object.fromEntries(products.map((p) => [p.slug, assetExists(p.image) ? p.image : null]));
  const datasheets = Object.fromEntries(products.map((p) => [p.slug, assetExists(p.datasheet)]));
  return (
    <>
      <Hero image={heroImage()} />
      <EnergyEcosystem />
      <CompanyIntro />
      <ProductStage images={images} datasheets={datasheets} />
      <Engineering />
      <SolutionPanels />
      <WhyStorage />
      <Highlights />
      <Partnerships />
      <FinalCTA />
    </>
  );
}
