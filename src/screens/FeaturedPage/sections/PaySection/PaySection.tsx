import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { TextFade } from "@/components/animation/TextFade";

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

export const PaySection = (): JSX.Element => {
  return (
    <div className="relative flex flex-col xl:flex-row items-center justify-center w-full max-w-[1400px] mx-auto gap-12 md:gap-16 xl:gap-20 px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-16 sm:py-24 xl:py-40">
      <div className="flex flex-col w-full xl:w-[600px] items-start gap-8 md:gap-10">
        <TextFade direction="up" className="flex flex-col items-start w-full gap-6">
          <div className="mt-[-1.00px] [text-shadow:4px_4px_20px_#b2862d66] [font-family:'Test_Domaine_Display_Condensed-Bold',Helvetica] font-bold text-transparent text-[32px] leading-9 sm:text-[36px] sm:leading-[42px] md:text-[40px] md:leading-[46px] xl:text-[46px] xl:leading-[51.4px]">
            <span className="text-white tracking-[0]">
              Cards That
              <span className="text-[#e9c986] tracking-[0]"> Pay You</span>
            </span>
            <span className="text-white tracking-[0]">
              ,<br />
              Not the Other Way Around
            </span>
          </div>

          <div className="relative flex items-center justify-center self-stretch text-left font-p1 font-[number:var(--p1-font-weight)] text-c-4c-4c-4 text-base sm:text-lg md:text-[length:var(--p1-font-size)] tracking-[var(--p1-letter-spacing)] leading-7 md:leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)]">
            Most business cards give you 1% cashback on &#34;select categories&#34; or require you to jump through hoops. We give you 2% on everything. No categories. No limits. No fine print. Create unlimited virtual cards in seconds. Set vendor-specific limits. Get real-time spending alerts. Pause or delete cards instantly if something looks fishy.
          </div>
        </TextFade>

        <div className="flex flex-col items-start w-full gap-6 sm:flex-row sm:gap-4 md:gap-6 xl:gap-10">
          <Card className="min-h-[220px] sm:min-h-[238px] border border-[#414448] rounded-[30px] flex flex-col items-center gap-6 p-6 flex-1 [background:radial-gradient(50%_50%_at_3%_0%,rgba(255,255,255,0)_0%,rgba(0,0,0,0.08)_25%,rgba(0,0,0,0.5)_100%),linear-gradient(180deg,rgba(36,36,36,1)_0%,rgba(0,0,0,0.5)_100%),url(/FeatureSection/security-card-2.png)_50%_50%_/_cover,linear-gradient(139deg,rgba(37,37,37,1)_0%,rgba(27,27,27,1)_51%,rgba(38,38,38,1)_93%)]" data-aos="fade-right" data-aos-duration="1200">
            <CardContent className="flex flex-col items-start w-full h-full gap-2 p-0">
              <TextFade direction="up" className="flex flex-col items-start w-full gap-2">
                <div className="relative self-stretch bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'SF_Pro-Bold',Helvetica] font-bold text-transparent text-xl sm:text-2xl tracking-[0] leading-[30px] sm:leading-[31.2px]">
                  Vendor-Specific Controls
                </div>

                <div className="relative flex items-center justify-center self-stretch bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-p-2 font-[number:var(--p-2-font-weight)] text-transparent text-sm sm:text-[length:var(--p-2-font-size)] tracking-[var(--p-2-letter-spacing)] leading-6 sm:leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)]">
                  Give your designer a card that only works on Adobe. Give your marketer a card capped at $500/month for ads. Sleep better at night.
                </div>
              </TextFade>
            </CardContent>
          </Card>

          <Card className="min-h-[220px] sm:min-h-[238px] border border-[#414448] rounded-[30px] flex flex-col items-center gap-6 p-6 flex-1 [background:radial-gradient(50%_50%_at_3%_0%,rgba(255,255,255,0)_0%,rgba(0,0,0,0.08)_25%,rgba(0,0,0,0.5)_100%),linear-gradient(180deg,rgba(36,36,36,1)_0%,rgba(0,0,0,0.5)_100%),url(/FeatureSection/security-card-2.png)_50%_50%_/_cover,linear-gradient(139deg,rgba(37,37,37,1)_0%,rgba(27,27,27,1)_51%,rgba(38,38,38,1)_93%)]" data-aos="fade-right" data-aos-duration="1200" data-aos-delay="200">
            <CardContent className="flex flex-col items-start w-full h-full gap-2 p-0">
              <TextFade direction="up" className="flex flex-col items-start w-full gap-2">
                <div className="relative self-stretch bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'SF_Pro-Bold',Helvetica] font-bold text-transparent text-xl sm:text-2xl tracking-[0] leading-[30px] sm:leading-[31.2px]">
                  Real-Time Expense Tracking
                </div>

                <div className="relative flex items-center justify-center self-stretch bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-p-2 font-[number:var(--p-2-font-weight)] text-transparent text-sm sm:text-[length:var(--p-2-font-size)] tracking-[var(--p-2-letter-spacing)] leading-6 sm:leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)]">
                  Every swipe automatically categorized, reconciled, and ready for your accountant. Close your books in hours, not days.
                </div>
              </TextFade>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="relative w-full max-w-[520px] sm:max-w-[560px] lg:max-w-[580px] xl:w-[600px] flex justify-center">
        <img
          className="relative w-full h-auto xl:w-[600px] xl:h-[637px] object-contain"
          alt="Mask group"
          src="/FeatureSection/mask-group-1.png"
          data-aos="zoom-in"
          data-aos-duration="1500"
        />
      </div>

      <div className="absolute bottom-6 right-4 sm:bottom-10 sm:right-10 md:bottom-12 md:right-14 lg:right-16 xl:bottom-auto xl:right-auto xl:top-[557px] xl:left-[1138px] transform-gpu scale-75 sm:scale-100 origin-bottom-right w-[72vw] max-w-[230px] sm:max-w-none sm:w-[240px] md:w-[260px]">
        <Card className="inline-flex flex-col items-start gap-6 p-2.5 sm:p-3 w-full bg-white rounded-xl shadow-[0px_4px_55px_#00000040]" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="300">
          <CardContent className="flex flex-col w-full gap-6 p-0">
            <div className="flex flex-col w-[101px] items-start gap-[5px]">
              <div className="relative w-fit mt-[-1.00px] mr-[-1.00px] opacity-70 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-app-background text-xs tracking-[0] leading-[normal] whitespace-nowrap">
                Expense of Month
              </div>

              <div className="inline-flex items-center gap-1">
                <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-bold text-white-theme-gray-8 text-[24.4px] leading-[30.2px] tracking-[0] whitespace-nowrap">
                  $4,300
                </div>

                <div className="relative w-fit [font-family:'Poppins',Helvetica] font-normal text-[#00a106] text-[10px] tracking-[0] leading-[normal]">
                  +14%
                </div>
              </div>
            </div>

            <div className="relative w-[183.2px] h-[83.53px]">
              <div className="absolute top-0 left-0 w-[26px] h-[72px] flex flex-col gap-2">
                <div className="ml-0 w-[17px] h-3 [font-family:'SF_Pro-Light',Helvetica] font-light text-app-background text-[10px] text-right tracking-[0] leading-[normal] whitespace-nowrap">
                  10k
                </div>

                <div className="ml-[5.8px] w-3 h-3 [font-family:'SF_Pro-Light',Helvetica] font-light text-app-background text-[10px] text-right tracking-[0] leading-[normal] whitespace-nowrap">
                  4k
                </div>

                <div className="ml-[4.8px] w-3 h-3 [font-family:'SF_Pro-Light',Helvetica] font-light text-app-background text-[10px] text-right tracking-[0] leading-[normal] whitespace-nowrap">
                  2k
                </div>

                <div className="ml-[9.8px] w-[7px] h-3 [font-family:'SF_Pro-Light',Helvetica] font-light text-app-background text-[10px] text-right tracking-[0] leading-[normal] whitespace-nowrap">
                  0
                </div>
              </div>

              <div className="absolute top-[22px] left-[33px] w-[150px] h-[62px] flex gap-[1.2px]">
                {chartDays.map((day, index) => (
                  <div
                    key={index}
                    className={`${day.marginTop} w-[17.98px] flex flex-col gap-[2.4px]`}
                  >
                    <div
                      className={`ml-0 w-[15.98px] ${day.height} mt-0 ${day.color} rounded-[2.4px_2.4px_0px_0px]`}
                    />

                    <div
                      className={`${index === 1 ? "ml-[4.4px] w-[9px]" : index === 3 ? "ml-[3.6px] w-2.5" : index === 5 ? "ml-[5.0px] w-1.5" : index === 7 ? "ml-[7.2px]" : ""} ${index === 0 || index === 2 || index === 4 || index === 6 ? "ml-[6.4px]" : ""} ${index === 0 || index === 2 || index === 4 || index === 6 || index === 7 ? "w-[7px]" : ""} h-3 [font-family:'SF_Pro-Light',Helvetica] font-light text-app-background text-[10px] text-center tracking-[0] leading-[normal] whitespace-nowrap`}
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

      <div className="absolute bottom-40 left-4 sm:bottom-32 sm:left-10 md:bottom-36 md:left-14 lg:left-16 xl:bottom-auto xl:top-[688px] xl:left-[805px] transform-gpu scale-75 sm:scale-100 origin-bottom-left w-[72vw] max-w-[230px] sm:max-w-none sm:w-[240px] md:w-[260px]">
        <Card className="inline-flex flex-col items-start gap-6 p-2.5 sm:p-3 w-full bg-white rounded-xl overflow-hidden shadow-[0px_4px_55px_#00000040]" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
          <CardContent className="w-full p-0">
            <div className="relative w-[184px] h-[68px] mr-[-4.00px]">
              <div className="absolute top-14 left-0 w-[180px] [font-family:'SF_Pro-Light',Helvetica] font-light text-app-background text-[10px] tracking-[0] leading-[normal]">
                Compared to $890 last month
              </div>

              <div className="inline-flex items-center gap-1 absolute top-[21px] left-0">
                <div className="relative w-[81.95px] h-[30.51px] mt-[-0.87px] [font-family:'Inter',Helvetica] font-bold text-white-theme-gray-8 text-[24.4px] tracking-[0] leading-[30.2px] whitespace-nowrap">
                  $1,324
                </div>

                <div className="relative w-fit [font-family:'Poppins',Helvetica] font-normal text-[#00a106] text-[10px] tracking-[0] leading-[normal]">
                  +4.5%
                </div>
              </div>

              <div className="absolute top-0 left-px w-[69px] opacity-70 [font-family:'SF_Pro-Regular',Helvetica] font-normal text-app-background text-xs tracking-[0] leading-[normal] whitespace-nowrap">
                Cashback
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
