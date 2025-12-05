"use client";

import React from "react";
import { Button } from "../../../../components/ui/button";
import SolidButton from "@/components/ui/SolidButton";
import { TextFade } from "@/components/animation/TextFade";

export const MainContentSection = (): JSX.Element => {
  return (
    <section className="relative w-full h-[450px] sm:h-screen overflow-visible bg-app-background">
      <img
        className="absolute top-0 left-0 object-contain w-full h-auto sm:h-full md:object-fill"
        alt="Hero"
        src="/FeatureSection/hero.png"
      />

      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-4 sm:px-6 md:px-8">
        <div
          className="flex items-center justify-center flex-1 pt-20 pb-10 sm:pb-20 md:py-0"
          data-aos="fade-up"
          data-aos-duration="1500"
        >
          <div className="flex flex-col items-center gap-3 sm:gap-6 md:gap-8 mt-16">
            <TextFade direction="up">
            <h1 className="w-full max-w-[772px] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-domaine-display font-black text-transparent text-4xl sm:text-5xl md:text-6xl xl:text-7xl text-center tracking-none leading-tight md:leading-[72.8px] px-1 sm:px-4">
                Banking Features Built
                <br />
                For Speed
              </h1>
            </TextFade>

            <TextFade direction="up" className="w-full ">
            <p className="w-full max-w-[850px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base sm:text-lg md:text-xl xl:text-2xl text-center tracking-[-0.40px] leading-relaxed md:leading-[38.4px] px-2 sm:px-4">
                Stop wrestling with outdated banking tools.
                <br/>
                Get features that actually work the way you do.
              </p>

              
            </TextFade>
            <TextFade direction="up" className="w-full sm:w-auto">
            <SolidButton className="w-full sm:w-auto">Explore More</SolidButton>
            </TextFade>
          </div>
        </div>
      </div>
    </section>
  );
};
