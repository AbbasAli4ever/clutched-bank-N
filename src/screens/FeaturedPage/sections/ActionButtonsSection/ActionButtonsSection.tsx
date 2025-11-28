import React from "react";
import { Button } from "../../../../components/ui/button";
import { TextFade } from "@/components/animation/TextFade";

export const ActionButtonsSection = (): JSX.Element => {
  return (
    <section className="relative w-full">
      <div className="relative w-full h-[272px] blur-[100px] [background:conic-gradient(from_180deg_at_50%_50%,rgba(27,23,7,0.37)_0%,rgba(251,213,0,0.37)_21%,rgba(213,255,144,0.37)_33%,rgba(252,222,51,0.37)_45%,rgba(255,236,91,0.37)_55%,rgba(111,229,187,0.37)_66%,rgba(157,237,255,0.37)_72%,rgba(11,7,27,0.37)_100%)] opacity-50" />

      <div className="flex flex-col w-full items-center gap-12 p-12 rounded-[30px] border-2 border-solid border-white -mt-[239px]">
        <TextFade direction="up" className="inline-flex flex-col items-center gap-4 relative flex-[0_0_auto]">
          <h2 className="relative flex items-center justify-center w-[379px] [text-shadow:0px_4px_50px_#c591284c] [font-family:'Test_Domaine_Display_Condensed-Bold',Helvetica] font-bold text-white text-[46px] text-center tracking-[0.46px] leading-[51.4px]">
            Get started in minutes not days
          </h2>

          <p className="relative flex items-center justify-center w-[845.48px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-xl text-center tracking-[0] leading-7">
            Join over 2,000+ businesses already using Clutched Bank.
          </p>
        </TextFade>

        <TextFade direction="up">
          <div className="inline-flex items-start gap-5 relative flex-[0_0_auto]">
            <Button className="inline-flex items-center justify-center gap-2.5 px-4 py-3 relative flex-[0_0_auto] rounded-[888px] overflow-hidden bg-transparent border-0 hover:bg-transparent">
              <div className="left-[-125px] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] absolute top-[-113px] w-[368px] h-[250px] rounded-[184px/125px]" />

              <span className="text-black relative [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-lg tracking-[0] leading-[normal] z-10">
                Open Account
              </span>
            </Button>

            <Button
              variant="ghost"
              className="inline-flex items-center justify-center gap-2.5 px-4 py-3 relative flex-[0_0_auto] rounded-[888px] overflow-hidden bg-transparent hover:bg-white/10"
            >
              <span className="text-white relative [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-lg tracking-[0] leading-[normal]">
                Contact Sales
              </span>
            </Button>
          </div>
        </TextFade>
      </div>
    </section>
  );
};
