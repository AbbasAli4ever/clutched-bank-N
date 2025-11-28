"use client";

import React from "react";
import { Button } from "../../../../components/ui/button";
import SolidButton from "@/components/ui/SolidButton";
import { TextFade } from "@/components/animation/TextFade";

export const MainContentSection = (): JSX.Element => {
  return (
    <section className="relative w-full h-screen overflow-visible bg-app-background">
      <img
        className="absolute top-0 left-0 w-full h-full"
        alt="Hero"
        src="/FeatureSection/hero.png"
        style={{ objectFit: 'fill' }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full">
        <div
          className="flex items-center justify-center flex-1"
          data-aos="fade-up"
          data-aos-duration="1500"
        >
          <div className="flex flex-col items-center gap-5">
            <TextFade direction="up">
            <h1 className="w-full max-w-[672px] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-domaine-display font-black text-transparent text-7xl text-center tracking-none leading-[72.8px] pb-2">
                Banking Features Built
                <br />
                For Speed
              </h1>
            </TextFade>

            <TextFade direction="up" className="flex flex-col items-center flex-1 gap-8">
            <p className="w-full max-w-[850px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-2xl text-center tracking-[-0.40px] leading-[38.4px]">
                Stop wrestling with outdated banking tools.
                <br />
                Get features that actually work the way you do.
              </p>

              <SolidButton>Explore More</SolidButton>
            </TextFade>
          </div>
        </div>
      </div>
    </section>
  );
};
