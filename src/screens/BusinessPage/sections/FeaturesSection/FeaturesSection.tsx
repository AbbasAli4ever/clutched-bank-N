import React from "react";
import { EnterpriseSection } from "./EnterpriseSection";
import { GridSection } from "./GridSection";
import { RoiSection } from "./RoiSection";
import { SecureSection } from "./SecureSection";

export const FeaturesSection = (): JSX.Element => {
  return (
    <section className="relative flex flex-col items-center justify-center w-full">
      <img
        className="absolute top-[1274px] right-[4641px] w-[526px] h-[793px]"
        alt="Ellipse"
      />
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
