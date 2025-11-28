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
    <div className="relative w-full h-[962px] bg-[#040406] overflow-hidden">
      <div className="flex flex-col w-[1280px] h-[642px] gap-12 items-center mx-auto">
        <TextFade direction="up" className="flex flex-col w-[807px] items-center gap-6 relative">
          <h2 className="w-[595px] [text-shadow:4px_4px_20px_#b2862d66] [font-family:'Test_Domaine_Display_Condensed-Bold',Helvetica] font-bold text-white text-[46px] text-center tracking-[0.46px] leading-[51.4px]">
            Real words real impact
          </h2>
          <div className="w-[618px] h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
          <p className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-xl text-center tracking-[0] leading-7">
            See what businesses are achieving with Clutched Bank.
          </p>
        </TextFade>

        <div className="flex items-center justify-center gap-8" data-aos="fade-up" data-aos-duration="1200">

            <Slider cards={testimonials} />

        </div>
      </div>
    </div>
  );
};
