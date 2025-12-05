import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { TextFade } from "@/components/animation/TextFade";

const securityFeatures = [
  {
    icon: "/FeatureSection/fdic-insurance-up-to--250k.png",
    title: "FDIC Insurance Up to $250K",
    description:
      "Your deposits are protected through our partner banks, Column N.A. and Piermont Bank, both FDIC members.",
  },
  {
    icon: "/FeatureSection/real-time-fraud-detection.png",
    title: "Real-Time Fraud Detection",
    description:
      "AI monitors every transaction. Suspicious activity flagged instantly. You're notified before problems become disasters.",
  },
  {
    icon: "/FeatureSection/granular-permission-controls.png",
    title: "Granular Permission Controls",
    description:
      "Set exactly what each team member can do. View-only access for your accountant. Limited spending for contractors. You're in total control.",
  },
];

export const InsuranceSection = (): JSX.Element => {
  return (
    <div className="relative flex flex-col items-start w-full gap-6 sm:gap-12 px-6 py-4 sm:py-16 mx-auto max-w-[1200px] xl:max-w-[1450px] xl:flex-row xl:items-center xl:gap-20 xl:px-20 xl:py-40">
      <div className="flex flex-col w-full xl:w-[617px] items-start gap-6 rounded-[30px]">
        <TextFade direction="up" className="flex flex-col gap-4">
          <div className="mt-[-1.00px] [text-shadow:4px_4px_20px_#b2862d66] font-domaine-display font-semibold text-transparent text-3xl leading-[1.2] sm:text-4xl xl:text-[46px] xl:leading-[51.4px]">
            <span className="text-white tracking-[0]">
              Protected Like a{" "}
              <span className="text-[#e9c986] tracking-[0]">
                Fortune <br className="hidden sm:block"/> 500.{" "}
              </span>
              Accessible Like a <br className="hidden sm:block"/> Startup.
            </span>
          </div>
          <div className="relative flex items-center justify-center flex-1 mt-[-1.00px] font-p1 font-[number:var(--p1-font-weight)] text-[#ffffffb2] text-base sm:text-lg xl:text-[18px] tracking-[var(--p1-letter-spacing)] leading-[1.7] xl:leading-[var(--p1-line-height)] [font-style:var(--p1-font-style)]">
            SOC 2 Type II certified. PCI DSS compliant. ISO 27001 certified. We take security so seriously, it's boring. But that's exactly how it should be.
            <br />
            <br />
            256-bit encryption everywhere. Mandatory multi-factor authentication. Real-time transaction monitoring. Your money is protected by the same security protocols used by banks, but without the 1990s user experience.
          </div>
        </TextFade>
      </div>

      <div className="flex flex-col items-start flex-1 w-full gap-4 sm:gap-8">
        {securityFeatures.map((feature, index) => (
          <Card
            key={index}
            className="flex flex-col sm:flex-row w-full xl:w-[583px] xl:h-[168px] items-start sm:items-center gap-6 px-6 py-6 sm:py-6 rounded-[30px] border-[1px] border-[#424549] overflow-hidden [background:radial-gradient(50%_50%_at_3%_0%,rgba(255,255,255,0)_0%,rgba(0,0,0,0.08)_25%,rgba(0,0,0,0.5)_100%),linear-gradient(180deg,rgba(36,36,36,1)_0%,rgba(0,0,0,0.5)_100%),url(/FeatureSection/security-card-2.png)_50%_50%_/_cover,linear-gradient(139deg,rgba(37,37,37,1)_0%,rgba(27,27,27,1)_51%,rgba(38,38,38,1)_93%)]"
            data-aos="fade-left"
            data-aos-duration="1200"
            data-aos-delay={index * 150}
          >
            <CardContent className="flex flex-col items-center w-full h-full gap-6 p-0 sm:flex-row sm:items-center">
              <div
                className="relative w-24 h-24 sm:w-[120px] sm:h-[120px] bg-[100%_100%] mx-auto sm:mx-0 bg-cover"
                style={{ backgroundImage: `url(${feature.icon})` }}
              />

              <TextFade direction="up" className="flex flex-col items-center flex-1 gap-4 text-center sm:items-start sm:text-left">
                <div className="relative self-stretch font-card-h2 font-[number:var(--card-h2-font-weight)] text-white text-xl sm:text-2xl xl:text-2xl tracking-[var(--card-h2-letter-spacing)] leading-[1.2] sm:leading-[1.3] xl:leading-[var(--card-h2-line-height)] [font-style:var(--card-h2-font-style)]">
                  {feature.title}
                </div>

                <div className="relative flex items-center justify-center self-stretch font-p-2 font-[number:var(--p-2-font-weight)] text-zinc-400 text-sm sm:text-base xl:text-[length:var(--p-2-font-size)] tracking-[var(--p-2-letter-spacing)] leading-[1.6] xl:leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)]">
                  {feature.description}
                </div>
              </TextFade>

              <div className="absolute top-[-104px] left-[-86px] w-[155px] h-[165px] bg-[#121212] rounded-[77.5px/82.5px] blur-[27.5px] hidden xl:block" />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
