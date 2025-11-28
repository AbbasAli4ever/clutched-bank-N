"use client";

import React from "react";
import { FooterSection } from "./sections/FooterSection";
import { NavigationSection } from "./sections/NavigationSection";
import { ServicesSection } from "./sections/ServicesSection/ServicesSection";
import { StatsSection } from "./sections/StatsSection";
import { GetStartedSection } from "./sections/StatsSection/StatsSection";

export const ClutchedHomePage = (): JSX.Element => {
  return (
    <main className="relative w-full min-h-screen bg-[#030303] pt-[100px]">
      <NavigationSection />
      <section className="relative w-full">
        <div className="absolute top-0 left-0 w-[522px] h-[524px] opacity-10 pointer-events-none">
          <img
            className="absolute w-full h-full top-[-28.18%] left-0"
            alt="Ellipse"
            src="/ellipse-475-1.svg"
          />
        </div>
      </section>
      <ServicesSection />

       <GetStartedSection />
      <FooterSection />
    </main>
  );
};
