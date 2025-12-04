"use client";
import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { TextFade } from "@/components/animation/TextFade";
import "swiper/css";

const cryptoCards = [
  {
    title: "Multi-Party Computation (MPC)",
    description:
      "Your keys are split across multiple secure locations. Even if one is compromised, your crypto stays safe.",
    largeText: "MPC",
    isDark: true,
  },
  {
    title: "Instant Crypto-to-Fiat Conversion",
    description:
      "Got paid in Bitcoin? Convert to USD in seconds. Need to pay a contractor in USDC? Done.",
    largeText: null,
    isDark: false,
    hasConverter: true,
  },
  {
    title: "Built-In\nCompliance",
    description:
      "KYC/AML handled automatically via Sumsub. Stay compliant without the headache.",
    largeText: "KYC",
    isDark: true,
  },
  {
    title: "Cold Storage with Hot Wallet Speed",
    description:
      "Your crypto is stored offline for maximum security, but accessible instantly when you need it.",
    largeText: null,
    isDark: false,
    hasImages: true,
  },
];

type CryptoCard = (typeof cryptoCards)[number];

export const KYCSection = (): JSX.Element => {
  const [isMobile, setIsMobile] = React.useState(true);

  React.useEffect((): (() => void) => {
    const handleResize = (): void => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const renderCard = (card: CryptoCard): JSX.Element => (
    <div className="w-full max-w-[405.33px] h-auto md:h-[509px] mx-auto rounded-[30px]">
      {card.isDark ? (
        <Card className="flex flex-col mx-auto w-full border border-[#414448] h-full items-center gap-6 px-4 md:px-6 py-0 rounded-[30px] overflow-hidden  [background:radial-gradient(50%_50%_at_3%_0%,rgba(255,255,255,0)_0%,rgba(0,0,0,0.08)_25%,rgba(0,0,0,0.5)_100%),linear-gradient(180deg,rgba(36,36,36,1)_0%,rgba(0,0,0,0.5)_100%),url(/FeatureSection/security-card-2.png)_50%_50%_/_cover,linear-gradient(139deg,rgba(37,37,37,1)_0%,rgba(27,27,27,1)_51%,rgba(38,38,38,1)_93%)]">
          <CardContent className="flex flex-col items-center justify-between w-full h-full p-0">
            <div className="flex flex-col items-start w-full gap-4 px-6 py-8 md:px-8 md:py-12">
              <TextFade direction="up" className="flex flex-col w-full gap-3">
                <div
                  className="relative self-stretch mt-[-1.00px] [font-family:'SF_Pro-Semibold',Helvetica] font-normal text-white text-2xl md:text-[32px] text-center tracking-[0] leading-[1.25] md:leading-[41.6px]"
                  style={{ whiteSpace: "pre-line" }}
                >
                  {card.title}
                </div>

                <div className="relative self-stretch font-p-2 font-[number:var(--p-2-font-weight)] text-white text-sm md:text-[length:var(--p-2-font-size)] text-center tracking-[var(--p-2-letter-spacing)] leading-[1.5] md:leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)]">
                  {card.description}
                </div>
              </TextFade>
            </div>

            <div className="relative opacity-10 [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-[130px] sm:text-[200px] text-center tracking-[0] ">
              {card.largeText}
            </div>
          </CardContent>
        </Card>
      ) : card.hasConverter ? (
        <div className="relative mx-auto w-full h-full bg-[#f6f5f3] rounded-[30px] overflow-hidden px-5 md:px-0">
          <img
            className="absolute top-[117px] left-[258px] hidden w-[147px] h-[153px] md:block"
            alt="Union"
            src="/FeatureSection/union.svg"
          />

          <div className="absolute top-0 left-0 flex flex-col items-start w-full gap-4 px-6 py-8 md:px-8 md:py-12">
            <TextFade direction="up" className="flex flex-col w-full gap-3">
              <div className="relative self-stretch mt-[-1.00px] [font-family:'SF_Pro-Semibold',Helvetica] font-semibold text-black text-2xl md:text-[32px] text-center tracking-[0] leading-[1.25] md:leading-[41.6px]">
                {card.title}
              </div>

              <div className="relative self-stretch opacity-70 font-p-2 font-[number:var(--p-2-font-weight)] text-black text-sm md:text-[length:var(--p-2-font-size)] text-center tracking-[var(--p-2-letter-spacing)] leading-[1.5] md:leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)]">
                {card.description}
              </div>
            </TextFade>
          </div>

          <div className="flex-col w-full max-w-[342px] h-auto md:h-[348px] items-center gap-[19.42px] p-[25.9px] md:top-[236px] md:left-[calc(50.00%_-_171px)] rounded-[24.28px] border-[none] shadow-[-29px_-31px_55px_#88888833] [background:radial-gradient(50%_50%_at_3%_0%,rgba(255,255,255,0)_0%,rgba(0,0,0,0.08)_25%,rgba(0,0,0,0.5)_100%),linear-gradient(180deg,rgba(36,36,36,1)_0%,rgba(0,0,0,0.5)_100%),linear-gradient(139deg,rgba(37,37,37,1)_0%,rgba(27,27,27,1)_51%,rgba(38,38,38,1)_93%)] relative md:absolute flex before:content-[''] before:absolute before:inset-0 before:p-[0.81px] before:rounded-[24.28px] before:[background:linear-gradient(113deg,rgba(66,69,73,1)_0%,rgba(66,69,73,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none mx-auto mt-32 md:mt-0">
            <div className="flex flex-col items-center gap-[12.95px] w-full">
              <div className="flex h-[128.68px] items-start justify-between p-4 w-full bg-[#1e1e1e] rounded-[16.19px]">
                <div className="flex flex-col w-[155.39px] items-start gap-[19.42px]">
                  <div className="relative flex items-center justify-center self-stretch mt-[-0.81px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-[#d9b469] text-[9.7px] tracking-[0.81px] leading-[12.6px]">
                    Swap
                  </div>

                  <div className="flex flex-col items-start gap-[9.71px] w-full">
                    <div className="relative flex items-center justify-center self-stretch mt-[-0.81px] [font-family:'SF_Pro-Bold',Helvetica] font-normal text-transparent text-2xl tracking-[-0.48px] leading-[42.1px]">
                      <span className="font-bold text-[#f9eadb] tracking-[-0.12px]">
                        0.0043{" "}
                      </span>

                      <span className="[font-family:'SF_Pro-Light',Helvetica] font-light text-[#f9eadb] tracking-[-0.12px]">
                        |
                      </span>
                    </div>

                    <div className="relative flex items-center justify-center self-stretch [font-family:'SF_Pro-Light',Helvetica] font-normal text-transparent text-xs tracking-[0] leading-[19.4px]">
                      <span className="font-light text-[#c4c4c4]">
                        Available:
                      </span>

                      <span className="font-light text-[#f9eadb]">
                        {" "}
                        BTC 0.154322
                      </span>
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-[12.95px] p-[6.47px] bg-[#0d0d0d] rounded-[449.16px]">
                  <div className="inline-flex items-center gap-[3.24px]">
                    <img
                      className="relative w-[12.95px] h-[12.95px]"
                      alt="Btc"
                      src="/FeatureSection/btc.svg"
                    />

                    <div className="relative flex items-center justify-center w-fit mt-[-0.81px] [font-family:'SF_Pro-Medium',Helvetica] font-medium text-c-4c-4c-4 text-[11.3px] tracking-[0] leading-[19.4px] whitespace-nowrap">
                      BTC
                    </div>
                  </div>

                  <img
                    className="relative w-[16.19px] h-[16.19px]"
                    alt="Chevron down"
                    src="/FeatureSection/chevron-down.svg"
                  />
                </div>
              </div>

              <div className="flex h-[128.68px] items-start justify-between p-4 w-full bg-[#1e1e1e] rounded-[16.19px]">
                <div className="flex flex-col w-[155.39px] items-start gap-[19.42px]">
                  <div className="relative flex items-center justify-center self-stretch mt-[-0.81px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-[#d9b469] text-[9.7px] tracking-[0.81px] leading-[12.6px]">
                    Get
                  </div>

                  <div className="flex flex-col items-start gap-[9.71px] w-full">
                    <div className="relative flex items-center justify-center self-stretch mt-[-0.81px] [font-family:'SF_Pro-Bold',Helvetica] font-normal text-transparent text-2xl tracking-[-0.48px] leading-[42.1px]">
                      <span className="font-bold text-[#f9eadb] tracking-[-0.12px]">
                        447.71{" "}
                      </span>

                      <span className="[font-family:'SF_Pro-Light',Helvetica] font-light text-[#f9eadb] tracking-[-0.12px]">
                        |
                      </span>
                    </div>

                    <div className="relative flex items-center justify-center self-stretch [font-family:'SF_Pro-Light',Helvetica] font-normal text-transparent text-xs tracking-[0] leading-[19.4px]">
                      <span className="font-light text-[#c4c4c4]">
                        Available:
                      </span>

                      <span className="font-light text-[#f9eadb]">
                        {" "}
                        $123,216.00
                      </span>
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-[12.95px] p-[6.47px] bg-[#0d0d0d] rounded-[449.16px]">
                  <div className="inline-flex items-center gap-[3.24px]">
                    <img
                      className="relative w-[12.95px] h-[12.95px]"
                      alt="Cryptocurrency usd"
                      src="/FeatureSection/cryptocurrency-usd.svg"
                    />

                    <div className="relative flex items-center justify-center w-fit mt-[-0.81px] [font-family:'SF_Pro-Medium',Helvetica] font-medium text-c-4c-4c-4 text-[11.3px] leading-[19.4px] tracking-[0] whitespace-nowrap">
                      USD
                    </div>
                  </div>

                  <img
                    className="relative w-[16.19px] h-[16.19px]"
                    alt="Chevron down"
                    src="/FeatureSection/chevron-down.svg"
                  />
                </div>
              </div>

              <div className="inline-flex items-center justify-center gap-[11.62px] p-[11.62px] bg-[#f9eadb] rounded-[63.94px] border-[10.52px] border-solid border-[#121212] relative -mt-10 md:mt-0 md:absolute md:top-[110px] md:left-1/2 md:-translate-x-1/2">
                <img
                  className="relative w-[27.9px] h-[27.9px]"
                  alt="Convert"
                  src="/FeatureSection/convert.svg"
                />
              </div>
            </div>
          </div>
        </div>
      ) : card.hasImages ? (
        <div className="flex flex-col mx-auto w-full h-full items-start bg-[#f6f5f3] rounded-[30px] overflow-hidden">
          <div className="flex flex-col items-start w-full gap-4 px-8 py-12">
            <TextFade direction="up" className="flex flex-col w-full gap-3">
              <div className="relative self-stretch mt-[-1.00px] font-card-h1 font-[number:var(--card-h1-font-weight)] text-black text-2xl md:text-[32px] text-center tracking-[var(--card-h1-letter-spacing)] leading-[1.25] md:leading-[var(--card-h1-line-height)] [font-style:var(--card-h1-font-style)]">
                {card.title}
              </div>

              <div className="relative self-stretch opacity-70 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-black text-sm text-center tracking-[0] leading-[19.6px]">
                {card.description}
              </div>
            </TextFade>

            <div className="relative flex items-center justify-center w-full h-[240px] md:absolute md:top-[291px] md:left-[calc(50.00%_-_188px)] md:w-[374px] md:h-[289px]">
              <img
                className="absolute w-[150px] -rotate-12 h-[200px] rounded-xl object-cover -bottom-16 sm:bottom-16 left-[15px] md:w-[167px] md:h-[251px]"
                alt="Image"
                src="/FeatureSection/image-364.png"
              />

              <img
                className="absolute w-[150px] h-[200px] rotate-12 rounded-xl object-cover -bottom-16 sm:bottom-16 right-[15px] md:w-[167px] md:h-[251px]"
                alt="Image"
                src="/FeatureSection/image-363.png"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );

  return (
    <div className="w-full bg-[#111111] overflow-hidden">
      <div className="relative flex flex-col w-full max-w-[1400px] mx-auto items-center gap-12 px-6 md:px-10 xl:px-20 py-16 md:py-24 xl:py-40">
        <div className="flex flex-col items-center gap-6 w-full max-w-[1280px] mx-auto">
          <TextFade
            direction="up"
            className="flex flex-col items-center justify-between w-full gap-8 text-center lg:flex-row lg:items-start lg:gap-16 lg:text-left"
          >
            <div className="mt-[-1.00px] w-auto lg:w-[480px] [text-shadow:4px_4px_20px_#b2862d66] font-domaine-display font-semibold text-transparent text-3xl md:text-[46px] leading-[1.2] md:leading-[51.4px]">
              <span className="text-white tracking-[0]">
                Crypto Trading Without <br/>
                <span>
                the {" "}
                <span className="text-[#e9c986] tracking-[0]">
                   Crypto Headaches
                </span>
                </span>
              </span>
            </div>
            <div className="relative flex items-center justify-center flex-1 mt-[-1.00px] font-p1 font-[number:var(--p1-font-weight)] text-[#ffffffb2] text-base md:text-xl tracking-[var(--p1-letter-spacing)] leading-relaxed md:leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)]">
              Powered by Fireblocks - the same custody technology used by major
              exchanges and banks - your crypto is protected by military-grade
              security while staying accessible in seconds.
              <br />
              <br />
              Trade Bitcoin, Ethereum, USDC, and USDT directly from your
              business account. No separate apps. No complex wallets. Just
              simple, secure digital asset management.
            </div>
          </TextFade>
        </div>

        <div className="w-full">
          <div className="flex flex-col items-center w-full gap-6 md:hidden">
            {cryptoCards.map((card, index) => (
              <div key={index} className="flex justify-center w-full">
                {renderCard(card)}
              </div>
            ))}
          </div>

          {!isMobile && (
            <Swiper
              modules={[Autoplay]}
              slidesPerView={1}
              spaceBetween={0}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              loop={true}
              centeredSlides={false}
              className="hidden md:block w-full max-w-[1400px] overflow-hidden"
              breakpoints={{
                768: { slidesPerView: 1, spaceBetween: 0 },
                1024: { slidesPerView: 2, spaceBetween: -20 },
                1280: { slidesPerView: 3, spaceBetween: 20 },
              }}
            >
              {cryptoCards.map((card, index) => (
                <SwiperSlide key={index}>{renderCard(card)}</SwiperSlide>
              ))}
            </Swiper>
          )}
        </div>

        <img
          className="z-10 absolute top-[calc(50.00%_-_106px)] left-[calc(50.00%_-_50.00%)] w-full hidden xl:block"
          alt="Vector"
          src="/FeatureSection/vector-2554.svg"
        />
      </div>
    </div>
  );
};
