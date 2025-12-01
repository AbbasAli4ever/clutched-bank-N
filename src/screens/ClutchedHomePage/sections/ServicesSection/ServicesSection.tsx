import React from "react";
import { StatsCardsSection } from "../StatsCardsSection";
import { FeaturesSection } from "../FeaturesSection";
import { CryptoSection } from "../CryptoSection";
import { ClutchedAnimSection } from "../ClutchedAnimSection";
import { UseCasesSection } from "../UseCasesSection";
import { TestimonialsSliderSection } from "../TestimonialsSliderSection";
import { PricingSection } from "../PricingSection";

export const ServicesSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center justify-center w-full" data-aos="fade-up" data-aos-duration="1000">
      <StatsCardsSection />
     <FeaturesSection />
         <CryptoSection />
     <ClutchedAnimSection />
       <UseCasesSection />
      <TestimonialsSliderSection />
      <PricingSection /> 
    </section>
  );
};
