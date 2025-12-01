"use client";

import React from "react";
import { FooterSection } from "./sections/FooterSection";
import { NavigationSection } from "./sections/NavigationSection";
import { ServicesSection } from "./sections/ServicesSection/ServicesSection";
import { StatsSection } from "./sections/StatsSection";

export const ClutchedHomePage = (): JSX.Element => {
  return (
    <main className="relative w-full min-h-screen bg-[#030303] pt-[100px]">
      <NavigationSection />
     
      <ServicesSection /> 

       <StatsSection />
      <FooterSection /> 
    </main>
  );
};
