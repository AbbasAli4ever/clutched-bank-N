import React from "react";
import { FeaturesSection } from "./sections/FeaturesSection";
import { SecuritySection } from "./sections/SecuritySection";
import { StatsSection } from "./sections/StatsSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";

export const BusinessPage = (): JSX.Element => {
  return (
    <div className="bg-[#020202] overflow-hidden w-full min-w-[1440px] relative">

      <StatsSection />
      <FeaturesSection />
      <TestimonialsSection />
      <SecuritySection />
    </div>
  );
};
