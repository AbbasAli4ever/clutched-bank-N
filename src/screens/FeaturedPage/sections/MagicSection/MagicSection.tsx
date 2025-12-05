"use client"
import React, { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import gsap from "gsap";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import { TextFade } from "@/components/animation/TextFade";
import Lottie from "lottie-react";
import AIPower from "../../../../../public/Animations/AIPower.json"
import AIPower2 from "../../../../../public/Animations/animation3.json"

export const MagicSection = (): JSX.Element => {
  const cardsRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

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

  const chartDays = [
  {
    label: "S",
    height: "h-[9.59px]",
    color: "bg-[#d0d0d0]",
    marginTop: "mt-[37.5px]",
  },
  {
    label: "M",
    height: "h-[14.38px]",
    color: "bg-[#d0d0d0]",
    marginTop: "mt-[32.8px]",
  },
  {
    label: "T",
    height: "h-[33.55px]",
    color: "bg-[#d0d0d0]",
    marginTop: "mt-[13.6px]",
  },
  {
    label: "W",
    height: "h-[24.77px]",
    color: "bg-[#e9c986]",
    marginTop: "mt-[22.4px]",
  },
  {
    label: "T",
    height: "h-[47.14px]",
    color: "bg-[#e9c986]",
    marginTop: "mt-0",
  },
  {
    label: "F",
    height: "h-[9.59px]",
    color: "bg-[#d0d0d0]",
    marginTop: "mt-[37.5px]",
  },
  {
    label: "S",
    height: "h-[24.77px]",
    color: "bg-[#e9c986]",
    marginTop: "mt-[22.4px]",
  },
  {
    label: "S",
    height: "h-[36.75px]",
    color: "bg-[#e9c986]",
    marginTop: "mt-[10.4px]",
  },
];

  const featureCards = [
    {
      id: 1,
      title: "Conversational Banking",
      description: '"Send $5,000 to Sarah for the design work." Done. No forms. No clicks. Just ask',
      content: (
        <div className="h-[254px] flex flex-col items-center justify-center relative mt-[-0.2px] rounded-[30px] overflow-hidden">
          <div ref={cardsRef} className="relative w-[90%] mt-10 h-full flex items-center justify-center">
            {transactionCards.map((transaction, index) => (
              <Card
                key={index}
                className="transaction-card absolute justify-center w-[90%] sm:w-[80%] bg-[#c9a866] rounded-[16px] flex flex-col items-center gap-1.5 px-4 py-6"
              >
                <CardContent className="flex flex-col w-full gap-4 p-0">
                  <div className="inline-flex items-center justify-center gap-[8px]">
                    <img
                      className="relative w-[68px] h-[68px] rounded-full object-cover"
                      alt="Profile"
                      src={transaction.image}
                    />
                    <img
                      className="relative w-[34px] h-[34px]"
                      alt="Arrow forward"
                      src="/FeatureSection/arrow-forward.svg"
                    />
                    <div className="inline-flex h-[68px] w-[68px] items-center justify-center bg-white rounded-full">
                      <div className="relative flex items-center justify-center [font-family:'SF_Pro-Medium',Helvetica] font-medium text-black text-[18px] tracking-[0] leading-[24px] whitespace-nowrap">
                        {transaction.initials}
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
      )
    },
    {
      id: 2,
      title: "Fraud Detection That Works",
      description: "Real-time analysis of every transaction. Suspicious patterns flagged instantly. Your money protected before problems start.",
      content: (
        <div className="flex items-center justify-center h-[254px] relative mt-[-0.2px] rounded-[30px] overflow-hidden">
          <img
            className="absolute top-px left-1/2 -translate-x-1/2 w-full max-w-[404px] h-[188px] rounded-[30px] object-cover"
            alt="Mask group"
            src="/mask-group.png"
          />
          <div className="absolute top-[calc(50.00%_-_49px)] left-1/2 -translate-x-1/2 w-[98px] h-[98px] bg-[#eabeff4c] rounded-[30px] blur-[21px]" />
<Lottie
        animationData={AIPower2}
        loop={true}
        autoplay={true}
        className="w-full"
      />        </div>
      )
    },
    {
      id: 3,
      title: "Conversational Banking",
      description: '"Send $5,000 to Sarah for the design work." Done. No forms. No clicks. Just ask',
      content: (
        <div className="h-[254px] flex items-center justify-center relative mt-[-0.2px] rounded-[30px] overflow-hidden">
          <Card className="inline-flex flex-col items-start mt-4 gap-7 p-4 bg-gradient-to-b from-[#827f7a] to-[#10100e] rounded-xl shadow-[0px_4px_55px_#00000040] scale-90 md:scale-[1.1] origin-top relative">
            {/* Small card 1 - Received from John */}
            <div className="absolute bottom-10 -left-[10%] bg-gradient-to-r z-10 from-[#c9a866] to-[#b8985a] rounded-lg px-3 py-2 shadow-lg">
              <div className="text-[9px] text-black font-light">Received from John</div>
              <div className="text-sm font-semibold text-white">USD 60k</div>
            </div>

            {/* Small card 2 - Received from Akinpelu */}
            <div className="absolute top-6 -right-[10%] bg-gradient-to-r z-10 from-[#c9a866] to-[#b8985a] rounded-lg px-3 py-2 shadow-lg">
              <div className="text-[9px] text-black font-light">Received from Akinpelu</div>
              <div className="text-sm font-semibold text-white">USD 20k</div>
            </div>

            <CardContent className="flex flex-col w-full p-0 gap-7">
              <div className="flex flex-col w-[118px] items-start gap-[6px]">
                <div className="relative text-white w-fit mt-[-1.00px] mr-[-1.00px] opacity-70 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-app-background text-[13px] tracking-[0] leading-[normal] whitespace-nowrap">
                  Total Balance
                </div>
                <div className="inline-flex items-center gap-1">
                  <div className="relative text-white w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-white-theme-gray-8 text-[28px] leading-[35px] tracking-[0] whitespace-nowrap">
                    $4,300
                  </div>
                  <div className="relative w-fit [font-family:'Poppins',Helvetica] font-normal text-[#00a106] text-[11px] tracking-[0] leading-[normal]">
                    +14%
                  </div>
                </div>
              </div>
              <div className="relative w-[214px] h-[98px]">
                <div className="absolute top-0 text-white left-0 w-[30px] h-[84px] flex flex-col gap-2">
                  <div className="ml-0 w-[20px] h-3.5 [font-family:'SF_Pro-Light',Helvetica] font-light text-app-background text-[11px] text-right tracking-[0] leading-[normal] whitespace-nowrap">
                    10k
                  </div>
                  <div className="ml-[6.8px] w-3.5 h-3.5 [font-family:'SF_Pro-Light',Helvetica] font-light text-app-background text-[11px] text-right tracking-[0] leading-[normal] whitespace-nowrap">
                    4k
                  </div>
                  <div className="ml-[5.6px] w-3.5 h-3.5 [font-family:'SF_Pro-Light',Helvetica] font-light text-app-background text-[11px] text-right tracking-[0] leading-[normal] whitespace-nowrap">
                    2k
                  </div>
                  <div className="ml-[11.4px] w-[8px] h-3.5 [font-family:'SF_Pro-Light',Helvetica] font-light text-app-background text-[11px] text-right tracking-[0] leading-[normal] whitespace-nowrap">
                    0
                  </div>
                </div>
                <div className="absolute top-[26px] left-[39px] w-auto flex gap-[1.4px]">
                  {chartDays.map((day, index) => (
                    <div
                      key={index}
                      className={`${day.marginTop} w-[21px] flex flex-col gap-[2.8px]`}
                    >
                      <div
                        className={`ml-0 w-[18.7px] ${day.height} mt-0 ${day.color} rounded-[2.8px_2.8px_0px_0px]`}
                      />
                      <div
                        className={`${index === 1 ? "ml-[5.2px] w-[10.5px]" : index === 3 ? "ml-[4.2px] w-3" : index === 5 ? "ml-[5.9px] w-[7px]" : index === 7 ? "ml-[8.4px]" : ""} ${index === 0 || index === 2 || index === 4 || index === 6 ? "ml-[7.5px]" : ""} ${index === 0 || index === 2 || index === 4 || index === 6 || index === 7 ? "w-[8px]" : ""} h-3.5 [font-family:'SF_Pro-Light',Helvetica] font-light text-app-background text-[11px] text-center tracking-[0] leading-[normal] text-white whitespace-nowrap`}
                      >
                        {day.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

        </div>
      )
    },
  {
    id: 4,
    title: "Predictive Cash Flow",
    description: "Know your balance next week, next month, next quarter. Make decisions with confidence, not guesswork.",
            content: (
        <div className="flex items-center justify-center h-[254px] relative mt-[-0.2px] rounded-[30px] overflow-hidden">
          <img
            className="absolute top-px left-1/2 -translate-x-1/2 w-full max-w-[404px] h-[188px] rounded-[30px] object-cover"
            alt="Mask group"
            src="/mask-group.png"
          />
          <div className="absolute top-[calc(50.00%_-_49px)] left-1/2 -translate-x-1/2 w-[98px] h-[98px] bg-[#eabeff4c] rounded-[30px] blur-[21px]" />
<Lottie
        animationData={AIPower}
        loop={true}
        autoplay={true}
        className="w-full"
      />        </div>
      )
    }
  ];

  const FeatureCardItem = ({ card }: { card: (typeof featureCards)[number] }) => (
    <div className="card-moving-border mx-auto rounded-[30px] speed-normal p-[1px] relative overflow-hidden w-full max-w-[407px]">
      <Card className="w-full max-w-[405.33px] min-h-[453px] border-0 rounded-[30px] relative z-10 bg-black">
        <CardContent className="relative w-full h-full p-0 rounded-[30px]">
          <div className="top-2.5 left-2.5 w-[85px] h-[70px] opacity-50 absolute flex rounded-[30px] overflow-hidden">
            <div className="mt-[-169.0px] w-[122.88px] h-[655.23px] ml-[162.1px] bg-[#e8f4ff] rotate-[-61.76deg] blur-[58.55px]" />
          </div>
          <div className="min-h-[453px] flex flex-col gap-[0.2px] rounded-[30px] overflow-hidden shadow-[inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(95,55,17,0.01)_0%,rgba(135,85,36,0.01)_23%,rgba(172,124,62,0.01)_50%,rgba(204,171,99,0.01)_80%,rgba(229,204,124,0.01)_100%)] absolute top-0 left-0 w-full">
            {card.content}
            <div className="flex mr-[0.3px] flex-1 md:max-h-[185px] flex-col w-full max-w-[405px] items-start gap-6 pt-0 pb-6 px-4 sm:px-6">
              <div className="w-[80%] mx-auto h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
              <TextFade direction="up" className="flex flex-col items-start self-stretch w-full gap-2">
                <h3 className="self-stretch [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-xl md:text-2xl tracking-[0] leading-[28px] md:leading-[31.2px] break-words">
                  {card.title}
                </h3>
                <p className="self-stretch [font-family:'SF_Pro-Regular',Helvetica] font-normal text-zinc-400 text-sm md:text-base tracking-[0] leading-[22px] md:leading-6 break-words">
                  {card.description}
                </p>
              </TextFade>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  useEffect(() => {
    const handleResize = () => {
      if (typeof window === "undefined") return;

      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!cardsRef.current) return;

    const cards = Array.from(cardsRef.current.querySelectorAll('.transaction-card'));
    const totalCards = cards.length;
    const visibleCards = 3; // Only show 3 cards at a time

    // Initial setup - only first 3 cards visible
    gsap.set(cards, {
      y: (i) => i < visibleCards ? i * -30 : 200, // Hide 4th card off screen
      opacity: (i) => i < visibleCards ? 1 - i * 0.25 : 0,
      scale: (i) => i < visibleCards ? 1 - i * 0.15 : 0.95,
      zIndex: (i) => i < visibleCards ? totalCards - i : 0,
    });

    // Animation timeline
    const animateCards = () => {
      const tl = gsap.timeline({
        repeat: -1,
      });

      for (let step = 0; step < totalCards; step++) {
        const label = `step${step}`;

        // Animate each card
        cards.forEach((card, i) => {
          const currentPos = (i - step + totalCards) % totalCards;

          if (currentPos === 0) {
            // This is the active card - slide it DOWN (positive Y)
            tl.to(card, {
              y: 200, // Slide down off screen
              opacity: 0,
              scale: 0.95,
              zIndex: 0,
              duration: 0.8,
              ease: "power2.inOut",
            }, label);

            // Then reset it to position 3 (hidden, waiting)
            tl.set(card, {
              y: 200,
              opacity: 0,
              scale: 0.95,
              zIndex: 0,
            }, `${label}+=0.8`);
          } else if (currentPos < visibleCards) {
            // Visible cards (positions 1 and 2) - slide UP
            tl.to(card, {
              y: (currentPos - 1) * -30,
              opacity: 1 - (currentPos - 1) * 0.25,
              scale: 1 - (currentPos - 1) * 0.15,
              zIndex: totalCards - (currentPos - 1),
              duration: 0.8,
              ease: "power2.inOut",
            }, label);
          } else if (currentPos === visibleCards) {
            // Card entering from hidden state to position 2 (back of visible stack)
            tl.to(card, {
              y: (visibleCards - 1) * -30,
              opacity: 1 - (visibleCards - 1) * 0.25,
              scale: 1 - (visibleCards - 1) * 0.15,
              zIndex: totalCards - (visibleCards - 1),
              duration: 0.8,
              ease: "power2.inOut",
            }, label);
          }
        });

        // Add delay before next animation (2 seconds pause)
        tl.to({}, { duration: 2 }, `${label}+=0.8`);
      }

      return tl;
    };

    const animation = animateCards();

    return () => {
      animation.kill();
    };
  }, []);

  return (
    <div className="flex flex-col items-center w-full gap-12 px-6 py-20 overflow-hidden md:px-10 lg:px-20 lg:py-40">
      <div className="flex flex-col items-center gap-6 w-full max-w-[1280px] mx-auto">
         <TextFade direction="up" className="relative flex flex-col gap-3 w-full self-stretch [text-shadow:4px_4px_20px_#b2862d66] font-domaine-display font-semibold text-white text-[25px] sm:text-[46px] text-center tracking-[0.92px] leading-[20px] sm:leading-[51.4px]">
            <span>Banking Should Feel Like <span className="text-[#e9c986]">Magic</span>.</span>
           
            <span>Now It Does</span>
          </TextFade>
        <img
          className="relative w-full max-w-[618px] h-0.5"
          alt="Line stroke"
          src="/FeatureSection/line-9--stroke-.svg"
        />

        <TextFade direction="up" className="relative flex items-center justify-center w-full max-w-[545px] font-p1 font-[number:var(--p1-font-weight)] text-c-4c-4c-4 text-md xl:text-xl text-center tracking-[var(--p1-letter-spacing)] leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)]">
          <span>Powered by OpenAI GPT-4, AWS Bedrock, and Amazon SageMaker, Clutched
          Bank&#39;s AI doesn&#39;t just answer questions -it predicts problems
          before they happen.</span>
        </TextFade>
      </div>

      {isMobile ? (
        <div className="flex flex-col items-center w-full gap-2 sm:gap-6">
          {featureCards.map((card) => (
            <FeatureCardItem key={card.id} card={card} />
          ))}
        </div>
      ) : (
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          spaceBetween={32}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          className="w-full max-w-[1400px]"
          breakpoints={{
            1280: { slidesPerView: 3 },
            1024: { slidesPerView: 2 },
            768: { slidesPerView: 1 },
          }}
        >
          {featureCards.map((card) => (
            <SwiperSlide key={card.id}>
              <FeatureCardItem card={card} />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
};
