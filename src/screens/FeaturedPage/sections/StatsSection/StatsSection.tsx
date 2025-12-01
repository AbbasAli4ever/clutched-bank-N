import React from "react";
import { BankingSection } from "../BankingSection";
import { GridSection } from "../GridSection";
import { MagicSection } from "../MagicSection";
import { PaySection } from "../PaySection";
import { KYCSection } from "../KYCSection";
import { InsuranceSection } from "../InsuranceSection";
import { TableSection } from "../TableSection";

export const StatsSection = (): JSX.Element => {
  return (
    <section className="relative flex flex-col items-start w-full">
      <BankingSection />
        <GridSection />
      <MagicSection />
      <PaySection />
      <KYCSection />
      <InsuranceSection />
      {/*<TableSection /> */}
    </section>
  );
};
