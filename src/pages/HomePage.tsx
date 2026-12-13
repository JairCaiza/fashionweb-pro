import Hero from "../features/home/components/Hero";

import CategorySection from "../features/home/components/CategorySection";

import BenefitsSection from "../features/home/components/BenefitsSection";

import CulturalSection from "../features/home/components/CulturalSection";

import CallToAction from "../features/home/components/CallToAction";
import Seo from "../components/seo/Seo";
import JsonLd from "../components/seo/JsonLd";

import { buildHomeJsonLd } from "../utils/structured-data.utils";

export default function HomePage() {
  return (
    <>
      <Seo />
      <JsonLd data={buildHomeJsonLd()} />
      <Hero />

      <BenefitsSection />

      <CategorySection />

      <CulturalSection />

      <CallToAction />
    </>
  );
}
