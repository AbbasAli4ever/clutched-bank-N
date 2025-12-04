"use client";

import React from "react";
import SolidButton from "@/components/ui/SolidButton";
import OutlinedButton from "@/components/ui/OutlinedButton";
import { TextFade } from "@/components/animation/TextFade";

export const NavigationSection = (): JSX.Element => {
  return (
    <section className="relative w-full mt-10">


      <img
        className="absolute left-1/2 -translate-x-1/2 w-[85%] sm:w-full -top-10 sm:top-10 scale-150 sm:scale-100"
        alt="Ellipse"
        src="/ellipse-4.svg"
      />

      <img
        className="absolute w-[75%] sm:w-[90%] -top-4 sm:top-28 left-1/2 -translate-x-1/2 scale-150 sm:scale-100"
        alt="Ellipse"
        src="/ellipse-5.svg"
      />

      <img
        className="absolute w-[65%] sm:w-[80%] top-3 sm:top-48 left-1/2 -translate-x-1/2 scale-150 sm:scale-100"
        alt="Ellipse"
        src="/ellipse-6.svg"
      />

      <div className="relative z-10 flex flex-col items-center gap-8 md:gap-[50px] w-full max-w-[943px] mx-auto px-4 sm:px-6 md:px-8">
        <div className="flex flex-col items-center w-full gap-4 mt-16 md:gap-5 sm:mt-40 md:mt-52 xl:mt-72">
          <TextFade direction="up">
            <h1 className="w-full max-w-[280px] sm:max-w-[672px] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-domaine-display font-black text-transparent text-[30px] sm:text-5xl md:text-6xl xl:text-7xl text-center tracking-none leading-tight md:leading-[72.8px] pb-2">
              The Era Of Outdated Banking Is Over
            </h1>
          </TextFade>

          <TextFade direction="up">
            <p className="w-full max-w-[280px] sm:max-w-[850px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base sm:text-lg md:text-xl xl:text-2xl text-center tracking-[-0.40px] leading-relaxed md:leading-[38.4px]">
              Bank and crypto, finally together. Ditch the juggling act. See,
              <br className="hidden md:block" />
              send, &amp; receive all your money with a single, unified app.
            </p>
          </TextFade>
        </div>

        <TextFade direction="up" className="w-full sm:w-auto">
          <div className="flex flex-col items-center w-full gap-4 sm:flex-row sm:items-start sm:gap-5 sm:w-auto">
            <SolidButton className="w-full sm:w-auto">Open Account</SolidButton>

            <OutlinedButton className="w-full sm:w-auto">
              Contact Sales
            </OutlinedButton>
          </div>
        </TextFade>
      </div>
    </section>
  );
};
