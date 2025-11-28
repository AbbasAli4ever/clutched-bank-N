import React from "react";
import { TextFade } from "@/components/animation/TextFade";

const productLinks = [
  { label: "Features", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Business", href: "#business" },
  { label: "Crypto", href: "#" },
];

const companyLinks = [
  { label: "About Us", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Security", href: "#" },
  { label: "Comliance", href: "#" },
];

const helpLinks = [
  { label: "FAQ", href: "#" },
  { label: "Help Center", href: "#" },
  { label: "Support", href: "#" },
];

const legalLinks = [
  { label: "Term of Service", href: "#" },
  { label: "Privacy Policy", href: "#" },
];

export const ProfileSection = (): JSX.Element => {
  return (
    <footer className="w-full bg-[#030302] relative overflow-hidden">
      <div className="flex w-full items-start gap-40 p-20 border-b [border-bottom-style:solid] border-[#1e1e1e]" data-aos="fade-up" data-aos-duration="1200">
        <div className="flex flex-col items-start flex-1 gap-10">
          <img
            className="w-[260px]"
            alt="Subtraction"
            src="/FeatureSection/subtraction-5-1.svg"
          />

          <TextFade direction="up">
            <p className="self-stretch [font-family:'SF_Pro-Medium',Helvetica] font-medium text-c-4c-4c-4 text-xs tracking-[-0.40px] leading-[18px]">
              Clutched Bank is a financial technology company, not a bank. Banking
              services provided by Column N.A. and Piermont Bank; Members FDIC.
              Crypto custody provided by Fireblocks. Clutched Bank is SOC 2 Type
              II certified and PCI DSS compliant.
            </p>
          </TextFade>
        </div>

        <TextFade direction="up" className="flex items-start justify-between flex-1">
          <div className="inline-flex flex-col items-start justify-center gap-6">
            <h3 className="mt-[-1.00px] [font-family:'SF_Pro-Medium',Helvetica] font-medium text-[#f9f9db] text-xl text-center tracking-[-0.40px] leading-[30px] whitespace-nowrap">
              Product
            </h3>

            <ul className="inline-flex flex-col items-start justify-center gap-4">
              {productLinks.map((link, index) => (
                <li key={index}>
                  <a
                    className={`${index === 0 ? "mt-[-1.00px]" : ""} [font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base tracking-[-0.32px] leading-[normal] whitespace-nowrap`}
                    href={link.href}
                    rel="noopener noreferrer"
                    target={
                      link.href.startsWith("#") && link.href !== "#"
                        ? "_blank"
                        : undefined
                    }
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="inline-flex flex-col items-start justify-center gap-6">
            <h3 className="mt-[-1.00px] [font-family:'SF_Pro-Medium',Helvetica] font-medium text-[#f9f9db] text-xl text-center tracking-[-0.40px] leading-[30px] whitespace-nowrap">
              Company
            </h3>

            <ul className="inline-flex flex-col items-start justify-center gap-4">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <a
                    className={`${index === 0 ? "mt-[-1.00px]" : ""} [font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base tracking-[-0.32px] leading-[normal] whitespace-nowrap`}
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="inline-flex flex-col items-start justify-center gap-6">
            <h3 className="mt-[-1.00px] [font-family:'SF_Pro-Medium',Helvetica] font-medium text-[#f9f9db] text-xl text-center tracking-[-0.40px] leading-[30px] whitespace-nowrap">
              Help
            </h3>

            <ul className="inline-flex flex-col items-start justify-center gap-4">
              {helpLinks.map((link, index) => (
                <li key={index}>
                  <a
                    className={`${index === 0 ? "mt-[-1.00px]" : ""} [font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base tracking-[-0.32px] leading-[normal] whitespace-nowrap`}
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </TextFade>
      </div>

      <div className="flex w-full items-start justify-between px-20 pt-[117px] pb-[286px]">
        <TextFade direction="up" className="flex items-start justify-between w-full">
          <p className="mt-[-1.00px] [font-family:'SF_Pro-Light',Helvetica] font-light text-[#f9f9db] text-xl text-center tracking-[-0.40px] leading-[30px] whitespace-nowrap">
            (c) 2025 Future Nine. All rights reserved.
          </p>

          <nav className="inline-flex items-start gap-6">
            {legalLinks.map((link, index) => (
              <a
                key={index}
                className="mt-[-1.00px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base tracking-[-0.32px] leading-[normal] whitespace-nowrap"
                href={link.href}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </TextFade>
      </div>

      <div className="absolute bottom-0 w-full h-56 -translate-x-1/2 pointer-events-none left-1/2">
        <div className="absolute w-full h-[96.38%] top-0 left-0 bg-[linear-gradient(108deg,rgba(9,8,17,1)_0%,rgba(255,255,255,1)_48%,rgba(9,8,17,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] opacity-10 [font-family:'SF_Pro-Black',Helvetica] font-black text-transparent text-[305.9px] text-center tracking-[0] leading-[336.5px] whitespace-nowrap">
          CLUTHED
        </div>
      </div>
    </footer>
  );
};
