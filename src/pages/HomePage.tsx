import Hero from "../features/home/components/Hero";

import CategorySection from "../features/home/components/CategorySection";

import BenefitsSection from "../features/home/components/BenefitsSection";

import CulturalSection from "../features/home/components/CulturalSection";

import CallToAction from "../features/home/components/CallToAction";
import Seo from "../components/seo/Seo";

export default function HomePage() {
  return (
    <>
      <Seo />
      <Hero />

      <BenefitsSection />

      <CategorySection />

      <CulturalSection />

      <CallToAction />
    </>
  );
}
