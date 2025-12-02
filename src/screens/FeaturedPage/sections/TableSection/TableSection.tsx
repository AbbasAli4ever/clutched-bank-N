import React from "react";
import { TextFade } from "@/components/animation/TextFade";

const tableHeaders = [
  "Feature",
  "Clutched Bank",
  "Traditional Banks",
  "Other Fintechs",
];

const tableData = [
  {
    feature: "Multi-Currency Accounts",
    clutchedBank: { type: "filledTick" as const, text: "30+ currencies" },
    traditionalBanks: { type: "cross" as const, text: "USD only" },
    otherFintechs: { type: "tick" as const, text: "Limited currencies" },
  },
  {
    feature: "Wholesale FX Rates",
    clutchedBank: { type: "filledTick" as const, text: "No markup" },
    traditionalBanks: { type: "cross" as const, text: "3-5% markup" },
    otherFintechs: { type: "tick" as const, text: "Small markup" },
  },
  {
    feature: "Crypto Integration",
    clutchedBank: { type: "filledTick" as const, text: "Built-in via Fireblocks" },
    traditionalBanks: { type: "cross" as const, text: "Not supported" },
    otherFintechs: { type: "cross" as const, text: "Rare" },
  },
  {
    feature: "AI Financial Assistant",
    clutchedBank: { type: "filledTick" as const, text: "GPT-4 powered" },
    traditionalBanks: { type: "cross" as const, text: "No AI features" },
    otherFintechs: { type: "cross" as const, text: "Basic chatbot" },
  },
  {
    feature: "Cashback",
    clutchedBank: { type: "filledTick" as const, text: "2% on everything" },
    traditionalBanks: { type: "cross" as const, text: "None" },
    otherFintechs: { type: "tick" as const, text: "1% on select" },
  },
  {
    feature: "Virtual Cards",
    clutchedBank: { type: "filledTick" as const, text: "Unlimited" },
    traditionalBanks: { type: "cross" as const, text: "Limited or paid" },
    otherFintechs: { type: "tick" as const, text: "Limited" },
  },
  {
    feature: "Account Opening Time",
    clutchedBank: { type: "filledTick" as const, text: "10 minutes" },
    traditionalBanks: { type: "cross" as const, text: "Days to weeks" },
    otherFintechs: { type: "tick" as const, text: "Hours" },
  },
  {
    feature: "Free Domestic Wires",
    clutchedBank: { type: "filledTick" as const, text: "Unlimited on Premium" },
    traditionalBanks: { type: "cross" as const, text: "$25-50 per wire" },
    otherFintechs: { type: "tick" as const, text: "Limited free" },
  },
  {
    feature: "Customer Support",
    clutchedBank: { type: "filledTick" as const, text: "24/7 chat, 3-min response" },
    traditionalBanks: { type: "cross" as const, text: "Business hours only" },
    otherFintechs: { type: "tick" as const, text: "Email support" },
  },
  {
    feature: "API Access",
    clutchedBank: { type: "filledTick" as const, text: "Full API on Business plan" },
    traditionalBanks: { type: "cross" as const, text: "Enterprise only" },
    otherFintechs: { type: "tick" as const, text: "Limited API" },
  },
];

const IconComponent = ({ type }: { type: "filledTick" | "tick" | "cross" }) => {
  if (type === "filledTick") {
    return <img src="/table-icons/FilledTick.png" alt="check" className="w-6 h-6" />;
  }
  if (type === "tick") {
    return <img src="/table-icons/tick.png" alt="check" className="w-6 h-6" />;
  }
  return <img src="/table-icons/Cross.png" alt="cross" className="w-6 h-6" />;
};

