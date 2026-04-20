import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { TextFade } from "@/components/animation/TextFade";

const statsData = [
  {
    value: "10",
    unit: "hrs",
    description: "Saved Per Week",
  },
  {
    value: "3-5",
    unit: "%",
    description: "Cost Savings",
  },
  {
    value: (<div>24<span className="font-playfair-display">/</span>7</div>),
    unit: "hrs",
    description: "AI Support",
  },
];


export const StatsSection = (): JSX.Element => {
  return (
    <section className="relative w-full min-h-screen overflow-visible bg-app-background">
      <img
        className="absolute top-0 left-0 object-contain w-full h-auto sm:h-full md:object-fill"
        alt="Hero"
        src="/FeatureSection/hero.png"
      />

      <div className="relative z-10 flex flex-col items-center justify-center w-full min-h-screen px-4 sm:px-6 md:px-8">
        <div
          className="flex items-center justify-center flex-1 pb-10 sm:pb-20 pt-8 sm:pt-20  md:py-0"
          data-aos="fade-up"
          data-aos-duration="1500"
        >
          <div className="flex flex-col items-center gap-0 sm:gap-4 mt-20 md:gap-5">
            <TextFade direction="up">
            <h1 className="w-full max-w-[972px] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-domaine-display font-black text-transparent text-4xl sm:text-5xl md:text-6xl xl:text-7xl text-center tracking-none leading-tight md:leading-[72.8px] pb-2 px-4">
              Business Banking That Scales With You
            </h1>
            </TextFade>

            <TextFade direction="up" className="flex flex-col items-center flex-1 gap-6 md:gap-8">
            <p className="max-w-[500px] flex items-center justify-center w-full font-p1 font-[number:var(--p1-font-weight)] text-c-4c-4c-4 text-[length:var(--p1-font-size)] text-center tracking-[var(--p1-letter-spacing)] leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)]">
            From solo entrepreneurs to enterprise teams banking that grows
            without the growing pains.
          </p>
              
            </TextFade>
            <div className="flex flex-col items-center w-full gap-2 mt-4 sm:mt-10 sm:gap-6 md:flex-row md:gap-6 lg:gap-8 xl:flex-row xl:gap-8">
          {statsData.map((stat, index) => (
            <Card
              key={index}
              className="flex bg-[#111111] rounded-[20px] sm:rounded-[25px] xl:rounded-[30px] border-none w-full max-w-[350px] sm:max-w-[380px] md:w-[calc(33.333%-16px)] md:max-w-none xl:w-[400px]"
            >
              <CardContent className="flex flex-col items-start justify-center gap-2 p-6 sm:p-7 xl:p-8">
                <div className="inline-flex items-start">
                  {stat.value === "24/7" ? (
                    <div className="flex items-center justify-center bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] [font-family:'SF_Pro-Medium',Helvetica] text-transparent text-[60px] sm:text-[80px] xl:text-[100px] text-center tracking-[-3.00px] sm:tracking-[-4.00px] xl:tracking-[-5.00px] leading-[60px] sm:leading-[80px] xl:leading-[100px] relative w-fit mt-[-1.00px] font-normal whitespace-nowrap">
                      <span className="font-medium text-black">24</span>
                      <span className="[font-family:'SimSun-Regular',Helvetica] text-black text-[62px] sm:text-[82px] xl:text-[102px] tracking-[-3.20px] sm:tracking-[-4.20px] xl:tracking-[-5.20px]">
                        /
                      </span>
                      <span className="font-medium text-black">7</span>
                    </div>
                  ) : (
                    <div className="relative flex items-center pr-1 justify-center w-fit mt-[-1.00px] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-sf-pro font-medium text-transparent text-[60px] sm:text-[80px] xl:text-[100px] text-center tracking-[-3.00px] sm:tracking-[-4.00px] xl:tracking-[-5.00px] leading-[60px] sm:leading-[80px] xl:leading-[100px] whitespace-nowrap">
                      {stat.value}
                    </div>
                  )}

                  <div className="font-card-h2 text-white text-xl font-semibold ml-1 tracking-[var(--card-h2-letter-spacing)] leading-[var(--card-h2-line-height)] relative w-fit mt-[-1.00px] font-[number:var(--card-h2-font-weight)] whitespace-nowrap [font-style:var(--card-h2-font-style)]">
                    {stat.unit}
                  </div>
                </div>

                <p className="relative flex items-center justify-start w-full font-p1 font-[number:var(--p1-font-weight)] text-c-4c-4c-4 text-[length:var(--p1-font-size)] tracking-[var(--p1-letter-spacing)] leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)]">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
          </div>
        </div>
      </div>
    </section>
  );
};
