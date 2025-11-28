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
      <div className="absolute top-[4925px] right-0 w-[522px] h-[524px] opacity-70 pointer-events-none">
        <img
          className="absolute w-full h-full top-[-28.18%] left-[-28.28%]"
          alt="Ellipse"
          src="/FeatureSection/ellipse-475-1.svg"
        />
      </div>

      <img
        className="absolute w-[36.25%] h-[7.55%] top-[69.62%] left-[-11.71%] pointer-events-none"
        alt="Ellipse"
        src="/FeatureSection/ellipse-475.svg"
      />

      <MainContentSection />
       <StatsSection />
       <GetStartedSection/>
       <FooterSection/>

      
    </div>
  );
};
