import React from "react";
import { Card, CardContent } from "../../../../../components/ui/card";

const businessCategories = [
  {
    title: "Startups &\nScale-Ups",
    description:
      "Multi-currency support for global expansion and multi-user accounts with granular permissions to manage a growing, international team.",
    backgroundImage: "url(../BusinessSection/frame-2147224383.png)",
  },
  {
    title: "Crypto\nCompanies",
    description:
      "Traditional banks won't touch you. We embrace you. Trade and custody crypto alongside fiat. Instant conversions. Institutional security. Full compliance built-in.",
    backgroundImage: "url(../BusinessSection/frame-2147224387.png)",
  },
  {
    title: "Digital\nAgencies",
    description:
      "Juggling multiple client projects? Create dedicated virtual cards per client. Track spending in real-time. Generate client reports automatically. Close your books faster.",
    backgroundImage: "url(../BusinessSection/frame-2147224386.png)",
  },
  {
    title: "Supply\nChain",
    description:
      "Multi-currency support for global expansion and multi-user accounts with granular permissions to manage a growing, international team.",
    backgroundImage: "url(../BusinessSection/frame-2147224388.png)",
  },
  {
    title: "Contractors &\nFreelancers",
    description:
      "Separate personal and business finances effortlessly. Get paid faster with local account details worldwide. Track expenses automatically for tax time.",
    backgroundImage: "url(../BusinessSection/frame-2147224389.png)",
  },
  {
    title: "Global\nCommerce",
    description:
      "Sell worldwide without banking headaches. Local account details in major markets, wholesale FX rates, and same-day settlements. Pay suppliers in their currency, get paid in yours.",
    backgroundImage: "url(../BusinessSection/frame-2147224385.png)",
  },
];

export const GridSection = (): JSX.Element => {
  return (
    <div className="relative flex flex-col items-center w-full gap-4 px-4 py-0 sm:py-16 sm:gap-10 md:gap-12 sm:px-6 md:px-10 lg:px-16 xl:px-20 sm:py-24 md:py-32 xl:py-24">
      <div className="flex flex-col w-full max-w-[807px] items-center gap-4 sm:gap-5 md:gap-6 relative px-2">
        <h2 className="relative flex items-center justify-center w-full max-w-[595px] mt-[-1.00px] [text-shadow:4px_4px_20px_#b2862d66] font-domaine-display font-bold text-white text-2xl sm:text-[36px] md:text-[40px] xl:text-[46px] text-center tracking-[0.46px] leading-tight sm:leading-[43.2px] md:leading-[48px] xl:leading-[51.4px]">
          Built for How You Actually Work
        </h2>

        <img
          className="relative w-full max-w-[618px] h-0.5"
          alt="Line stroke"
          src="/BusinessSection/line-9--stroke-.svg"
        />

        <p className="relative flex items-center justify-center w-full [font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-[17px] sm:text-lg md:text-xl text-center tracking-[0] leading-6 sm:leading-[26px] md:leading-7">
          Different businesses have different needs. We get that.
          <br />
          Here&#39;s how Clutched Bank adapts to yours.
        </p>
      </div>

      <div className="relative flex flex-col items-start w-full gap-6 sm:gap-7 md:gap-8">
        <div className="grid w-full max-w-[1200px] mx-auto grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {businessCategories.map((category, index) => (
            <div className="card-moving-border rounded-[30px] speed-normal p-[1px] relative h-[280px] sm:h-[300px] md:h-[315px] rounded-[20px] sm:rounded-[25px] md:rounded-[30px] overflow-hidden">
            <Card
              key={index}
              className="group w-full h-full relative rounded-[20px] sm:rounded-[25px] md:rounded-[30px] border-0 bg-transparent"
              style={{
                background: `radial-gradient(50% 50% at 96% 90%, rgba(0,0,0,0) 58%, rgba(0,0,0,0.4) 100%), ${category.backgroundImage} 50% 50% / cover, linear-gradient(0deg, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 100%)`,
              }}
            >
              <CardContent className="relative h-full p-0">
                <div className="absolute top-4 sm:top-5 md:top-6 left-4 sm:left-5 md:left-6 max-w-[260px] sm:max-w-[280px] md:w-[308px] [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-xl sm:text-[22px] md:text-2xl tracking-[0] leading-[26px] sm:leading-[28.6px] md:leading-[31.2px] whitespace-pre-line">
                  {category.title}
                </div>

                <div className="flex flex-col w-full h-[150px] sm:h-[160px] md:h-[167px] items-start justify-end gap-3 sm:gap-[13.98px] md:gap-[15.98px] p-4 sm:p-5 md:p-6 absolute left-0 bottom-[-140px] sm:bottom-[-150px] md:bottom-[-156px] group-hover:bottom-0 transition-all duration-300 bg-[linear-gradient(0deg,rgba(0,0,0,1)_0%,rgba(0,0,0,0)_84%)] rounded-[0px_0px_20px_20px] sm:rounded-[0px_0px_25px_25px] md:rounded-[0px_0px_30px_30px]">
                  <img
                    className="relative w-full h-0.5"
                    alt="Line stroke"
                    src="/BusinessSection/line-9--stroke--2.svg"
                  />

                  <div className="relative flex items-start w-full gap-2">
                    <p className="relative flex items-center justify-center flex-1 mt-[-1.00px] [font-family:'SF_Pro-Light',Helvetica] font-light text-[#A1A1AA] text-[15px] sm:text-[13px] md:text-sm tracking-[0] leading-5 sm:leading-[22px] md:leading-6">
                      {category.description}
                    </p>
                  </div>

                  <div className="relative flex flex-col items-start w-full gap-3">
                    <div className="relative w-full h-[2.66px]" />
                  </div>
                </div>
              </CardContent>
            </Card>
            </div>
          ))}
        </div>

       
      </div>
    </div>
  );
};
