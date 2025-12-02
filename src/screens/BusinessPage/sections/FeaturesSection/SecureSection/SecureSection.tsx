import React from "react";
import { Button } from "../../../../../components/ui/button";
import { Card, CardContent } from "../../../../../components/ui/card";

export const SecureSection = (): JSX.Element => {
  return (
    <div className="flex flex-col w-full max-w-[1400px] items-start gap-2.5 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 py-10 sm:py-16 md:py-24 lg:py-32 xl:py-40 relative">
      <Card className="relative w-full rounded-[30px] sm:rounded-[40px] md:rounded-[50px] lg:rounded-[60px] xl:rounded-[70px] overflow-hidden shadow-[inset_0px_4px_157px_#e5cc7c] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] border-0">
        <CardContent className="relative w-full h-auto min-h-[400px] sm:min-h-[500px] md:min-h-[600px] lg:h-[650px] xl:h-[678px] p-0">
          {/* Decorative images - hidden on mobile and small screens */}
          <img
            className="hidden xl:block absolute top-[429px] left-[314px] w-[127px] h-[249px]"
            alt="Group"
            src="/BusinessSection/group-1171274955.png"
          />

          <img
            className="hidden xl:block absolute top-0 left-[530px] w-[127px] h-[312px]"
            alt="Group"
            src="/BusinessSection/group-1171274958.png"
          />

          <img
            className="hidden xl:block absolute top-[457px] left-10 w-[127px] h-[221px]"
            alt="Group"
            src="/BusinessSection/group-1171274957.png"
          />

          {/* Phone mockup section */}
          <div className="relative mx-auto my-8 sm:my-10 md:my-12 lg:absolute lg:top-[calc(50.00%_-_259px)] lg:left-auto lg:right-8 xl:left-[684px] w-[280px] h-[290px] sm:w-[320px] sm:h-[330px] md:w-[400px] md:h-[410px] lg:w-[480px] lg:h-[490px] xl:w-[516px] xl:h-[518px] bg-black rounded-[25px] sm:rounded-[30px] md:rounded-[35px] xl:rounded-[40px] overflow-hidden">
            <img
              className="absolute top-0 left-1/2 -translate-x-1/2 lg:left-24 lg:translate-x-0 w-[230px] h-[260px] sm:w-[270px] sm:h-[300px] md:w-[350px] md:h-[390px] lg:w-[400px] lg:h-[450px] xl:w-[420px] xl:h-[473px]"
              alt="Group"
              src="/BusinessSection/group-1171274758.png"
            />

            <img
              className="absolute top-0 left-0 w-full h-full"
              alt="Freepik dark clean"
              src="/BusinessSection/freepik--dark-clean-030303-background-centered-floating-gla--290.png"
            />

            <Card className="w-[calc(100%_-_24px)] sm:w-[calc(100%_-_32px)] md:w-[calc(100%_-_40px)] xl:w-[468px] absolute bottom-4 sm:bottom-5 md:bottom-6 xl:top-[335px] left-1/2 -translate-x-1/2 xl:left-[calc(50.00%_-_234px)] xl:translate-x-0 bg-[#ffffff4c] rounded-[15px] sm:rounded-[18px] xl:rounded-[20px] overflow-hidden backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] border-0">
              <CardContent className="flex flex-col items-start gap-2.5 p-3 sm:p-4 md:p-5 xl:p-6">
                <div className="relative flex flex-col items-start w-full gap-1.5 sm:gap-2">
                  <h3 className="relative w-full mt-[-1.00px] font-card-h2 font-[number:var(--card-h2-font-weight)] text-black text-sm sm:text-base md:text-lg xl:text-[length:var(--card-h2-font-size)] tracking-[var(--card-h2-letter-spacing)] leading-[var(--card-h2-line-height)] [font-style:var(--card-h2-font-style)]">
                    Secured &amp; Safe Payments
                  </h3>

                  <p className="relative w-full opacity-70 font-p-2 font-[number:var(--p-2-font-weight)] text-app-background text-xs sm:text-sm md:text-base xl:text-[length:var(--p-2-font-size)] tracking-[var(--p-2-letter-spacing)] leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)]">
                    By and large, credit cards are easily the most secure and
                    safe payment method to use when you shop online. credit cards
                    most secure.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Content section */}
          <div className="flex flex-col w-full px-4 sm:px-6 md:px-8 lg:w-[350px] xl:w-[501px] items-start gap-6 sm:gap-8 md:gap-10 lg:gap-[52px] relative lg:absolute lg:top-[calc(50.00%_-_120px)] lg:left-8 xl:left-20 pt-6 sm:pt-8 md:pt-10 lg:pt-0 pb-6 sm:pb-8 md:pb-10 lg:pb-0">
            <div className="relative flex flex-col items-start justify-center w-full gap-3 sm:gap-4 lg:gap-5">
              <h2 className="w-full lg:w-[350px] xl:w-[500px] font-h-2 text-neutral-900 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-[var(--h-2-letter-spacing)] relative mt-[-1.00px] leading-[var(--h-2-line-height)] [font-style:var(--h-2-font-style)]">
                Enterprise Security
              </h2>

              <p className="relative w-full font-p-2 font-[number:var(--p-2-font-weight)] text-neutral-500 text-sm sm:text-base md:text-lg xl:text-[length:var(--p-2-font-size)] tracking-[var(--p-2-letter-spacing)] leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)]">
                SSO/SAML support. IP whitelisting. Custom security policies. Audit
                logs for everything. Sleep soundly knowing your money is protected.
              </p>
            </div>

            <Button className="inline-flex items-center justify-center gap-2.5 px-4 py-4 sm:py-5 lg:py-6 relative rounded-[888px] border-[none] bg-[linear-gradient(116deg,rgba(80,44,12,1)_0%,rgba(163,106,51,1)_47%,rgba(238,217,136,1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[888px] before:[background:linear-gradient(339deg,rgba(255,255,255,0)_0%,rgba(255,255,255,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
              <span className="relative w-fit mt-[-1.00px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-base sm:text-lg tracking-[0] leading-[normal] whitespace-nowrap">
                Get Started
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
