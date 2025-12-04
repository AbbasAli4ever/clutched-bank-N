"use client";

import React from "react";
import { TextFade } from "@/components/animation/TextFade";

const productLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Business", href: "#business" },
  { label: "Crypto", href: "#crypto" },
];

const companyLinks = [
  { label: "About Us", href: "#about" },
  { label: "Careers", href: "#careers" },
  { label: "Security", href: "#security" },
  { label: "Comliance", href: "#compliance" },
];

const helpLinks = [
  { label: "FAQ", href: "#faq" },
  { label: "Help Center", href: "#help-center" },
  { label: "Support", href: "#support" },
];

const legalLinks = [
  { label: "Term of Service", href: "#terms" },
  { label: "Privacy Policy", href: "#privacy" },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="relative flex flex-col items-center justify-center w-full max-w-[1450px] mx-auto overflow-hidden">
      <div className="flex flex-col md:flex-row w-full items-start gap-8 md:gap-20 lg:gap-40 p-6 sm:p-8 md:p-12 xl:p-20 border-b border-[#1e1e1e]" data-aos="fade-up" data-aos-duration="1200">
        <div className="flex flex-col items-start flex-1 gap-6 md:gap-10">
          <img
            className="w-[120px] sm:w-[220px] xl:w-[260px]"
            alt="Clutched Bank Logo"
            src="/subtraction-5-1-1.svg"
          />

          <TextFade direction="up">
            <p className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-c-4c-4c-4 text-base sm:text-xs tracking-[-0.40px] leading-[25px] sm:leading-[18px]">
              Clutched Bank is a financial technology company, not a bank.
              Banking services provided by Column N.A. and Piermont Bank;
              Members FDIC. Crypto custody provided by Fireblocks. Clutched
              Bank is SOC 2 Type II certified and PCI DSS compliant.
            </p>
          </TextFade>
        </div>

        <div className="flex flex-col items-start justify-between flex-1 w-full gap-8 md:flex-row md:gap-0 md:w-auto">
          <nav className="inline-flex flex-col items-start justify-center gap-6">
            <TextFade direction="up" className="flex flex-col items-start gap-6">
              <h3 className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-[#f9f9db] text-2xl text-center tracking-[-0.40px] leading-[30px] whitespace-nowrap">
                Product
              </h3>

              <ul className="inline-flex flex-col items-start justify-center gap-4">
                {productLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-xl tracking-[-0.32px] leading-[normal] whitespace-nowrap hover:text-[#f9f9db] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </TextFade>
          </nav>

          <nav className="inline-flex flex-col items-start justify-center gap-6">
            <TextFade direction="up" className="flex flex-col items-start gap-6">
              <h3 className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-[#f9f9db] text-2xl text-center tracking-[-0.40px] leading-[30px] whitespace-nowrap">
                Company
              </h3>

              <ul className="inline-flex flex-col items-start justify-center gap-4">
                {companyLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-xl tracking-[-0.32px] leading-[normal] whitespace-nowrap hover:text-[#f9f9db] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </TextFade>
          </nav>

          <nav className="inline-flex flex-col items-start justify-center gap-6">
            <TextFade direction="up" className="flex flex-col items-start gap-6">
              <h3 className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-[#f9f9db] text-2xl text-center tracking-[-0.40px] leading-[30px] whitespace-nowrap">
                Help
              </h3>

              <ul className="inline-flex flex-col items-start justify-center gap-4">
                {helpLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-xl tracking-[-0.32px] leading-[normal] whitespace-nowrap hover:text-[#f9f9db] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </TextFade>
          </nav>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center w-full gap-6 px-6 sm:px-8 py-8 md:flex-row md:items-start md:px-20 md:pt-12 md:pb-4">
        <TextFade direction="up" className="flex flex-col items-start sm:items-center w-full justify-between gap-6 md:flex-row  md:items-start">
          <p className="[font-family:'SF_Pro-Light',Helvetica] font-light text-[#f9f9db] text-lg sm:text-xl text-center tracking-[-0.40px] leading-[30px] whitespace-nowrap">
            © 2025 Future Nine. All rights reserved.
          </p>

          <nav className="inline-flex items-start gap-6">
            {legalLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base tracking-[-0.32px] leading-[normal] whitespace-nowrap hover:text-[#f9f9db] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </TextFade>
      </div>

      <div className="w-full h-auto bg-[linear-gradient(160deg,rgba(9,8,17,0.5)_0%,rgba(255,255,255,1)_28%,rgba(9,8,17,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] opacity-10 [font-family:'SF_Pro-Black',Helvetica] font-black text-transparent text-[85px] sm:text-[120px] md:text-[160px] lg:text-[200px] xl:text-[290.9px] text-center tracking-[-10px] md:tracking-[10px] overflow-hidden leading-[0.8]">
        CLUTHED
      </div>
    </footer>
  );
};
