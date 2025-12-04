import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import NumberFlow from "@number-flow/react";
import { TextFade } from "@/components/animation/TextFade";

export const StatsCardsSection = (): JSX.Element => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.7 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);
  return (
    <div
      ref={sectionRef}
      className="flex mt-0 xl:mt-[120px] flex-col lg:flex-row items-start gap-6 md:gap-8 px-4 sm:px-6 md:px-8 lg:px-6 py-10 sm:py-20 md:py-32 xl:py-40 w-full max-w-[1280px]"
    >
      <div className="flex flex-col w-full lg:w-[409.33px] items-start gap-6 md:gap-8">
        <Card className="w-full flex flex-col items-center justify-center h-[200px] sm:h-[400px] bg-white rounded-[30px] overflow-hidden border-0" data-aos="fade-up" data-aos-duration="1200">
          <CardContent className="relative w-full h-full p-0">
            <div className="absolute top-0 left-0 w-full h-full bg-[#f1ecdb] rounded-[30px]" />
            <div className="absolute top-[-142px] left-[334px] w-[152px] h-[308px] bg-white rounded-[30px] rotate-[27.17deg] opacity-30" />
            <div className="absolute top-[226px] left-[-92px] w-[186px] h-[308px] bg-white rounded-[30px] rotate-[27.17deg] opacity-30" />
            <div className="absolute top-[-179px] left-[79px] w-[190px] h-[730px] bg-white rounded-[20px] rotate-[27.17deg] blur-[20px] opacity-30" />
            <TextFade direction="up" className="absolute flex flex-col items-center gap-3 -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
              <div className="relative font-sf-pro text-[#99632f] font-medium mb-5 sm:mb-0 text-[70px] sm:text-[100px] text-center tracking-[-1.20px] leading-[100px] whitespace-nowrap">
                <NumberFlow
                  prefix="$"
                  value={isVisible ? 3 : 0}
                  format={{ trailingZeroDisplay: "stripIfInteger" }}
                  suffix="bn+"
                />
                <div className="absolute bottom-0 sm:bottom-1 left-1/2 -translate-x-1/2 opacity-70 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-black text-xl sm:text-base text-center tracking-[0] leading-[normal] whitespace-nowrap">
                In Yearly Card Spend
              </div>
              </div>
              
            </TextFade>
          </CardContent>
        </Card>

        <div className="card-moving-border w-full rounded-[30px] speed-normal pt-[1px] px-[1px] shadow-[0px_6px_4px_-2px_#f2cca6]" data-aos="fade-up" data-aos-duration="1200" data-aos-delay="200">
          <Card className="w-full h-[200px] rounded-[30px] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(116deg,rgba(80,44,12,1)_0%,rgba(163,106,51,1)_47%,rgba(238,217,136,1)_100%)] border-0">
            <CardContent className="relative w-full h-full p-0">
              <TextFade direction="up" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3 w-[172px]">
                <div className="relative text-[#fff8c8] font-sf-pro font-medium text-[70px] sm:text-[100px] text-center tracking-[-1.20px] leading-[100px] whitespace-nowrap">
                  <NumberFlow
                    value={isVisible ? 2 : 0}
                    format={{ trailingZeroDisplay: "stripIfInteger" }}
                    suffix="%"
                  />
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-lg text-center tracking-[0] leading-[normal] whitespace-nowrap">
                  Cashback On All Spending
                </div>
                </div>
                
              </TextFade>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="w-full lg:w-[409.33px]" data-aos="zoom-in" data-aos-duration="1500">
        <div className="rounded-[36px] p-[6px] bg-[linear-gradient(to_bottom_left,#F2ECDB,#999999)]">
          <video
            className="w-full h-[500px] md:h-[500px] lg:h-[622px] rounded-[30px] object-cover"
            autoPlay
            loop
            muted
          >
            <source src="/mobile.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      <div className="flex flex-col w-full lg:w-[409.33px] items-start gap-6 md:gap-8">
        <div className="card-moving-border w-full rounded-[30px] speed-normal px-[1px] pt-[1px] pb-[0px] shadow-[0px_6px_4px_-2px_#f2cca6]" data-aos="fade-up" data-aos-duration="1200" data-aos-delay="100">
          <Card className="w-full h-[200px] rounded-[30px] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(116deg,rgba(80,44,12,1)_0%,rgba(163,106,51,1)_47%,rgba(238,217,136,1)_100%)] border-0">
            <CardContent className="relative w-full h-full p-0">
              <TextFade direction="up" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3 w-[172px]">
                <div className="relative text-[#fff8c8] font-sf-pro font-medium text-[70px] sm:text-[100px] text-center tracking-[-1.20px] leading-[100px] whitespace-nowrap">
                  <NumberFlow
                    value={isVisible ? 3 : 0}
                    format={{ trailingZeroDisplay: "stripIfInteger" }}
                    suffix="k+"
                  />
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-lg text-center tracking-[0] leading-[normal] whitespace-nowrap">
                  Happy Customers
                </div>
                </div>
                
              </TextFade>
            </CardContent>
          </Card>
        </div>

        <Card className="w-full h-[200px] sm:h-[400px] bg-[#f1ecdb] rounded-[30px] border-0" data-aos="fade-up" data-aos-duration="1200" data-aos-delay="300">
          <CardContent className="relative w-full h-full p-0">
            <img
              className="absolute left-1/2 -translate-x-1/2 bottom-0 w-[378px] h-[123px] object-cover"
              alt="Map"
              src="/map-1.png"
            />
            <TextFade direction="up" className="absolute flex flex-col items-center gap-3 -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
              <div className="relative text-[#99632f] font-sf-pro font-medium text-[70px] sm:text-[100px] text-center tracking-[-1.20px] leading-[100px] whitespace-nowrap">
                <NumberFlow
                  value={isVisible ? 180 : 0}
                  format={{ trailingZeroDisplay: "stripIfInteger" }}
                  suffix="+"
                />
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 opacity-70 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-black text-lg text-center tracking-[0] leading-[normal] whitespace-nowrap">
                Countries Supported
              </div>
              </div>
              
            </TextFade>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
