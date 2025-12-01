import React from "react";

const footerLinks = {
  product: [
    { label: "Features", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Business", href: "#business" },
    { label: "Crypto", href: "#" },
  ],
  company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Security", href: "#" },
    { label: "Comliance", href: "#" },
  ],
  help: [
    { label: "FAQ", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "Support", href: "#" },
  ],
};

const legalLinks = [
  { label: "Term of Service", href: "#" },
  { label: "Privacy Policy", href: "#" },
];

export const SecuritySection = (): JSX.Element => {
  return (
    <footer className="w-full bg-[#030302] overflow-hidden relative">
      <div className="flex w-full items-start gap-40 p-20 border-b border-[#1e1e1e]">
        <div className="flex flex-col items-start gap-10 flex-1">
          <img
            className="w-[260px]"
            alt="Subtraction"
            src="/subtraction-5-1.svg"
          />

          <p className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-c-4c-4c-4 text-xs tracking-[-0.40px] leading-[18px]">
            Clutched Bank is a financial technology company, not a bank. Banking
            services provided by Column N.A. and Piermont Bank; Members FDIC.
            Crypto custody provided by Fireblocks. Clutched Bank is SOC 2 Type
            II certified and PCI DSS compliant.
          </p>
        </div>

        <div className="flex items-start justify-between flex-1 gap-8">
          <nav className="inline-flex flex-col items-start justify-center gap-6">
            <h3 className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-[#f9f9db] text-xl text-center tracking-[-0.40px] leading-[30px] whitespace-nowrap">
              Product
            </h3>

            <ul className="inline-flex flex-col items-start justify-center gap-4">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  {link.href.startsWith("#") ? (
                    <a
                      className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base tracking-[-0.32px] leading-[normal] whitespace-nowrap hover:text-[#f9f9db] transition-colors"
                      href={link.href}
                      rel="noopener noreferrer"
                      target={link.href === "#business" ? "_blank" : undefined}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <span className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base tracking-[-0.32px] leading-[normal] whitespace-nowrap">
                      {link.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <nav className="inline-flex flex-col items-start justify-center gap-6">
            <h3 className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-[#f9f9db] text-xl text-center tracking-[-0.40px] leading-[30px] whitespace-nowrap">
              Company
            </h3>

            <ul className="inline-flex flex-col items-start justify-center gap-4">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base tracking-[-0.32px] leading-[normal] whitespace-nowrap hover:text-[#f9f9db] transition-colors"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="inline-flex flex-col items-start justify-center gap-6">
            <h3 className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-[#f9f9db] text-xl text-center tracking-[-0.40px] leading-[30px] whitespace-nowrap">
              Help
            </h3>

            <ul className="inline-flex flex-col items-start justify-center gap-4">
              {footerLinks.help.map((link, index) => (
                <li key={index}>
                  <a
                    className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base tracking-[-0.32px] leading-[normal] whitespace-nowrap hover:text-[#f9f9db] transition-colors"
                    href={link.href}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="flex w-full items-start justify-between px-20 py-10">
        <p className="[font-family:'SF_Pro-Light',Helvetica] font-light text-[#f9f9db] text-xl text-center tracking-[-0.40px] leading-[30px] whitespace-nowrap">
          © 2025 Future Nine. All rights reserved.
        </p>

        <nav className="inline-flex items-start gap-6">
          {legalLinks.map((link, index) => (
            <a
              key={index}
              className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base tracking-[-0.32px] leading-[normal] whitespace-nowrap hover:text-[#f9f9db] transition-colors"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-full h-56 pointer-events-none">
        <div className="absolute w-full h-[96.38%] top-0 left-0 bg-[linear-gradient(108deg,rgba(9,8,17,1)_0%,rgba(255,255,255,1)_48%,rgba(9,8,17,1)_100%)] [-webkit-background-clip:text] bg-clip-text [-webkit-text-fill-color:transparent] [text-fill-color:transparent] opacity-10 [font-family:'SF_Pro-Black',Helvetica] font-black text-transparent text-[305.9px] text-center tracking-[0] leading-[336.5px] whitespace-nowrap">
          CLUTHED
        </div>
      </div>
    </footer>
  );
};
