import React from "react";
import { Button } from "../../../../components/ui/button";
import { TextFade } from "@/components/animation/TextFade";

export const StatsSection = (): JSX.Element => {
  return (
    <section className="relative flex h-[60vh] w-full items-center justify-center overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-[1200px] h-[272px] blur-[100px] [background:conic-gradient(from_180deg_at_50%_50%,rgba(27,23,7,0.37)_0%,rgba(251,213,0,0.37)_21%,rgba(213,255,144,0.37)_33%,rgba(252,222,51,0.37)_45%,rgba(255,236,91,0.37)_55%,rgba(111,229,187,0.37)_66%,rgba(157,237,255,0.37)_72%,rgba(11,7,27,0.37)_100%)] opacity-50 pointer-events-none" />
      <div className="flex flex-col w-[90%] max-w-[1500px] mx-auto items-center gap-12 px-6 sm:px-12 py-12 rounded-[30px] border-2 border-solid border-white">
        <div className="inline-flex flex-col items-center gap-4 relative flex-[0_0_auto]">
          <TextFade direction="up" className="flex flex-col items-center gap-4">
            <h2 className="relative flex items-center justify-center w-[full] max-w-[379px] mt-[-1.00px] [text-shadow:0px_4px_50px_#c591284c] [font-family:'Test_Domaine_Display_Condensed-Bold',Helvetica] font-bold text-white text-[32px] sm:text-[46px] text-center tracking-[0.46px] leading-[40px] sm:leading-[51.4px]">
              Get started in minutes not days
            </h2>

            <p className="relative text-wrap flex items-center justify-center [font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-xl text-center tracking-[0] leading-7 px-4 md:px-0 max-w-[845.48px]">
              Join over 2,000+ businesses already using Clutched Bank.
            </p>
          </TextFade>
        </div>

        <TextFade direction="up">
          <div className="inline-flex items-center justify-center flex-col sm:flex-row gap-3 sm:gap-5 relative flex-[0_0_auto]">
            <Button className="inline-flex items-center justify-center gap-2.5 px-4 py-3 relative flex-[0_0_auto] rounded-[888px] overflow-hidden h-auto bg-transparent border-0 hover:bg-transparent">
              <div className="absolute top-[-113px] left-[-125px] w-[368px] h-[250px] rounded-[184px/125px] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)]" />

              <span className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-black text-lg tracking-[0] leading-[normal]">
                Open Account
              </span>
            </Button>

            <Button className="inline-flex items-center justify-center gap-2.5 px-4 py-3 relative flex-[0_0_auto] rounded-[888px] overflow-hidden h-auto bg-transparent border-0 hover:bg-transparent">
              <div className="absolute h-[calc(100%_-_35px)] top-[18px] left-0 w-3 bg-[#d9d9d9] rounded-md opacity-0" />

              <span className="relative w-fit mt-[-1.50px] [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-white text-lg tracking-[0] leading-[normal]">
                Contact Sales
              </span>
            </Button>
          </div>
        </TextFade>
      </div>
    </section>
  );
};
