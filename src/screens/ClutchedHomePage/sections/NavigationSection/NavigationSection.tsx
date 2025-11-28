"use client";

import React from "react";
import SolidButton from "@/components/ui/SolidButton";
import OutlinedButton from "@/components/ui/OutlinedButton";
import { TextFade } from "@/components/animation/TextFade";

export const NavigationSection = (): JSX.Element => {
  return (
    <section className="relative w-full">
      

      <img
        className="absolute left-0 w-full top-10"
        alt="Ellipse"
        src="/ellipse-4.svg"
      />

      <img
        className="absolute w-[90%] top-28 left-1/2 -translate-x-1/2 "
        alt="Ellipse"
        src="/ellipse-5.svg"
      />

      <img
        className="absolute w-[80%] top-48 left-1/2 -translate-x-1/2"
        alt="Ellipse"
        src="/ellipse-6.svg"
      />

      <div className="relative z-10 flex flex-col items-center gap-[50px] max-w-[943px] mx-auto px-4">
        <div className="flex flex-col items-center w-full gap-5 mt-64">
          <TextFade direction="up">
            <h1 className="w-full max-w-[672px] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-domaine-display font-black text-transparent text-7xl text-center tracking-none leading-[72.8px] pb-2">
              The Era Of Outdated Banking Is Over
            </h1>
          </TextFade>

          <TextFade direction="up">
            <p className="w-full max-w-[850px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-2xl text-center tracking-[-0.40px] leading-[38.4px]">
              Bank and crypto, finally together. Ditch the juggling act. See,
              <br />
              send, &amp; receive all your money with a single, unified app.
            </p>
          </TextFade>
        </div>

        <TextFade direction="up">
          <div className="inline-flex items-start gap-5">
            <SolidButton>Open Account</SolidButton>

            <OutlinedButton>
              Contact Sales
            </OutlinedButton>
          </div>
        </TextFade>
      </div>
    </section>
  );
};
