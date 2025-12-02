import React from "react";

const roiStats = [
  {
    value: "2%",
    title: "Cashback on All Spending",
    description:
      "$24,000/year that's real money back in your business. Not points. Not miles. Cash.",
  },
  {
    value: "$3,000",
    suffix: "/year",
    title: "Free Wire Transfers",
    description:
      "10 wires/month at $25 each with traditional banks = $3K/year. We don't charge.",
  },
  {
    value: "$3,000-5,000",
    suffix: "/year",
    title: "FX Savings vs Traditional Banks",
    description:
      "On $100K in international payments, you save 3-5% vs. traditional bank markup.",
  },
  {
    value: "500+ hours",
    suffix: "/year",
    title: "Time Saved with Automation",
    description:
      "AI handles reconciliation, categorization, and reporting. Your team focuses on growth.",
  },
];

export const RoiSection = (): JSX.Element => {
  return (
    <div className="relative w-full bg-[#111111]">
      <div className="flex flex-col items-center w-full gap-4 px-4 py-10 sm:gap-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 sm:py-12 md:py-16 xl:py-20">
        <h2 className="relative flex items-center justify-center w-full text-[#e9c986] max-w-[618px] mt-[-1.00px] [text-shadow:4px_4px_20px_#b2862d66] [font-family:'Test_Domaine_Display_Condensed-Bold',Helvetica] font-bold text-e-9c-986 text-[28px] sm:text-[32px] md:text-[38px] xl:text-[46px] text-center tracking-[0.92px] leading-[1.2]">
          Your ROI in Real Numbers
        </h2>

        <img
          className="relative w-full max-w-[618px] h-0.5"
          alt="Line stroke"
          src="/line-9--stroke-.svg"
        />

        <p className="relative flex items-center justify-center w-full max-w-[566px] font-p1 font-[number:var(--p1-font-weight)] text-c-4c-4c-4 text-[length:var(--p1-font-size)] text-center tracking-[var(--p1-letter-spacing)] leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)] text-sm sm:text-base">
          Let&#39;s say you&#39;re spending $100K/month on your business. Here&#39;s
          what switching to Clutched Bank actually means for your bottom line:
        </p>
      </div>

      <div className="relative w-full px-4 py-10 sm:px-8 md:px-12 lg:px-16 xl:px-20 sm:py-12 md:py-16 xl:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 lg:gap-24 xl:gap-[600px] w-full max-w-[1280px] mx-auto">
          <div className="flex flex-col items-start gap-8 sm:gap-10 md:gap-12 xl:gap-16">
            {roiStats.slice(0, 2).map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-start gap-4 sm:gap-5 xl:gap-6 w-full max-w-[395px]"
              >
                <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-white text-[18px] sm:text-[38px] md:text-[42px] xl:text-[48.2px] tracking-[-1.20px] leading-[1.2] whitespace-nowrap">
                  {stat.value}
                  {stat.suffix && (
                    <span className="text-base sm:text-lg md:text-xl xl:text-2xl tracking-[-0.14px] font-normal">
                      {stat.suffix}
                    </span>
                  )}
                </div>

                <div className="relative flex flex-col items-start w-full gap-2">
                  <h3 className="relative w-full text-[#e9c986] mt-[-1.00px] font-card-h2 font-bold text-e-9c-986 text-xl tracking-[var(--card-h2-letter-spacing)] leading-[var(--card-h2-line-height)] [font-style:var(--card-h2-font-style)]">
                    {stat.title}
                  </h3>

                  <p className="relative w-full font-p-2 font-[number:var(--p-2-font-weight)] text-c-4c-4c-4 text-[length:var(--p-2-font-size)] tracking-[var(--p-2-letter-spacing)] leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)] text-sm sm:text-base">
                    {stat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start gap-8 sm:gap-10 md:gap-12 xl:gap-16">
            {roiStats.slice(2, 4).map((stat, index) => (
              <div
                key={index}
                className="flex flex-col items-start gap-4 sm:gap-5 xl:gap-6 w-full max-w-[395px]"
              >
                <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-white text-[18px] sm:text-[38px] md:text-[42px] xl:text-[48.2px] tracking-[-1.20px] leading-[1.2] whitespace-nowrap">
                  {stat.value}
                  {stat.suffix && (
                    <span className="text-base sm:text-lg md:text-xl xl:text-2xl tracking-[-0.14px] font-normal">
                      {stat.suffix}
                    </span>
                  )}
                </div>

                <div className="relative flex flex-col items-start w-full gap-3">
                  <h3 className="relative text-[#e9c986] w-full mt-[-1.00px] font-card-h2 font-bold text-e-9c-986 text-xl tracking-[var(--card-h2-letter-spacing)] leading-[var(--card-h2-line-height)] [font-style:var(--card-h2-font-style)]">
                    {stat.title}
                  </h3>

                  <p className="relative w-full font-p-2 font-[number:var(--p-2-font-weight)] text-c-4c-4c-4 text-[length:var(--p-2-font-size)] tracking-[var(--p-2-letter-spacing)] leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)] text-sm sm:text-base">
                    {stat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
{/* Mobile */}
        <div className="hidden xl:block absolute top-[calc(40.00%_-_180px)] left-[calc(50.00%_-_217px)] w-[435px] h-[689px]">
          <img
            className="absolute top-[calc(50.00%_-_215px)] left-0 w-[435px] h-[554px]"
            alt="Subtract"
            src="/BusinessSection/subtract.svg"
          />

          <div className="absolute top-[calc(50.00%_-_344px)] left-[calc(50.00%_-_168px)] w-[338px] h-[689px] rounded-[46px] overflow-hidden">


            <img
              className="absolute w-[97.57%] top-0 left-0 h-[686px] rounded-[56px] object-cover"
              alt="Main"
              src="/BusinessSection/main.png"
            />

            <div className="absolute left-[calc(50.00%_-_148px)] bottom-[13px] w-[296px] h-[17px] flex items-end justify-center">
              <div className="mb-[5.9px] w-[109.87px] h-[3.95px] ml-[-1.2px] bg-heading rounded-[79.04px] rotate-180" />
            </div>

            <div className="absolute top-2 left-[calc(50.00%_-_148px)] w-[296px] h-[35px]">
              <img
                className="absolute top-3.5 left-[266px] w-[19px] h-[9px]"
                alt="Battery"
                src="/BusinessSection/battery.png"
              />

              <img
                className="absolute top-3.5 right-[35px] w-3 h-[9px]"
                alt="Wifi"
                src="/BusinessSection/wifi.svg"
              />

              <img
                className="absolute top-3.5 right-[51px] w-[13px] h-2"
                alt="Cellular connection"
                src="/BusinessSection/cellular-connection.svg"
              />

              <div className="absolute top-[9px] left-[17px] w-[43px] h-4 flex items-center">
                <div className="mt-[3.4px] h-4 ml-[-0.8px] w-[42.68px] [font-family:'Inter',Helvetica] font-medium text-heading text-[11.1px] text-center tracking-[0] leading-[15.8px]">
                  9:41
                </div>
              </div>
            </div>

            <img
              className="absolute top-[13px] left-[19px] w-[305px] h-[659px]"
              alt="Subtract"
              src="/BusinessSection/subtract-1.svg"
            />
          </div>
        </div>
      </div>

      {/* Black oval shape at bottom */}
      <div className="relative bottom-0 left-0 w-full h-[100px] sm:h-[120px] md:h-[150px] xl:h-[200px] bg-black rounded-t-[100%] z-20" />
    </div>
  );
};