export const TableSection = (): JSX.Element => {
  return (
    <div className="flex flex-col items-start w-full gap-8 px-4 py-16 md:gap-10 lg:gap-12 sm:px-6 md:px-10 lg:px-16 xl:px-20 sm:py-20 md:py-28 lg:py-32 xl:py-40">
      <div className="flex flex-col items-center gap-4 md:gap-5 lg:gap-6 w-full max-w-[1280px] mx-auto">
        <TextFade direction="up" className="relative flex items-center justify-center w-full max-w-[90%] sm:max-w-[500px] pb-1 mt-[-1.00px] [text-shadow:4px_4px_20px_#b2862d66] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] font-domaine-display font-semibold text-transparent text-[28px] sm:text-[32px] md:text-[36px] lg:text-[42px] xl:text-[46px] text-center tracking-[0.92px] leading-[1.15]">
          How We Stack Up Against Old-School Banking
        </TextFade>

        <img
          className="relative w-[80%] sm:w-[400px] md:w-[500px] lg:w-[600px] xl:w-[618px] h-0.5"
          alt="Line stroke"
          src="/FeatureSection/line-9--stroke-.svg"
        />
      </div>

      {/* Horizontal scroll wrapper for smaller devices */}
      <div className="w-full max-w-[1280px] mx-auto overflow-x-auto">
        <div className="flex flex-col min-w-[800px] xl:min-w-0 xl:w-full items-start bg-[#ffffff00] rounded-[16px] md:rounded-[18px] lg:rounded-[20px] overflow-hidden shadow-[0px_31.25px_62.5px_-15px_#00000040,inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)]" data-aos="fade-up" data-aos-duration="1200">
          {/* Header Row */}
          <div className="grid grid-cols-4 w-full bg-[#E9C986] rounded-t-[16px] md:rounded-t-[18px] lg:rounded-t-[20px]">
            {tableHeaders.map((header, index) => (
              <div
                key={index}
                className="px-3 sm:px-4 md:px-5 py-3 md:py-4 lg:py-[18px] font-card-h2 font-semibold text-[#1A1A1A] text-[14px] sm:text-[16px] md:text-[18px] lg:text-[22px] tracking-[var(--card-h2-letter-spacing)] leading-[var(--card-h2-line-height)] [font-style:var(--card-h2-font-style)]"
              >
                {header}
              </div>
            ))}
          </div>

          {/* Table Body */}
          <div className="w-full">
            {tableData.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid grid-cols-4 w-full border-b border-[#212a38]"
              >
                {/* Feature Column */}
                <div className="px-3 sm:px-4 md:px-5 py-4 md:py-5 lg:py-6 text-white font-p1 font-[number:var(--p1-font-weight)] text-[13px] sm:text-[14px] md:text-[16px] lg:text-[18px] tracking-[var(--p1-letter-spacing)] leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)]">
                  {row.feature}
                </div>

                {/* Clutched Bank Column */}
                <div className="flex items-center gap-2 md:gap-3 bg-[#1c25319a] px-3 sm:px-4 md:px-5 py-4 md:py-5 lg:py-6">
                  <IconComponent type={row.clutchedBank.type} />
                  <span className="text-white font-p1 font-[number:var(--p1-font-weight)] text-[13px] sm:text-[14px] md:text-[16px] lg:text-[18px] tracking-[var(--p1-letter-spacing)] leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)]">
                    {row.clutchedBank.text}
                  </span>
                </div>

                {/* Traditional Banks Column */}
                <div className="flex items-center gap-2 px-3 py-4 md:gap-3 sm:px-4 md:px-5 md:py-5 lg:py-6">
                  <IconComponent type={row.traditionalBanks.type} />
                  <span className="text-white font-p1 font-[number:var(--p1-font-weight)] text-[13px] sm:text-[14px] md:text-[16px] lg:text-[18px] tracking-[var(--p1-letter-spacing)] leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)]">
                    {row.traditionalBanks.text}
                  </span>
                </div>

                {/* Other Fintechs Column */}
                <div className="flex items-center gap-2 md:gap-3 bg-[#1c25319a] px-3 sm:px-4 md:px-5 py-4 md:py-5 lg:py-6">
                  <IconComponent type={row.otherFintechs.type} />
                  <span className="text-white font-p1 font-[number:var(--p1-font-weight)] text-[13px] sm:text-[14px] md:text-[16px] lg:text-[18px] tracking-[var(--p1-letter-spacing)] leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)]">
                    {row.otherFintechs.text}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
