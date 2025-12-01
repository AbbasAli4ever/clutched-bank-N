import { Card, CardContent } from "@/components/ui/card";
import Slider from "@/components/ui/Slider";
import { StyledCard } from "@/components/ui/StyledCard";
import React from "react";
import { TextFade } from "@/components/animation/TextFade";

const testimonials = [
  {
    image: "/testimonialImage.png",
    name: "Sarah Anderson",
    role: "Co-founder & CEO at TechFlow Solutions",
    quote:
      "Without Clutched Bank, we'd still be relying on spreadsheets to manage our financial backend. The platform has made us much more efficient and allows my team to truly understand where our spending is going.",
  },
  {
    image: "/testimonialImage.png",
    name: "Michael Chen",
    role: "Founder of a Crypto Startup",
    quote:
      "As a crypto-native company, finding a bank that understands our needs was tough. Clutched Bank's integrated crypto and fiat services are exactly what we needed to scale.",
  },
  {
    image: "/testimonialImage.png",
    name: "Jessica Williams",
    role: "Lead Designer at a Digital Agency",
    quote:
      "The virtual cards for each client project have been a lifesaver. It makes tracking project expenses and billing incredibly straightforward. It's a tool I can't imagine working without now.",
  },
];

export const TestimonialsSliderSection = (): JSX.Element => {
  return (
    <div className="relative w-full min-h-[962px] h-auto bg-[#040406] overflow-hidden xl:overflow-visible py-8 md:py-12 lg:py-16 xl:h-[962px]">
      <div className="flex flex-col w-full max-w-[1280px] h-auto xl:h-[642px] gap-8 md:gap-10 lg:gap-12 items-center mx-auto px-4 md:px-6 lg:px-8">
        <TextFade direction="up" className="flex flex-col w-full max-w-[807px] items-center gap-4 md:gap-5 lg:gap-6 relative">
          <h2 className="w-full max-w-[595px] [text-shadow:4px_4px_20px_#b2862d66] [font-family:'Test_Domaine_Display_Condensed-Bold',Helvetica] font-bold text-white text-[28px] sm:text-[32px] md:text-[38px] lg:text-[42px] xl:text-[46px] text-center tracking-[0.46px] leading-tight md:leading-[51.4px] px-4">
            Real words real impact
          </h2>
          <div className="w-full max-w-[618px] h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
          <p className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base sm:text-lg md:text-xl text-center tracking-[0] leading-6 md:leading-7 px-4">
            See what businesses are achieving with Clutched Bank.
          </p>
        </TextFade>

        <div className="flex items-center justify-center w-full gap-8" data-aos="fade-up" data-aos-duration="1200">

            <Slider cards={testimonials} />

        </div>
      </div>
    </div>
  );
};
