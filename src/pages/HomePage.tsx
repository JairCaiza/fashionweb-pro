import Hero from "../features/home/components/Hero";

import CategorySection from "../features/home/components/CategorySection";

import BenefitsSection from "../features/home/components/BenefitsSection";

import CulturalSection from "../features/home/components/CulturalSection";

import CallToAction from "../features/home/components/CallToAction";

export default function HomePage() {
  return (
    <>
      <Hero />

      <BenefitsSection />

      <CategorySection />

      <CulturalSection />

      <CallToAction />
    </>
  );
}
