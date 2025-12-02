import React from "react";
import { FeaturesSection } from "./sections/FeaturesSection";
import { SecuritySection } from "./sections/SecuritySection";
import { StatsSection } from "./sections/StatsSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";

export const BusinessPage = (): JSX.Element => {
  return (
    <div className="bg-[#020202] w-full relative">

      <StatsSection />
      <FeaturesSection />
      
    </div>
  );
};
