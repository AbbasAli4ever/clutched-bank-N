"use client"
import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import gsap from "gsap";
import { TextFade } from "@/components/animation/TextFade";

const avatars = [
  { src: "/FeatureSection/avatar.png", alt: "Avatar" },
  { src: "/FeatureSection/avatar-1.png", alt: "Avatar" },
  { src: "/FeatureSection/avatar-2.png", alt: "Avatar" },
  { src: "/FeatureSection/avatar-3.png", alt: "Avatar" },
  { src: "/FeatureSection/avatar-4.png", alt: "Avatar" },
];

export const BankingSection = (): JSX.Element => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const avatarRefs1 = useRef<(HTMLDivElement | null)[]>([]);
  const plusFiveRef1 = useRef<HTMLDivElement>(null);
  const avatarRefs2 = useRef<(HTMLDivElement | null)[]>([]);
  const plusFiveRef2 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);

            // Animate first set of avatars
            avatarRefs1.current.forEach((avatar, index) => {
              if (avatar) {
                const avatarWidth = 43;
                const overlap = 12;
                const finalLeft = index * (avatarWidth - overlap);

                gsap.fromTo(
                  avatar,
                  { left: 0 },
                  {
                    left: finalLeft,
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: "power2.out",
                  }
                );
              }
            });

            if (plusFiveRef1.current) {
              const avatarWidth = 43;
              const overlap = 12;
              const finalLeft = avatars.length * (avatarWidth - overlap);

              gsap.fromTo(
                plusFiveRef1.current,
                { left: 0 },
                {
                  left: finalLeft,
                  duration: 0.6,
                  delay: avatars.length * 0.1,
                  ease: "power2.out",
                }
              );
            }

            // Animate second set of avatars
            avatarRefs2.current.forEach((avatar, index) => {
              if (avatar) {
                const avatarWidth = 43;
                const overlap = 12;
                const finalLeft = index * (avatarWidth - overlap);

                gsap.fromTo(
                  avatar,
                  { left: 0 },
                  {
                    left: finalLeft,
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: "power2.out",
                  }
                );
              }
            });

            if (plusFiveRef2.current) {
              const avatarWidth = 43;
              const overlap = 12;
              const finalLeft = avatars.length * (avatarWidth - overlap);

              gsap.fromTo(
                plusFiveRef2.current,
                { left: 0 },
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
      { threshold: 0.5 }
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
    <div ref={sectionRef} className="relative w-full py-12 overflow-hidden sm:py-20 xl:py-40 bg-app-background">
      <div className="absolute top-[calc(50.00%_-_333px)] left-[calc(50.00%_-_505px)] w-[1010px] h-[665px] hidden xl:block">
        <img
          className="absolute w-[97.45%] h-[97.57%] top-0 left-0"
          alt="Group"
          src="/FeatureSection/group.png"
        />
      </div>

      <div className="flex flex-col w-full max-w-[1280px] mx-auto items-center gap-8 sm:gap-12 px-4 sm:px-8 xl:px-20">
        <div className="flex flex-col w-full max-w-[793px] items-start gap-6">
          <TextFade direction="up" className="flex flex-col w-full gap-3">
            <div className="relative text-[#e9c986] flex items-center justify-center text-lg sm:text-xl xl:text-[26px] font-semibold self-stretch mt-[-1.00px] text-center">
              SAVE 3-5% ON EVERY INTERNATIONAL PAYMENT
            </div>

            <div className="relative flex items-center justify-center self-stretch [text-shadow:4px_4px_20px_#b2862d66] [font-family:'Test_Domaine_Display_Condensed-Bold',Helvetica] font-bold text-white text-3xl sm:text-4xl xl:text-[46px] text-center tracking-[0.92px] leading-tight xl:leading-[51.4px]">
              True Global Banking
              <br />
              Not Just Marketing Talk
            </div>
          </TextFade>
        </div>

        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:flex xl:items-start xl:justify-center sm:gap-8 xl:gap-8 xl:w-auto place-items-center lg:place-items-start">
          <div className="card-moving-border rounded-[20px] xl:rounded-[30px] speed-normal p-[1px] relative w-full max-w-[405.33] xl:w-[405.33px]" data-aos="fade-up" data-aos-duration="1200">
            <Card className="w-full h-auto min-h-[380px] xl:h-[453px] border-0 rounded-[20px] xl:rounded-[30px] relative z-10 bg-black">
              <CardContent className="relative w-full h-full p-0 rounded-[20px] xl:rounded-[30px]">
                <div className="top-2.5 left-2.5 w-[60px] h-[50px] xl:w-[85px] xl:h-[70px] opacity-50 absolute flex rounded-[20px] xl:rounded-[30px] overflow-hidden">
                  <div className="mt-[-120px] xl:mt-[-169.0px] w-[90px] xl:w-[122.88px] h-[480px] xl:h-[655.23px] ml-[120px] xl:ml-[162.1px] bg-[#e8f4ff] rotate-[-61.76deg] blur-[40px] xl:blur-[58.55px]" />
                </div>
                <div className="h-full min-h-[380px] xl:h-[453px] flex flex-col gap-[0.2px] rounded-[20px] xl:rounded-[30px] overflow-hidden shadow-[inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(95,55,17,0.01)_0%,rgba(135,85,36,0.01)_23%,rgba(172,124,62,0.01)_50%,rgba(204,171,99,0.01)_80%,rgba(229,204,124,0.01)_100%)] absolute top-0 left-0 w-full">
                  <div className="h-auto min-h-[220px] xl:h-[254px] flex flex-col items-center justify-center relative mt-[-0.2px] rounded-[20px] xl:rounded-[30px] overflow-hidden py-4 xl:py-0">
                    <Card className="justify-center mt-2 mx-auto self-stretch w-[90%] md:w-[85%] border border-[#383632] rounded-[15px] sm:rounded-[20px] flex flex-col items-center gap-2 p-4 md:p-3 xl:p-6 [background:radial-gradient(50%_50%_at_3%_0%,rgba(255,255,255,0)_0%,rgba(0,0,0,0.08)_25%,rgba(0,0,0,0.5)_100%),linear-gradient(180deg,rgba(36,36,36,1)_0%,rgba(0,0,0,0.5)_100%),url(/FeatureSection/security-card-2.png)_50%_50%_/_cover,linear-gradient(139deg,rgba(37,37,37,1)_0%,rgba(27,27,27,1)_51%,rgba(38,38,38,1)_93%)]">
                      <CardContent className="flex flex-col w-full gap-2 p-0 sm:gap-3">
                        <div className="flex flex-col items-center w-full gap-2">
                          <div className="relative flex items-center text-lg sm:text-xl xl:text-[25px] justify-center self-stretch mt-[-1.00px] font-card-h2 font-[number:var(--card-h2-font-weight)] text-white text-center tracking-[var(--card-h2-letter-spacing)] leading-[var(--card-h2-line-height)] [font-style:var(--card-h2-font-style)]">
                            Batch Payment Successful
                          </div>

                          <div className="relative flex flex-col items-center justify-center w-fit [font-family:'SF_Pro-Regular',Helvetica] font-normal text-transparent text-xs sm:text-sm text-center tracking-[0] leading-[19.6px]">
                            <span className="text-[#ffffffb2]">
                              Transaction Completed:
                              <br />
                            </span>

                            <span className="[font-family:'SF_Pro-Bold',Helvetica] font-bold text-white">
                              Pay 50 contractors in 20 countries
                            </span>
                          </div>
                        </div>

                        <img
                          className="relative self-stretch w-full h-0.5"
                          alt="Line stroke"
                          src="/FeatureSection/line-9--stroke--2.svg"
                        />

                        <div className="relative flex items-center justify-center self-stretch opacity-70 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-xs sm:text-sm text-center tracking-[0] leading-[19.6px]">
                          50 payments processed with one click
                        </div>

                        <div className="flex items-center justify-center gap-2">
                          <div className="relative h-[43px]" style={{ width: '199px' }}>
                            {avatars.map((avatar, index) => (
                              <div
                                key={index}
                                ref={(el) => {
                                  avatarRefs2.current[index] = el;
                                }}
                                className="absolute w-[43px] h-[43px] mt-[-1.50px] mb-[-1.50px] rounded-[200px] border-[1.5px] border-solid border-white"
                                style={{
                                  background: `url(${avatar.src}) 50% 50% / cover`,
                                  left: 0,
                                }}
                              />
                            ))}

                            <div
                              ref={plusFiveRef2}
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
                  <div className="flex mr-[0.3px] flex-1 max-h-[185px] flex-col w-full items-start gap-4 sm:gap-6 pt-0 pb-4 sm:pb-6 px-4 sm:px-6">
                    <div className="w-[80%] mx-auto h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
                    <TextFade direction="up" className="flex flex-col items-start self-stretch w-full gap-2">
                      <h3 className="self-stretch [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-lg sm:text-xl xl:text-2xl tracking-[0] leading-[31.2px]">
                        AI-Powered Intelligence
                      </h3>
                      <p className="self-stretch [font-family:'SF_Pro-Regular',Helvetica] font-normal text-zinc-400 text-sm sm:text-base tracking-[0] leading-6">
                        Get paid like a local in every major market. No more losing clients to "international transfer fees."
                      </p>
                    </TextFade>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="card-moving-border rounded-[20px] xl:rounded-[30px] speed-normal p-[1px] relative w-full max-w-[405.33] xl:w-[405.33px]" data-aos="fade-up" data-aos-duration="1200" data-aos-delay="200">
            <Card className="w-full h-auto min-h-[380px] xl:h-[453px] border-0 rounded-[20px] xl:rounded-[30px] relative z-10 bg-black">
              <CardContent className="relative w-full h-full p-0 rounded-[20px] xl:rounded-[30px]">
                <div className="top-2.5 left-2.5 w-[60px] h-[50px] xl:w-[85px] xl:h-[70px] opacity-50 absolute flex rounded-[20px] xl:rounded-[30px] overflow-hidden">
                  <div className="mt-[-120px] xl:mt-[-169.0px] w-[90px] xl:w-[122.88px] h-[480px] xl:h-[655.23px] ml-[120px] xl:ml-[162.1px] bg-[#e8f4ff] rotate-[-61.76deg] blur-[40px] xl:blur-[58.55px]" />
                </div>
                <div className="h-full min-h-[380px] xl:h-[453px] flex flex-col gap-[0.2px] rounded-[20px] xl:rounded-[30px] overflow-hidden shadow-[inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(95,55,17,0.01)_0%,rgba(135,85,36,0.01)_23%,rgba(172,124,62,0.01)_50%,rgba(204,171,99,0.01)_80%,rgba(229,204,124,0.01)_100%)] absolute top-0 left-0 w-full">
                  <div className="h-auto min-h-[220px] xl:h-[254px] flex flex-col items-center justify-center relative mt-[-0.2px] rounded-[20px] xl:rounded-[30px] overflow-hidden py-4 xl:py-0">
                    <Card className="justify-center mt-2 mx-auto self-stretch w-[90%] bg-[#fdf9f3] border border-[#383632] rounded-[15px] sm:rounded-[20px] flex flex-col items-center gap-2 px-4 sm:px-6 py-6 sm:py-8">
                                <CardContent className="flex flex-col w-full gap-4 p-0 sm:gap-6">
                                  <div className="inline-flex items-center justify-center gap-[8px] sm:gap-[11.63px]">

                                    <img
                                      className="relative w-[50px] h-[50px] sm:w-[65.42px] sm:h-[65.42px] rounded-[806.88px] object-cover"
                                      alt="Rectangle"
                                      src="/FeatureSection/rectangle-34624554.png"
                                    />

                                    <img
                                      className="relative w-[28px] h-[28px] sm:w-[34.89px] sm:h-[34.89px]"
                                      alt="Arrow forward"
                                      src="/FeatureSection/arrow_forward.png"
                                    />

                                    <div className="inline-flex h-[50px] sm:h-[65.42px] items-center justify-center gap-[10px] sm:gap-[14.54px] p-[10px] sm:p-[14.54px] bg-[#c4c4c3] rounded-[806.88px]">
                                      <div className="relative flex items-center justify-center w-fit mt-[-0.78px] [font-family:'SF_Pro-Medium',Helvetica] font-medium text-black text-lg sm:text-[23.3px] tracking-[0] leading-[34.9px] whitespace-nowrap">
                                        JW
                                      </div>
                                    </div>
                                  </div>

                                  <div className="flex flex-col items-center w-full gap-2">
                                    <div className="relative text-black flex items-center justify-center self-stretch mt-[-1.00px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-xs sm:text-sm text-center tracking-[0] leading-[19.6px]">
                                      You sent jenny Wilson
                                    </div>

                                    <div className="relative text-lg sm:text-xl xl:text-[25px] text-black flex items-center justify-center self-stretch font-card-h2 font-[number:var(--card-h2-font-weight)] text-center tracking-[var(--card-h2-letter-spacing)] leading-[var(--card-h2-line-height)] [font-style:var(--card-h2-font-style)]">
                                      USD 20k
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                  </div>
                  <div className="flex mr-[0.3px] flex-1 max-h-[185px] flex-col w-full items-start gap-4 sm:gap-6 pt-0 pb-4 sm:pb-6 px-4 sm:px-6">
                    <div className="w-[80%] mx-auto h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
                    <TextFade direction="up" className="flex flex-col items-start self-stretch w-full gap-2">
                      <h3 className="self-stretch [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-lg sm:text-xl xl:text-2xl tracking-[0] leading-[31.2px]">
                        AI-Powered Intelligence
                      </h3>
                      <p className="self-stretch [font-family:'SF_Pro-Regular',Helvetica] font-normal text-zinc-400 text-sm sm:text-base tracking-[0] leading-6">
                        Banking assistant powered by GPT-4 handles transactions
                        through natural language, detects fraud in real-time,
                        and provides predictive analytics.
                      </p>
                    </TextFade>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="card-moving-border rounded-[20px] xl:rounded-[30px] speed-normal p-[1px] relative w-full max-w-[405.33] xl:w-[405.33px]" data-aos="fade-up" data-aos-duration="1200" data-aos-delay="400">
            <Card className="w-full h-auto min-h-[380px] xl:h-[453px] border-0 rounded-[20px] xl:rounded-[30px] relative z-10 bg-black">
              <CardContent className="relative w-full h-full p-0 rounded-[20px] xl:rounded-[30px]">
                <div className="top-2.5 left-2.5 w-[60px] h-[50px] xl:w-[85px] xl:h-[70px] opacity-50 absolute flex rounded-[20px] xl:rounded-[30px] overflow-hidden">
                  <div className="mt-[-120px] xl:mt-[-169.0px] w-[90px] xl:w-[122.88px] h-[480px] xl:h-[655.23px] ml-[120px] xl:ml-[162.1px] bg-[#e8f4ff] rotate-[-61.76deg] blur-[40px] xl:blur-[58.55px]" />
                </div>
                <div className="h-full min-h-[380px] xl:h-[453px] flex flex-col gap-[0.2px] rounded-[20px] xl:rounded-[30px] overflow-hidden shadow-[inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(95,55,17,0.01)_0%,rgba(135,85,36,0.01)_23%,rgba(172,124,62,0.01)_50%,rgba(204,171,99,0.01)_80%,rgba(229,204,124,0.01)_100%)] absolute top-0 left-0 w-full">
                  <div className="h-auto min-h-[220px] xl:h-[254px] flex flex-col items-center justify-center relative mt-[-0.2px] rounded-[20px] xl:rounded-[30px] overflow-hidden py-4 xl:py-0">
                    <Card className="justify-center mt-2 mx-auto self-stretch w-[90%] md:w-[85%] border border-[#383632] rounded-[15px] sm:rounded-[20px] flex flex-col items-center gap-2 p-4 md:p-3 xl:p-6 [background:radial-gradient(50%_50%_at_3%_0%,rgba(255,255,255,0)_0%,rgba(0,0,0,0.08)_25%,rgba(0,0,0,0.5)_100%),linear-gradient(180deg,rgba(36,36,36,1)_0%,rgba(0,0,0,0.5)_100%),url(/FeatureSection/security-card-2.png)_50%_50%_/_cover,linear-gradient(139deg,rgba(37,37,37,1)_0%,rgba(27,27,27,1)_51%,rgba(38,38,38,1)_93%)]">
                      <CardContent className="flex flex-col w-full gap-2 p-0 sm:gap-3">
                        <div className="flex flex-col items-center w-full gap-2">
                          <div className="relative flex items-center text-lg sm:text-xl xl:text-[25px] justify-center self-stretch mt-[-1.00px] font-card-h2 font-[number:var(--card-h2-font-weight)] text-white text-center tracking-[var(--card-h2-letter-spacing)] leading-[var(--card-h2-line-height)] [font-style:var(--card-h2-font-style)]">
                            Batch Payment Successful
                          </div>

                          <div className="relative flex flex-col items-center justify-center w-fit [font-family:'SF_Pro-Regular',Helvetica] font-normal text-transparent text-xs sm:text-sm text-center tracking-[0] leading-[19.6px]">
                            <span className="text-[#ffffffb2]">
                              Transaction Completed:
                              <br />
                            </span>

                            <span className="[font-family:'SF_Pro-Bold',Helvetica] font-bold text-white">
                              Pay 50 contractors in 20 countries
                            </span>
                          </div>
                        </div>

                        <img
                          className="relative self-stretch w-full h-0.5"
                          alt="Line stroke"
                          src="/FeatureSection/line-9--stroke--2.svg"
                        />

                        <div className="relative flex items-center justify-center self-stretch opacity-70 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-xs sm:text-sm text-center tracking-[0] leading-[19.6px]">
                          50 payments processed with one click
                        </div>

                        <div className="flex items-center justify-center gap-2">
                          <div className="relative h-[43px]" style={{ width: '199px' }}>
                            {avatars.map((avatar, index) => (
                              <div
                                key={index}
                                ref={(el) => {
                                  if (index < 5) avatarRefs1.current[index] = el;
                                  else avatarRefs2.current[index - 5] = el;
                                }}
                                className="absolute w-[43px] h-[43px] mt-[-1.50px] mb-[-1.50px] rounded-[200px] border-[1.5px] border-solid border-white"
                                style={{
                                  background: `url(${avatar.src}) 50% 50% / cover`,
                                  left: 0,
                                }}
                              />
                            ))}

                            <div
                              ref={plusFiveRef1}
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
                  <div className="flex mr-[0.3px] flex-1 max-h-[185px] flex-col w-full items-start gap-4 sm:gap-6 pt-0 pb-4 sm:pb-6 px-4 sm:px-6">
                    <div className="w-[80%] mx-auto h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
                    <TextFade direction="up" className="flex flex-col items-start self-stretch w-full gap-2">
                      <h3 className="self-stretch [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-lg sm:text-xl xl:text-2xl tracking-[0] leading-[31.2px]">
                        AI-Powered Intelligence
                      </h3>
                      <p className="self-stretch [font-family:'SF_Pro-Regular',Helvetica] font-normal text-zinc-400 text-sm sm:text-base tracking-[0] leading-6">
                        Get paid like a local in every major market. No more losing clients to "international transfer fees."
                      </p>
                    </TextFade>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};
