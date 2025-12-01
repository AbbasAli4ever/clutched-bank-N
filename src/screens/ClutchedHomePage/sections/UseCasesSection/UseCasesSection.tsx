import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { TextFade } from "@/components/animation/TextFade";

const useCases = [
  {
    title: "Startups &\nScale-Ups",
    description:
      "Multi-currency support for global expansion and multi-user accounts with granular permissions to manage a growing, international team.",
    bgImage: "url(../frame-2147224383.png)",
  },
  {
    title: "Crypto\nCompanies",
    description:
      "Traditional banks won't touch you. We embrace you. Trade and custody crypto alongside fiat. Instant conversions. Institutional security. Full compliance built-in.",
    bgImage: "url(../frame-2147224387.png)",
  },
  {
    title: "Digital\nAgencies",
    description:
      "Juggling multiple client projects? Create dedicated virtual cards per client. Track spending in real-time. Generate client reports automatically. Close your books faster.",
    bgImage: "url(../frame-2147224386.png)",
  },
  {
    title: "Contractors &\nFreelancers",
    description:
      "Separate personal and business finances effortlessly. Get paid faster with local account details worldwide. Track expenses automatically for tax time.",
    bgImage: "url(../frame-2147224389.png)",
  },
  {
    title: "Supply\nChain",
    description:
      "Multi-currency support for global expansion and multi-user accounts with granular permissions to manage a growing, international team.",
    bgImage: "url(../frame-2147224388.png)",
  },
  {
    title: "Global\nCommerce",
    description:
      "Sell worldwide without banking headaches. Local account details in major markets, wholesale FX rates, and same-day settlements. Pay suppliers in their currency, get paid in yours.",
    bgImage: "url(../frame-2147224385.png)",
  },
];

export const UseCasesSection = (): JSX.Element => {
  return (
    <div className="relative w-full bg-[#040406]">
      <div className="flex flex-col items-center justify-end w-full gap-8 md:gap-12 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-12 sm:py-20 md:py-32 xl:py-40">
        <TextFade direction="up" className="flex flex-col w-full max-w-[807px] items-center gap-4 md:gap-6">
          <h2 className="w-full max-w-[595px] [text-shadow:4px_4px_20px_#b2862d66] [font-family:'Test_Domaine_Display_Condensed-Bold',Helvetica] font-bold text-white text-3xl md:text-4xl xl:text-[46px] text-center tracking-[0.46px] leading-tight md:leading-[51.4px]">
            Built for How You Actually Work
          </h2>
          <div className="w-full max-w-[618px] h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
          <p className="w-full px-4 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base md:text-lg xl:text-xl text-center tracking-[0] leading-6 md:leading-7">
            Different businesses have different needs. We get that.
            <br />
            Here&#39;s how Clutched Bank adapts to yours.
          </p>
        </TextFade>

        <div className="w-full max-w-[1280px]">
          <Swiper
            spaceBetween={16}
            slidesPerView="auto"
            className="use-cases-swiper"
            breakpoints={{
              640: {
                spaceBetween: 20,
              },
              768: {
                spaceBetween: 24,
              },
              1024: {
                spaceBetween: 32,
              },
            }}
          >
            {useCases.map((useCase, index) => (
              <SwiperSlide key={index} className="!w-[280px] sm:!w-[320px] md:!w-[340px] lg:!w-[356px]">
                <Card
                  className="group relative w-full h-[250px] sm:h-[280px] md:h-[300px] lg:h-[315px] rounded-[20px] md:rounded-[30px] overflow-hidden border-0 bg-cover bg-center bg-no-repeat cursor-pointer"
                  style={{
                    backgroundImage: useCase.bgImage,
                  }}
                  data-aos="flip-left"
                  data-aos-duration="1000"
                  data-aos-delay={index * 100}
                >
                  <CardContent className="h-full p-0">
                    <div className="absolute top-4 left-4 md:top-6 md:left-6 w-[calc(100%-2rem)] md:w-[308px] [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-lg sm:text-xl md:text-2xl tracking-[0] leading-tight md:leading-[31.2px] whitespace-pre-line">
                      <TextFade direction="up">{useCase.title}</TextFade>
                    </div>
                    <div className="flex flex-col w-full h-[140px] sm:h-[150px] md:h-[167px] items-start justify-end gap-3 md:gap-[15.98px] p-4 md:p-6 absolute left-0 bottom-[-130px] sm:bottom-[-140px] md:bottom-[-156px] bg-[linear-gradient(0deg,rgba(0,0,0,0.9)_50%,rgba(0,0,0,0)_99%)] rounded-[0px_0px_20px_20px] md:rounded-[0px_0px_30px_30px] transition-all duration-500 ease-in-out group-hover:bottom-0">
                      <div className="mt-[-10px] md:mt-[-13.62px] self-stretch w-full h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
                      <TextFade direction="up" className="flex items-start self-stretch w-full gap-2">
                        <p className="flex-1 [font-family:'SF_Pro-Light',Helvetica] font-light text-white text-xs sm:text-sm tracking-[0] leading-5 sm:leading-6">
                          {useCase.description}
                        </p>
                      </TextFade>
                      <div className="flex flex-col items-start self-stretch w-full gap-3">
                        <div className="self-stretch w-full h-[2.66px]" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};
