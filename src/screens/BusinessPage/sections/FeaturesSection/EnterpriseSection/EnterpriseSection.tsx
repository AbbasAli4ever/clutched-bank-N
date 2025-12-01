"use client";
import { TextFade } from "@/components/animation/TextFade";
import { Card, CardContent } from "@/components/ui/card";
import Lottie from "lottie-react";
import React, { useEffect, useRef } from "react";
import AIPower from "../../../../../../public/Animations/AIPower.json";
import gsap from "gsap";

export const EnterpriseSection = (): JSX.Element => {
  const cardsRef = useRef<HTMLDivElement>(null);
  const avatarRefsPerCard = useRef<(HTMLDivElement | null)[][]>([]);
  const plusFiveRefs = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);
  const enterpriseIcons = [
    { src: "/BusinessSection/database.png", alt: "Cloud upload" },
    { src: "/BusinessSection/balloonheart.png", alt: "Database" },
    { src: "/BusinessSection/cart.png", alt: "Cart" },
    { src: "/BusinessSection/chartbar.png", alt: "Tag" },
    { src: "/BusinessSection/sendemail.png", alt: "Analytics" },
    { src: "/BusinessSection/cloud.png", alt: "Chat with heart" },
  ];

  const avatars = [
    { src: "/FeatureSection/avatar.png", alt: "Avatar" },
    { src: "/FeatureSection/avatar-1.png", alt: "Avatar" },
    { src: "/FeatureSection/avatar-2.png", alt: "Avatar" },
    { src: "/FeatureSection/avatar-3.png", alt: "Avatar" },
    { src: "/FeatureSection/avatar-4.png", alt: "Avatar" },
  ];

  const transactionCards = [
    {
      recipient: "Jenny Wilson",
      initials: "JW",
      amount: "USD 20k",
      image: "/FeatureSection/rectangle-34624554.png",
    },
    {
      recipient: "Robert Fox",
      initials: "RF",
      amount: "USD 15k",
      image: "/FeatureSection/rectangle-34624554.png",
    },
    {
      recipient: "Sarah Miller",
      initials: "SM",
      amount: "USD 30k",
      image: "/FeatureSection/rectangle-34624554.png",
    },
    {
      recipient: "David Chen",
      initials: "DC",
      amount: "USD 25k",
      image: "/FeatureSection/rectangle-34624554.png",
    },
  ];

  const animateAvatarsForCard = (cardIndex: number) => {
    const avatarsForCard = avatarRefsPerCard.current[cardIndex] || [];
    const plusRef = plusFiveRefs.current[cardIndex];
    const avatarWidth = 43;
    const overlap = 15;

    avatarsForCard.forEach((avatar, idx) => {
      if (!avatar) return;
      const finalLeft = idx * (avatarWidth - overlap);
      gsap.set(avatar, { left: 0 });
      gsap.fromTo(
        avatar,
        { left: 0 },
        {
          left: finalLeft,
          duration: 0.6,
          delay: idx * 0.08,
          ease: "power2.out",
        }
      );
    });

    if (plusRef) {
      const finalLeft = avatarsForCard.length * (avatarWidth - overlap);
      gsap.set(plusRef, { left: 0 });
      gsap.fromTo(
        plusRef,
        { left: 0 },
        {
          left: finalLeft,
          duration: 0.6,
          delay: avatarsForCard.length * 0.08,
          ease: "power2.out",
        }
      );
    }
  };

  useEffect(() => {
    if (!cardsRef.current) return;

    const cards = Array.from(
      cardsRef.current.querySelectorAll(".transaction-card")
    );
    const totalCards = cards.length;
    const visibleCards = 3; // Only show 3 cards at a time

    // Initial setup - only first 3 cards visible
    gsap.set(cards, {
      y: (i) => (i < visibleCards ? i * -30 : 200), // Hide 4th card off screen
      opacity: (i) => (i < visibleCards ? 1 - i * 0.25 : 0),
      scale: (i) => (i < visibleCards ? 1 - i * 0.15 : 0.95),
      zIndex: (i) => (i < visibleCards ? totalCards - i : 0),
    });

    // Animation timeline
    const animateCards = () => {
      const tl = gsap.timeline({
        repeat: -1,
      });

      for (let step = 0; step < totalCards; step++) {
        const label = `step${step}`;
        const nextActiveCardIndex = (step + 1) % totalCards;

        // Animate each card
        cards.forEach((card, i) => {
          const currentPos = (i - step + totalCards) % totalCards;

          if (currentPos === 0) {
            // This is the active card - slide it DOWN (positive Y)
            tl.to(
              card,
              {
                y: 200, // Slide down off screen
                opacity: 0,
                scale: 0.95,
                zIndex: 0,
                duration: 0.8,
                ease: "power2.inOut",
              },
              label
            );

            // Then reset it to position 3 (hidden, waiting)
            tl.set(
              card,
              {
                y: 200,
                opacity: 0,
                scale: 0.95,
                zIndex: 0,
              },
              `${label}+=0.8`
            );
          } else if (currentPos < visibleCards) {
            // Visible cards (positions 1 and 2) - slide UP
            tl.to(
              card,
              {
                y: (currentPos - 1) * -30,
                opacity: 1 - (currentPos - 1) * 0.25,
                scale: 1 - (currentPos - 1) * 0.15,
                zIndex: totalCards - (currentPos - 1),
                duration: 0.8,
                ease: "power2.inOut",
              },
              label
            );
          } else if (currentPos === visibleCards) {
            // Card entering from hidden state to position 2 (back of visible stack)
            tl.to(
              card,
              {
                y: (visibleCards - 1) * -30,
                opacity: 1 - (visibleCards - 1) * 0.25,
                scale: 1 - (visibleCards - 1) * 0.15,
                zIndex: totalCards - (visibleCards - 1),
                duration: 0.8,
                ease: "power2.inOut",
              },
              label
            );
          }
        });

        // Add delay before next animation (2 seconds pause)
        tl.to({}, { duration: 2 }, `${label}+=0.8`);
        tl.add(
          () => animateAvatarsForCard(nextActiveCardIndex),
          `${label}+=0.8`
        );
      }

      return tl;
    };

    const animation = animateCards();

    return () => {
      animation.kill();
    };
  }, []);

  useEffect(() => {
    // Kick off initial avatar animation for the first card on mount.
    animateAvatarsForCard(0);
  }, []);

  return (
    <div
      ref={sectionRef}
      className="flex flex-col w-full max-w-[1400px] mx-auto items-start gap-[46px] px-20 py-40 relative rounded-[28px] overflow-hidden"
    >
      <div className="relative flex flex-col items-center w-full gap-6">
        <h2 className="flex items-center justify-center w-full max-w-[618px] [text-shadow:4px_4px_20px_#b2862d66] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'Test_Domaine_Display_Condensed-Bold',Helvetica] text-transparent text-[46px] text-center tracking-[0.92px] relative mt-[-1.00px] font-bold leading-[51.4px]">
          Enterprise Features Without Enterprise Complexity
        </h2>

        <img
          className="relative w-full max-w-[618px] h-0.5"
          alt="Line stroke"
          src="/line-9--stroke-.svg"
        />

        <p className="relative flex items-center justify-center w-full max-w-[566px] font-p1 font-[number:var(--p1-font-weight)] text-c-4c-4c-4 text-[length:var(--p1-font-size)] text-center tracking-[var(--p1-letter-spacing)] leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)]">
          Power when you need it. Simplicity when you don&#39;t.
        </p>
      </div>

      <div className="relative flex flex-col items-start w-full gap-8">
        <div className="relative flex flex-col items-start w-full gap-8 md:flex-row md:items-center">
          <div className="card-moving-border rounded-[30px] speed-normal p-[1px] relative w-[90vw] sm:w-[350px] md:w-[330px] lg:w-[50%]">
            <Card className="w-full h-[453px] border-0 rounded-[30px] relative z-10 bg-black">
              <CardContent className="relative w-full h-full p-0 rounded-[30px]">
                <div className="top-2.5 left-2.5 w-[85px] h-[70px] opacity-50 absolute flex rounded-[30px] overflow-hidden">
                  <div className="mt-[-169.0px] w-[122.88px] h-[655.23px] ml-[162.1px] bg-[#e8f4ff] rotate-[-61.76deg] blur-[58.55px]" />
                </div>
                <div className="h-[453px] flex flex-col gap-[0.2px] rounded-[30px] overflow-hidden shadow-[inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(95,55,17,0.01)_0%,rgba(135,85,36,0.01)_23%,rgba(172,124,62,0.01)_50%,rgba(204,171,99,0.01)_80%,rgba(229,204,124,0.01)_100%)] absolute top-0 left-0 w-full">
                  <div className="h-[300px] flex items-center justify-center relative mt-[-0.2px] rounded-[30px] overflow-hidden">
                    <img
                      className="absolute top-px left-0 w-full h-[188px] rounded-l-[30px]"
                      alt="Mask group"
                      src="/mask-group.png"
                      loading="lazy"
                    />

                    <img
                      src="/BusinessSection/App.png"
                      alt="Clutched app preview"
                      className="relative z-10 object-contain w-full h-full px-6"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute bottom-5 flex mr-[0.3px] flex-1 max-h-[185px] flex-col w-full items-start gap-6 pt-0 pb-6 px-6">
                    <TextFade
                      direction="up"
                      className="flex flex-col items-start self-stretch w-full gap-2"
                    >
                      <h3 className="self-stretch [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-xl sm:text-2xl tracking-[0] leading-[31.2px]">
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
          <div className="card-moving-border rounded-[30px] speed-normal p-[1px] relative w-[90vw] sm:w-[350px] md:w-[330px] lg:w-[50%]">
            <Card className="w-full h-[453px] border-0 rounded-[30px] relative z-10 bg-black">
              <CardContent className="relative w-full h-full p-0 rounded-[30px]">
                <div className="top-2.5 left-2.5 w-[85px] h-[70px] opacity-50 absolute flex rounded-[30px] overflow-hidden">
                  <div className="mt-[-169.0px] w-[122.88px] h-[655.23px] ml-[162.1px] bg-[#e8f4ff] rotate-[-61.76deg] blur-[58.55px]" />
                </div>
                <div className="h-[453px] flex flex-col gap-[0.2px] rounded-[30px] overflow-hidden shadow-[inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(95,55,17,0.01)_0%,rgba(135,85,36,0.01)_23%,rgba(172,124,62,0.01)_50%,rgba(204,171,99,0.01)_80%,rgba(229,204,124,0.01)_100%)] absolute top-0 left-0 w-full">
                  <div className="h-[304px] flex flex-col items-center justify-center relative mt-[-0.2px] rounded-[30px] overflow-hidden">
                    <div className="relative flex gap-4 pt-4">
                      {enterpriseIcons.map((icon) => (
                        <div
                          key={icon.src}
                          className="w-14 h-14 p-[1px] rounded-full bg-gradient-to-b from-white/90 to-white/0"
                        >
                          <div className="flex items-center justify-center w-full h-full bg-black rounded-full">
                            <img
                              src={icon.src}
                              alt={icon.alt}
                              className="object-contain w-8 h-8"
                              loading="lazy"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <img
                      src="/BusinessSection/22.png"
                      alt="Placeholder image"
                      className="relative z-10 object-contain w-[70%] h-full px-6"
                      loading="lazy"
                    />
                    <div className="w-full  flex-col max-w-[260px] rounded-2xl bg-[#4c4c4c] backdrop-blur-md border border-white/10 px-8 py-6 flex items-center justify-center gap-5 shadow-[0_10px_40px_rgba(0,0,0,0.35)]">
                      <div className="flex gap-3 mx-auto">
                        <img
                          src="/BusinessSection/Navigation.png"
                          alt="Magic wand"
                          className="w-6 h-6"
                          loading="lazy"
                        />
                        <span className="text-lg font-semibold text-white">
                          API Access
                        </span>
                      </div>
                      <div className="">
                        <p className="text-zinc-300 text-sm leading-[18px] text-center">
                          Access powerful APIs to seamlessly integrate with your
                          favorite platforms.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-5 flex mr-[0.3px] flex-1 max-h-[185px] flex-col w-full items-start gap-6 pt-0 pb-6 px-6">
                    <TextFade
                      direction="up"
                      className="flex flex-col items-start self-stretch w-full gap-2"
                    >
                      <h3 className="self-stretch [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-xl sm:text-2xl tracking-[0] leading-[31.2px]">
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
        </div>

        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-3">
          {/* 3rd Card */}
          <div className="card-moving-border rounded-[30px] speed-normal p-[1px] relative w-[90vw] sm:w-[350px] md:w-[330px] lg:w-[405.33px]">
            <Card className="w-full h-[453px] border-0 rounded-[30px] relative z-10 bg-black">
              <CardContent className="relative w-full h-full p-0 rounded-[30px]">
                <div className="top-2.5 left-2.5 w-[85px] h-[70px] opacity-50 absolute flex rounded-[30px] overflow-hidden">
                  <div className="mt-[-169.0px] w-[122.88px] h-[655.23px] ml-[162.1px] bg-[#e8f4ff] rotate-[-61.76deg] blur-[58.55px]" />
                </div>
                <div className="h-[453px] flex flex-col-reverse gap-[0.2px] rounded-[30px] overflow-hidden shadow-[inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(95,55,17,0.01)_0%,rgba(135,85,36,0.01)_23%,rgba(172,124,62,0.01)_50%,rgba(204,171,99,0.01)_80%,rgba(229,204,124,0.01)_100%)] absolute top-0 left-0 w-full">
                  <img
                    className="absolute bottom-px left-0 w-full h-[188px] rounded-l-[30px]"
                    alt="Mask group"
                    src="/BusinessSection/DotsMask.png"
                    loading="lazy"
                  />
                  <div className="h-[254px] flex items-center justify-center relative mt-[-0.2px] rounded-[30px] overflow-hidden">
                    <img
                      src="/BusinessSection/23.png"
                      alt="Placeholder image"
                      className="relative z-10 object-contain w-[70%] h-full"
                      loading="lazy"
                    />
                    <div className="absolute z-20 flex items-center justify-center gap-4 bottom-10">
                      {[
                        {
                          id: 0,
                          src: "/BusinessSection/zoho.png",
                          alt: "Zoho",
                        },
                        {
                          id: 1,
                          src: "/BusinessSection/netsuite.png",
                          alt: "NetSuite",
                        },
                        {
                          id: 2,
                          src: "/BusinessSection/xero.png",
                          alt: "Xero",
                        },
                        {
                          id: 3,
                          src: "/BusinessSection/netsuite.png",
                          alt: "QuickBooks",
                        },
                        {
                          id: 4,
                          src: "/BusinessSection/zoho.png",
                          alt: "Sage",
                        },
                      ].map((logo) => (
                        <img
                          key={logo.id}
                          src={logo.src}
                          alt={logo.alt}
                          className="object-cover w-12 h-12"
                          loading="lazy"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex mr-[0.3px] flex-1 max-h-[185px] flex-col w-full items-start gap-6 pt-6 px-6">
                    <TextFade
                      direction="up"
                      className="flex flex-col items-start self-stretch w-full gap-2"
                    >
                      <h3 className="self-stretch [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-xl sm:text-2xl tracking-[0] leading-[31.2px]">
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
          <div className="card-moving-border rounded-[30px] speed-normal p-[1px] relative w-[90vw] sm:w-[350px] md:w-[330px] lg:w-[405.33px]">
            <Card className="w-full h-[453px] border-0 rounded-[30px] relative z-10 bg-black">
              <CardContent className="relative w-full h-full p-0 rounded-[30px]">
                <div className="top-2.5 left-2.5 w-[85px] h-[70px] opacity-50 absolute flex rounded-[30px] overflow-hidden">
                  <div className="mt-[-169.0px] w-[122.88px] h-[655.23px] ml-[162.1px] bg-[#e8f4ff] rotate-[-61.76deg] blur-[58.55px]" />
                </div>
                <div className="h-[453px] flex flex-col gap-[0.2px] rounded-[30px] overflow-hidden shadow-[inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(95,55,17,0.01)_0%,rgba(135,85,36,0.01)_23%,rgba(172,124,62,0.01)_50%,rgba(204,171,99,0.01)_80%,rgba(229,204,124,0.01)_100%)] absolute top-0 left-0 w-full">
                  <div className="h-[254px] flex flex-col items-center justify-center relative mt-[-0.2px] rounded-[30px] overflow-hidden">
                    <div
                      ref={cardsRef}
                      className="relative w-[90%] mt-10 h-full flex items-center justify-center"
                    >
                      {transactionCards.map((transaction, index) => (
                        <Card
                          key={index}
                          className="transaction-card absolute justify-center w-[90%] sm:w-[80%] bg-[#4c4c4c] opacity-70 rounded-[16px] flex flex-col items-center gap-1.5 px-4 py-6"
                        >
                          <CardContent className="flex flex-col w-full gap-4 p-0">
                            <div className="inline-flex items-center w-full justify-center gap-[6px] ml-2">
                              <img
                                className="relative w-[48px] h-[48px] rounded-full object-cover"
                                alt="Profile"
                                src={transaction.image}
                              />
                              <img
                                className="relative w-[34px] h-[34px]"
                                alt="Arrow forward"
                                src="/FeatureSection/arrow-forward.svg"
                              />
                              <div className="flex items-center justify-center gap-2">
                                <div
                                  className="relative h-[43px]"
                                  style={{ width: "199px" }}
                                >
                                  {(() => {
                                    avatarRefsPerCard.current[index] =
                                      avatarRefsPerCard.current[index] || [];
                                    return avatars.map(
                                      (avatar, avatarIndex) => (
                                        <div
                                          key={avatarIndex}
                                          ref={(el) => {
                                            if (
                                              !avatarRefsPerCard.current[index]
                                            ) {
                                              avatarRefsPerCard.current[index] =
                                                [];
                                            }
                                            avatarRefsPerCard.current[index][
                                              avatarIndex
                                            ] = el;
                                          }}
                                          className="absolute w-[38px] h-[38px] mt-[-1.50px] mb-[-1.50px] rounded-[200px] border-[1.5px] border-solid border-white"
                                          style={{
                                            background: `url(${avatar.src}) 50% 50% / cover`,
                                            left: 0,
                                          }}
                                        />
                                      )
                                    );
                                  })()}

                                  <div
                                    ref={(el) => {
                                      plusFiveRefs.current[index] = el;
                                    }}
                                    className="absolute w-[38px] h-[38px] mt-[-2.00px] mb-[-2.00px] bg-gray-100 rounded-[200px] border-2 border-solid border-white"
                                    style={{ left: 0 }}
                                  >
                                    <div className="absolute top-[calc(50.00%_-_14px)] left-[calc(50.00%_-_22px)] w-10 font-text-md-medium font-[number:var(--text-md-medium-font-weight)] text-gray-600 text-[length:var(--text-md-medium-font-size)] text-center tracking-[var(--text-md-medium-letter-spacing)] leading-[var(--text-md-medium-line-height)] [font-style:var(--text-md-medium-font-style)]">
                                      +5
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex flex-col items-center w-full gap-1">
                              <div className="relative text-white flex items-center justify-center self-stretch [font-family:'SF_Pro-Regular',Helvetica] font-normal text-sm text-center tracking-[0] leading-[16px]">
                                You sent {transaction.recipient}
                              </div>
                              <div className="relative text-[20px] text-white flex items-center justify-center self-stretch font-semibold text-center tracking-[var(--card-h2-letter-spacing)] leading-[26px] [font-style:var(--card-h2-font-style)]">
                                {transaction.amount}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                  <div className="flex mr-[0.3px] flex-1 max-h-[185px] flex-col w-full items-start gap-6 pt-0 pb-6 px-6">
                    <div className="w-[80%] mx-auto h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
                    <TextFade
                      direction="up"
                      className="flex flex-col items-start self-stretch w-full gap-2"
                    >
                      <h3 className="self-stretch [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-xl sm:text-2xl tracking-[0] leading-[31.2px]">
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
          <div className="card-moving-border rounded-[30px] speed-normal p-[1px] relative w-[90vw] sm:w-[350px] md:w-[330px] lg:w-[405.33px]">
            <Card className="w-full h-[453px] border-0 rounded-[30px] relative z-10 bg-black">
              <CardContent className="relative w-full h-full p-0 rounded-[30px]">
                <div className="top-2.5 left-2.5 w-[85px] h-[70px] opacity-50 absolute flex rounded-[30px] overflow-hidden">
                  <div className="mt-[-169.0px] w-[122.88px] h-[655.23px] ml-[162.1px] bg-[#e8f4ff] rotate-[-61.76deg] blur-[58.55px]" />
                </div>
                <div className="h-[453px] flex flex-col gap-[0.2px] rounded-[30px] overflow-hidden shadow-[inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(95,55,17,0.01)_0%,rgba(135,85,36,0.01)_23%,rgba(172,124,62,0.01)_50%,rgba(204,171,99,0.01)_80%,rgba(229,204,124,0.01)_100%)] absolute top-0 left-0 w-full">
                  <div className="h-[254px] flex items-center justify-center relative mt-[-0.2px] rounded-[30px] overflow-hidden">
                    <img
                      className="absolute top-px left-0 w-full h-[188px] rounded-l-[30px]"
                      alt="Mask group"
                      src="/mask-group.png"
                      loading="lazy"
                    />
                    <div className="absolute top-[calc(50.00%_-_49px)] left-[calc(50.00%_-_48px)] w-[98px] h-[98px] bg-[#eabeff4c] rounded-[30px] blur-[21px]" />
                    {/* Animation */}
                    <Lottie
                      animationData={AIPower}
                      loop={true}
                      autoplay={true}
                      className="w-full"
                    />
                  </div>
                  <div className="flex mr-[0.3px] flex-1 max-h-[185px] flex-col w-full items-start gap-6 pt-0 pb-6 px-6">
                    <div className="w-[80%] mx-auto h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
                    <TextFade
                      direction="up"
                      className="flex flex-col items-start self-stretch w-full gap-2"
                    >
                      <h3 className="self-stretch [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-xl sm:text-2xl tracking-[0] leading-[31.2px]">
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
        </div>
      </div>
    </div>
  );
};
