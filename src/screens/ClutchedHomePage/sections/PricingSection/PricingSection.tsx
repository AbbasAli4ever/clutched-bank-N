import React, { useLayoutEffect, useRef } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { gsap } from "gsap";
import { TextFade } from "@/components/animation/TextFade";

const pricingFeaturesFree = [
  "Multi-currency accounts (30+ currencies)",
  "Basic Support",
  "Basic AI assistant",
  "500 virtual cards",
  "0% cashback",
  "Standard support",
];

const pricingFeaturesPremium = [
  "No Discount",
  "Basic Support",
  "Ads Banner Free",
  "Design Style",
  "Component Library",
  "All limited links",
];

export const PricingSection = (): JSX.Element => {
  const blurRef = useRef(null);

  useLayoutEffect(() => {
    const blurElement = blurRef.current;

    if (blurElement) {
      gsap.to(blurElement, {
        scale: 1.5,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    }
  }, []);

  return (
    <div className="relative w-full h-auto min-h-[800px] sm:min-h-[900px] md:min-h-[1000px] xl:h-[1215px] overflow-hidden flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 py-16 sm:py-20 md:py-24 xl:py-0">
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[80%] max-w-[974px] h-[400px] sm:h-[600px] md:h-[913px] opacity-70">
        <div
          ref={blurRef}
          className="absolute left-[20%] top-[30%] w-[70%] h-[70%] bg-[#d9b469] rounded-full blur-[80px] opacity-20"
        ></div>
      </div>

      <TextFade direction="up" className="relative z-10 flex flex-col items-center justify-center w-full gap-4 mb-8 xl:absolute sm:gap-6 sm:mb-10 md:mb-12 xl:mb-0 xl:top-16">
        <h2 className="[text-shadow:4px_4px_20px_#b2862d66] [font-family:'Test_Domaine_Display_Condensed-Bold',Helvetica] font-bold text-white text-[28px] sm:text-[36px] md:text-[42px] xl:text-[46px] text-center tracking-[0.46px] leading-[1.2] px-4">
          See the Price Love the Features Built
          <br />
          for Your Business
        </h2>
        <div className="w-[90%] sm:w-[80%] md:w-[618px] h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
        <p className="text-c-4c-4c-4 text-base sm:text-lg md:text-xl text-center leading-7 [font-family:'SF_Pro-Regular',Helvetica] font-normal tracking-[0] px-4">
          Start free, upgrade as you grow. No hidden fees.
        </p>
      </TextFade>

      <TextFade direction="up">
        <div
          className="font-bebas-neue absolute top-32 sm:top-40 md:top-48 xl:top-52 opacity-10 font-bold text-[80px] sm:text-[150px] md:text-[250px] xl:text-[404.9px] tracking-[5px] sm:tracking-[8px] xl:tracking-[10px] leading-[1.2] xl:leading-[364.4px] whitespace-nowrap bg-clip-text text-transparent bg-[linear-gradient(to_bottom,rgba(255,255,255,0.5)_5%,rgba(255,255,255,0)_70%)]"
        >
          PRICING PLAN
        </div>
      </TextFade>

      <div className="relative xl:absolute flex flex-col md:flex-row gap-6 md:gap-8 items-center justify-center w-full max-w-[400px] md:max-w-none xl:top-[calc(50.00%_-_230px)] xl:left-[calc(50.00%_-_382px)] xl:w-[764px] xl:h-[705px] z-10">
        {/* Premium Card Background */}
        <div className="hidden xl:block absolute top-7 left-[394px] w-[370px] h-[639px] rounded-[30px] overflow-hidden" data-aos="zoom-in" data-aos-duration="1200" data-aos-delay="200">
          <div className="absolute top-0 left-0 w-[370px] h-[657px] rounded-[20px] border-[none] shadow-[inset_0px_4px_6px_#ffffff99] bg-[linear-gradient(229deg,rgba(158,109,56,1)_15%,rgba(233,184,110,1)_50%,rgba(157,105,51,1)_86%,rgba(104,62,35,1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[20px] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none" />
        </div>

        {/* Most Popular Badge */}
        <div className="hidden xl:block absolute top-0 left-[495px] w-[171px] h-[55px] rounded-[60px] shadow-[20px_20px_55px_#0000004c]">
          <div className="absolute w-[98.83%] top-0 left-0 h-[55px] rounded-[60px] border-[none] bg-[linear-gradient(116deg,rgba(80,44,12,1)_0%,rgba(163,106,51,1)_47%,rgba(238,217,136,1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-2 before:rounded-[60px] before:[background:linear-gradient(357deg,rgba(255,255,255,0.1)_14%,rgba(255,255,255,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none" />
          <div className="absolute w-[77.83%] top-3.5 left-[10.50%] h-7 flex items-center justify-center [font-family:'SF_Pro-Medium',Helvetica] font-medium text-[#f9f4db] text-sm text-center tracking-[-0.50px] leading-5">
            MOST POPULAR
          </div>
        </div>

        {/* Free Card */}
        <Card className="relative xl:absolute w-full md:w-[350px] xl:w-[370px] h-auto xl:h-[657px] md:top-12 xl:left-0 bg-[#1c150f] rounded-[30px] border border-solid border-[#e9dbf90d] backdrop-blur-[75px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(75px)_brightness(100%)] order-1 md:order-1" data-aos="zoom-in" data-aos-duration="1200">
          <CardContent className="flex flex-col w-full xl:w-[304px] items-start gap-6 p-6 sm:p-8 xl:p-0 xl:absolute xl:top-[61px] xl:left-10">
            <TextFade direction="up" className="relative w-[133px] h-[78px]">
              <div className="w-[44.36%] text-[#f9f4db] absolute top-[26px] left-0 h-[52px] flex items-center justify-center [font-family:'SF_Pro-Medium',Helvetica] font-medium text-5xl tracking-[-0.96px] leading-[52px] whitespace-nowrap">
                $0
              </div>
              <div className="absolute w-[45.11%] top-11 left-[50.38%] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-[#f9f4db] text-lg tracking-[0] leading-7 whitespace-nowrap">
                /month
              </div>
              <div className="absolute top-0 left-0.5 h-5 flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold text-[#f9f4db] text-base tracking-[-0.50px] leading-5 whitespace-nowrap">
                Free
              </div>
            </TextFade>

            <TextFade direction="up">
              <p className="w-full xl:w-72 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-[#f9f4db] text-sm tracking-[0] leading-[normal]">
                Full-featured banking essentials with no strings attached.
              </p>
            </TextFade>

            <Button
              variant="ghost"
              className="h-auto w-full px-4 py-3 rounded-[888px] bg-[#1c150f] border border-white"
            >
              <span className="text-[#f9f4db] text-lg leading-[normal] whitespace-nowrap [font-family:'SF_Pro-Regular',Helvetica] font-normal tracking-[0]">
                Start Free
              </span>
            </Button>

            <img
              className="self-stretch object-cover w-full h-px"
              alt="Line"
              src="/line-1.svg"
            />

            <TextFade direction="up" className="flex flex-col items-start w-full gap-6">
              {pricingFeaturesFree.map((feature, index) => (
                <div
                  key={index}
                  className={`flex gap-2 ${
                    index === 0 ? "w-full" : "w-full xl:w-[207px]"
                  } h-[21px]`}
                >
                  <img
                    className="w-5 h-5 "
                    alt="Check circle"
                    src={`/check-circle-1-${index + 6}.png`}
                  />
                  <div
                    className={`[font-family:'SF_Pro-Regular',Helvetica] font-normal text-[#f9f4db] text-sm leading-[22px]`}
                  >
                    {feature}
                  </div>
                </div>
              ))}
            </TextFade>
          </CardContent>
        </Card>

        {/* Premium Card */}
        <div className="relative w-full md:w-[350px] xl:w-[370px] h-auto xl:h-[499px] xl:absolute xl:top-[90px] xl:left-[434px] order-2 md:order-2" data-aos="zoom-in" data-aos-duration="1200" data-aos-delay="200">
          {/* Mobile/Tablet Badge */}
          <TextFade direction="up">
          <div className="flex justify-center -mb-4 xl:mb-4 xl:hidden">
            <div className="relative w-[171px] h-[55px] rounded-[60px] shadow-[20px_20px_55px_#0000004c]">
              <div className="absolute w-[98.83%] top-0 left-0 h-[55px] rounded-[60px] border-[none] bg-[linear-gradient(116deg,rgba(80,44,12,1)_0%,rgba(163,106,51,1)_47%,rgba(238,217,136,1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-2 before:rounded-[60px] before:[background:linear-gradient(357deg,rgba(255,255,255,0.1)_14%,rgba(255,255,255,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none" />
              <div className="absolute w-[77.83%] top-3.5 left-[10.50%] h-7 flex items-center justify-center [font-family:'SF_Pro-Medium',Helvetica] font-medium text-[#f9f4db] text-sm text-center tracking-[-0.50px] leading-5">
                MOST POPULAR
              </div>
            </div>
          </div>
          </TextFade>

          <div className="flex w-full xl:w-[290px] h-auto xl:h-[499px] flex-col items-start gap-6 rounded-[30px] bg-[linear-gradient(229deg,rgba(158,109,56,1)_15%,rgba(233,184,110,1)_50%,rgba(157,105,51,1)_86%,rgba(104,62,35,1)_100%)] p-6 sm:p-8 xl:p-0 xl:bg-none">
            <TextFade direction="up" className="relative w-[129px] h-[78px]">
              <div className="w-[46.51%] [text-shadow:5px_4px_50px_#000000] text-white absolute top-[26px] left-0 h-[52px] flex items-center justify-center [font-family:'SF_Pro-Medium',Helvetica] font-medium text-5xl tracking-[-0.96px] leading-[52px] whitespace-nowrap">
                $9
              </div>
              <div className="absolute w-[46.51%] top-11 left-[48.84%] [text-shadow:5px_4px_50px_#000000] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-lg tracking-[0] leading-7 whitespace-nowrap">
                /month
              </div>
              <div className="absolute top-0 left-0.5 h-5 flex items-center justify-center [font-family:'Inter',Helvetica] font-semibold text-white text-base tracking-[-0.50px] leading-5 whitespace-nowrap">
                Premium
              </div>
            </TextFade>

            <TextFade direction="up">
              <p className="w-full xl:w-72 font-medium text-black text-sm tracking-[0] leading-[normal]">
                Scale your business with advanced capabilities.
              </p>
            </TextFade>

            <Button className="h-auto w-full px-4 py-3 rounded-[888px] border-[none] shadow-[-5px_5px_55px_#00000040,0px_4px_4px_#0000001a] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[888px] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
              <span className="relative [font-family:'SF_Pro-Regular',Helvetica] font-normal text-black text-lg tracking-[0] leading-[normal] whitespace-nowrap">
                Start Free
              </span>
            </Button>

            <img
              className="self-stretch object-cover w-full h-px"
              alt="Line"
              src="/line-1-1.svg"
            />

            <TextFade direction="up" className="flex flex-col w-full xl:w-[207px] items-start gap-6">
              {pricingFeaturesPremium.map((feature, index) => (
                <div
                  key={index}
                  className={`flex gap-2 ${
                    index === 0 ? "w-full" : "w-full xl:w-[207px]"
                  } h-[21px]`}
                >
                  <img
                    className="w-5 h-5 top-px"
                    alt="Check circle"
                    src={`/check-circle-1-1.png`}
                  />
                  <div
                    className={`[font-family:'SF_Pro-Regular',Helvetica] font-normal text-[#f9f4db] text-sm leading-[22px]`}
                  >
                    {feature}
                  </div>
                </div>
              ))}
            </TextFade>
          </div>
        </div>
      </div>
    </div>
  );
};
