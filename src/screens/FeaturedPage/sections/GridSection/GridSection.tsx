"use client"
import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import NumberFlow from "@number-flow/react";
import gsap from "gsap";
import { TextFade } from "@/components/animation/TextFade";

const avatars = [
  { src: "/FeatureSection/avatar.png", alt: "Avatar" },
  { src: "/FeatureSection/avatar-1.png", alt: "Avatar" },
  { src: "/FeatureSection/avatar-2.png", alt: "Avatar" },
  { src: "/FeatureSection/avatar-3.png", alt: "Avatar" },
  { src: "/FeatureSection/avatar-4.png", alt: "Avatar" },
];

export const GridSection = (): JSX.Element => {

    const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const avatarRefs = useRef<(HTMLDivElement | null)[]>([]);
  const plusFiveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);

            // Animate avatars sliding from stacked (left: 0) to original overlapping positions
            avatarRefs.current.forEach((avatar, index) => {
              if (avatar) {
                // Calculate the final left position with overlap
                // Avatar width: 43px, overlap: 12px
                const avatarWidth = 43;
                const overlap = 12;
                const finalLeft = index * (avatarWidth - overlap);

                gsap.fromTo(
                  avatar,
                  {
                    left: 0,
                  },
                  {
                    left: finalLeft,
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: "power2.out",
                  }
                );
              }
            });

            // Animate the +5 div
            if (plusFiveRef.current) {
              const avatarWidth = 43;
              const overlap = 12;
              const finalLeft = avatars.length * (avatarWidth - overlap);

              gsap.fromTo(
                plusFiveRef.current,
                {
                  left: 0,
                },
                {
                  left: finalLeft,
                  duration: 0.6,
                  delay: avatars.length * 0.1,
                  ease: "power2.out",
                }
              );
            }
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
    <div  ref={sectionRef} className="inline-flex items-start w-full gap-6 px-4 py-5 sm:py-20 md:gap-8 sm:px-6 md:px-12 lg:px-16 xl:px-20 md:py-32 xl:py-40">
      <div className="flex flex-col lg:flex-row w-full max-w-[1291.67px] mx-auto items-start gap-0 sm:gap-6 md:gap-8">
        <div className="flex flex-col w-full lg:w-[409px] h-[590px] sm:h-auto lg:h-[632px] items-start gap-6 md:gap-8">
          <Card className="justify-center border border-[#424549] self-stretch w-full h-[65%] rounded-[20px] flex flex-col items-center gap-6 p-6 [background:radial-gradient(50%_50%_at_3%_0%,rgba(255,255,255,0)_0%,rgba(0,0,0,0.08)_25%,rgba(0,0,0,0.5)_100%),linear-gradient(180deg,rgba(36,36,36,1)_0%,rgba(0,0,0,0.5)_100%),linear-gradient(139deg,rgba(37,37,37,1)_0%,rgba(27,27,27,1)_51%,rgba(38,38,38,1)_93%)]" data-aos="fade-right" data-aos-duration="1200">
            <CardContent className="flex flex-col w-full gap-6 p-0">
              <div className="inline-flex items-center justify-center gap-[11.63px]">
                <img
                  className="relative w-[65.42px] h-[65.42px] rounded-[806.88px] object-cover"
                  alt="Rectangle"
                  src="/FeatureSection/rectangle-34624554.png"
                />

                <img
                  className="relative w-[34.89px] h-[34.89px]"
                  alt="Arrow forward"
                  src="/FeatureSection/arrow-forward.svg"
                />

                <div className="inline-flex h-[62.42px] items-center justify-center gap-[14.54px] p-[14.54px] bg-[#eeeed7] rounded-[806.88px]">
                  <div className="relative flex items-center justify-center w-fit mt-[-0.78px] [font-family:'SF_Pro-Medium',Helvetica] font-medium text-black text-[23.3px] tracking-[0] leading-[34.9px] whitespace-nowrap">
                    JW
                  </div>
                </div>
              </div>

              <TextFade direction="up" className="flex flex-col items-center w-full gap-2">
                <div className="relative flex items-center justify-center self-stretch mt-[-1.00px] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] opacity-70 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-transparent text-sm text-center tracking-[0] leading-[19.6px]">
                  You sent jenny Wilson
                </div>

                <div className="relative flex items-center justify-center self-stretch bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-card-h2 text-transparent text-[25px] font-semibold text-center tracking-[var(--card-h2-letter-spacing)] leading-[var(--card-h2-line-height)] [font-style:var(--card-h2-font-style)]">
                  USD 20k
                </div>
              </TextFade>

              <img
                className="relative self-stretch w-full h-0.5"
                alt="Line stroke"
                src="/FeatureSection/line-9--stroke--4.svg"
              />

              <div className="flex items-center justify-center gap-2.5 px-4 py-3 relative self-stretch w-full rounded-[888px] overflow-hidden">
                <div className="left-[-3px] bg-white absolute top-[-113px] w-[368px] h-[250px] rounded-[184px/125px]" />

                <div className="relative w-fit mt-[-1.00px] [font-family:'Plus_Jakarta_Sans',Helvetica] font-medium text-black text-lg tracking-[0] leading-[normal]">
                  View Receipt
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="card-moving-border w-full h-[150px] lg:h-[38%] rounded-[30px] speed-normal pt-[1px] px-[1px] shadow-[0px_6px_4px_-2px_#f2cca6]" data-aos="fade-right" data-aos-duration="1200" data-aos-delay="200">
          <Card className="w-full h-full rounded-[30px] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(116deg,rgba(80,44,12,1)_0%,rgba(163,106,51,1)_47%,rgba(238,217,136,1)_100%)] border-0">
            <CardContent className="relative w-full h-full p-0">
              <TextFade direction="up" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 lg:gap-1 xl:gap-3 w-[172px]">
                <div className="relative text-[#fff8c8] font-sf-pro font-medium text-[60px] lg:text-[60px] xl:text-[100px] text-center tracking-[-1.20px] leading-[60px] lg:leading-[60px] xl:leading-[100px] whitespace-nowrap">
                  <NumberFlow
                  prefix="Upto "
                    value={isVisible ? 5 : 0}
                    format={{ trailingZeroDisplay: "stripIfInteger" }}
                    suffix="%"
                  />
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-lg lg:text-xs xl:text-base text-center tracking-[0] leading-[normal] whitespace-nowrap">
                  Cashback On All Spending
                </div>
                </div>
                
              </TextFade>
            </CardContent>
          </Card>
        </div>
        </div>
