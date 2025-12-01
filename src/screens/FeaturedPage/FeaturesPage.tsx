import React from "react";
import { ActionButtonsSection } from "./sections/ActionButtonsSection";
import { MainContentSection } from "./sections/MainContentSection";
import { ProfileSection } from "./sections/ProfileSection";
import { StatsSection } from "./sections/StatsSection";
import { StatsCardsSection } from "../ClutchedHomePage/sections/StatsCardsSection";
import { StatsSection as GetStartedSection } from "../ClutchedHomePage/sections/StatsSection/StatsSection";
import { FooterSection } from "../ClutchedHomePage/sections/FooterSection";

export const FeaturesPage = (): JSX.Element => {
  return (
    <div className="bg-[#030303] overflow-x-hidden w-full relative">
      
       


      

      <MainContentSection />
        <StatsSection />
       <GetStartedSection/>
       <FooterSection/>

      
    </div>
  );
};
