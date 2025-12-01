import React from "react";
import { Button } from "../../../../../components/ui/button";
import { Card, CardContent } from "../../../../../components/ui/card";

export const SecureSection = (): JSX.Element => {
  return (
    <div className="flex flex-col w-full items-start gap-2.5 px-20 py-40 relative">
      <Card className="relative w-full rounded-[70px] overflow-hidden shadow-[inset_0px_4px_157px_#e5cc7c] bg-[linear-gradient(116deg,rgba(255,255,255,1)_0%,rgba(255,241,227,1)_100%)] border-0">
        <CardContent className="relative w-full h-[678px] p-0">
          <img
            className="absolute top-[429px] left-[314px] w-[127px] h-[249px]"
            alt="Group"
            src="/BusinessSection/group-1171274955.png"
          />

          <img
            className="absolute top-0 left-[530px] w-[127px] h-[312px]"
            alt="Group"
            src="/BusinessSection/group-1171274958.png"
          />

          <img
            className="absolute top-[457px] left-10 w-[127px] h-[221px]"
            alt="Group"
            src="/BusinessSection/group-1171274957.png"
          />

          <div className="absolute top-[calc(50.00%_-_259px)] left-[684px] w-[516px] h-[518px] bg-black rounded-[40px] overflow-hidden">
            <img
              className="absolute top-0 left-24 w-[420px] h-[473px]"
              alt="Group"
              src="/BusinessSection/group-1171274758.png"
            />

            <img
              className="absolute top-0 left-0 w-[516px] h-[518px]"
              alt="Freepik dark clean"
              src="/BusinessSection/freepik--dark-clean-030303-background-centered-floating-gla--290.png"
            />

            <Card className="w-[468px] absolute top-[335px] left-[calc(50.00%_-_234px)] bg-[#ffffff4c] rounded-[20px] overflow-hidden backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] border-0">
              <CardContent className="flex flex-col items-start gap-2.5 p-6">
                <div className="relative flex flex-col items-start w-full gap-2">
                  <h3 className="relative w-full mt-[-1.00px] font-card-h2 font-[number:var(--card-h2-font-weight)] text-black text-[length:var(--card-h2-font-size)] tracking-[var(--card-h2-letter-spacing)] leading-[var(--card-h2-line-height)] [font-style:var(--card-h2-font-style)]">
                    Secured &amp; Safe Payments
                  </h3>

                  <p className="relative w-full opacity-70 font-p-2 font-[number:var(--p-2-font-weight)] text-app-background text-[length:var(--p-2-font-size)] tracking-[var(--p-2-letter-spacing)] leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)]">
                    By and large, credit cards are easily the most secure and
                    safe payment method to use when you shop online. credit cards
                    most secure.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex flex-col w-[501px] items-start gap-[52px] absolute top-[calc(50.00%_-_120px)] left-20">
            <div className="relative flex flex-col items-start justify-center w-full gap-5">
              <h2 className="w-[491px] font-h-2 text-neutral-900 text-[length:var(--h-2-font-size)] tracking-[var(--h-2-letter-spacing)] relative mt-[-1.00px] font-[number:var(--h-2-font-weight)] leading-[var(--h-2-line-height)] [font-style:var(--h-2-font-style)]">
                Enterprise Security
              </h2>

              <p className="relative w-full font-p-2 font-[number:var(--p-2-font-weight)] text-neutral-500 text-[length:var(--p-2-font-size)] tracking-[var(--p-2-letter-spacing)] leading-[var(--p-2-line-height)] [font-style:var(--p-2-font-style)]">
                SSO/SAML support. IP whitelisting. Custom security policies. Audit
                logs for everything. Sleep soundly knowing your money is protected.
              </p>
            </div>

            <Button className="inline-flex items-center justify-center gap-2.5 px-4 py-3 relative rounded-[888px] border-[none] bg-[linear-gradient(116deg,rgba(80,44,12,1)_0%,rgba(163,106,51,1)_47%,rgba(238,217,136,1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[888px] before:[background:linear-gradient(339deg,rgba(255,255,255,0)_0%,rgba(255,255,255,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
              <span className="relative w-fit mt-[-1.00px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-white text-lg tracking-[0] leading-[normal] whitespace-nowrap">
                Get Started
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