<div className="rounded-[36px] p-[6px] bg-[linear-gradient(to_bottom_left,#F2ECDB,#999999)] w-full lg:w-auto" data-aos="zoom-in" data-aos-duration="1500">
        <img
          className="w-full lg:w-[400px] h-[500px] md:h-[500px] lg:h-[620px] rounded-[30px] object-cover"
          alt="Rectangle"
          src="/FeatureSection/rectangle-34624552.png"
        />
</div>

        <div className="flex flex-col w-full lg:w-[409.33px] h-auto lg:h-[632px] items-start gap-6 md:gap-8">
              <div className="card-moving-border mt-5 sm:mt-0 w-full h-[150px] lg:h-[38%] rounded-[30px] speed-normal pt-[1px] px-[1px] shadow-[0px_6px_4px_-2px_#f2cca6]" data-aos="fade-left" data-aos-duration="1200" data-aos-delay="100">
          <Card className="w-full h-full rounded-[30px] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(116deg,rgba(80,44,12,1)_0%,rgba(163,106,51,1)_47%,rgba(238,217,136,1)_100%)] border-0">
            <CardContent className="relative w-full h-full p-0">
              <TextFade direction="up" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 lg:gap-1 xl:gap-3 w-[172px]">
                <div className="relative text-[#fff8c8] font-sf-pro font-medium text-[60px] lg:text-[60px] xl:text-[100px] text-center tracking-[-1.20px] leading-[60px] lg:leading-[60px] xl:leading-[100px] whitespace-nowrap">
                  <NumberFlow

                    value={isVisible ? 3 : 0}
                    format={{ trailingZeroDisplay: "stripIfInteger" }}
                    suffix="k+"
                  />
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-xs lg:text-xs xl:text-base text-center tracking-[0] leading-[normal] whitespace-nowrap">
                  Happy Customers
                </div>
                </div>
                
              </TextFade>
            </CardContent>
          </Card>
        </div>

          <Card className="justify-center border border-[#424549] self-stretch w-full h-[400px] sm:h-[65%] rounded-[20px] flex flex-col items-center gap-6 p-6 [background:radial-gradient(50%_50%_at_3%_0%,rgba(255,255,255,0)_0%,rgba(0,0,0,0.08)_25%,rgba(0,0,0,0.5)_100%),linear-gradient(180deg,rgba(36,36,36,1)_0%,rgba(0,0,0,0.5)_100%),url(/FeatureSection/security-card-2.png)_50%_50%_/_cover,linear-gradient(139deg,rgba(37,37,37,1)_0%,rgba(27,27,27,1)_51%,rgba(38,38,38,1)_93%)]" data-aos="fade-left" data-aos-duration="1200" data-aos-delay="300">
            <CardContent className="flex flex-col w-full gap-6 p-0">
              <TextFade direction="up" className="flex flex-col items-center w-full gap-2">
                <div className="relative flex items-center justify-center self-stretch mt-[-1.00px] text-white text-[30px] sm:text-[25px] text-center tracking-[var(--card-h2-letter-spacing)] leading-[var(--card-h2-line-height)] [font-style:var(--card-h2-font-style)]">
                  Batch Payment Successful
                </div>

                <div className="relative flex flex-col items-center justify-center w-fit [font-family:'SF_Pro-Regular',Helvetica] font-normal text-transparent text-sm text-center tracking-[0] leading-[19.6px]">
                  <span className="text-[#ffffffb2]">
                    Transaction Completed:
                    <br />
                  </span>

                  <span className="[font-family:'SF_Pro-Bold',Helvetica] font-bold text-white">
                    Pay 50 contractors in 20 countries
                  </span>
                </div>
              </TextFade>

              <img
                className="relative self-stretch w-full h-0.5"
                alt="Line stroke"
                src="/FeatureSection/line-9--stroke--2.svg"
              />

              <div className="relative flex items-center justify-center self-stretch opacity-70 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-sm text-center tracking-[0] leading-[19.6px]">
                50 payments processed with one click
              </div>

              <div className="flex items-center justify-center gap-2">
                <div className="relative h-[43px]" style={{ width: '199px' }}>
                  {avatars.map((avatar, index) => (
                    <div
                      key={index}
                      ref={(el) => {
                        avatarRefs.current[index] = el;
                      }}
                      className="absolute w-[43px] h-[43px] mt-[-1.50px] mb-[-1.50px] rounded-[200px] border-[1.5px] border-solid border-white"
                      style={{
                        background: `url(${avatar.src}) 50% 50% / cover`,
                        left: 0,
                      }}
                    />
                  ))}

                  <div
                    ref={plusFiveRef}
                    className="absolute w-11 h-11 mt-[-2.00px] mb-[-2.00px] bg-gray-100 rounded-[200px] border-2 border-solid border-white"
                    style={{ left: 0 }}
                  >
                    <div className="absolute top-[calc(50.00%_-_14px)] left-[calc(50.00%_-_22px)] w-10 font-text-md-medium font-[number:var(--text-md-medium-font-weight)] text-gray-600 text-[length:var(--text-md-medium-font-size)] text-center tracking-[var(--text-md-medium-letter-spacing)] leading-[var(--text-md-medium-line-height)] [font-style:var(--text-md-medium-font-style)]">
                      +5
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
