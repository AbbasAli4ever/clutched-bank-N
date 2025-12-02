import React from "react";
import { EnterpriseSection } from "./EnterpriseSection";
import { GridSection } from "./GridSection";
import { RoiSection } from "./RoiSection";
import { SecureSection } from "./SecureSection";

export const FeaturesSection = (): JSX.Element => {
  return (
    <section className="relative flex flex-col items-center justify-center w-full">
      
      {/* GridSection */}
      <GridSection />

      {/* EnterprizeSection */}
      <EnterpriseSection />

      {/* SecureSection */}
      <SecureSection />

      {/* RIOSection */}
      <RoiSection />
    </section>
  );
};
