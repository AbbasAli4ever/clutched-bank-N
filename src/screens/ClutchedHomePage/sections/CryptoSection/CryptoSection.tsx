import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import SolidButton from "@/components/ui/SolidButton";
import { gsap } from "gsap";
import NumberFlow from "@number-flow/react";
import OutlinedButton from "@/components/ui/OutlinedButton";
import { TextFade } from "@/components/animation/TextFade";

export const CryptoSection = (): JSX.Element => {
  const [btcValue, setBtcValue] = useState("0.0043");
  const [usdValue, setUsdValue] = useState("447.71");
  const [editingField, setEditingField] = useState<"btc" | "usd" | null>(null);
  const glowRef = useRef(null);
  const [currentValueIndex, setCurrentValueIndex] = useState(0);
  const [aosAnimation, setAosAnimation] = useState("fade-left");

  // Mock BTC to USD conversion rate
  const BTC_TO_USD_RATE = 104095;

  // Dummy values for animation
  const dummyValues = [
    { btc: "0.0043", usd: "447.71" },
    { btc: "0.0125", usd: "1301.19" },
    { btc: "0.0089", usd: "926.45" },
    { btc: "0.0201", usd: "2092.31" },
    { btc: "0.0067", usd: "697.44" },
  ];

  const handleBtcChange = (value: string) => {
    // Limit to 10 digits (excluding decimal point)
    if (value.replace(".", "").length > 10) return;

    setBtcValue(value);
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue > 0) {
      const calculatedUsd = (numValue * BTC_TO_USD_RATE).toFixed(2);
      setUsdValue(calculatedUsd);
    } else if (value === "" || numValue === 0) {
      setUsdValue("0");
    }
  };

  const handleUsdChange = (value: string) => {
    // Limit to 10 digits (excluding decimal point)
    if (value.replace(".", "").length > 10) return;

    setUsdValue(value);
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue > 0) {
      const calculatedBtc = (numValue / BTC_TO_USD_RATE).toFixed(8);
      setBtcValue(calculatedBtc);
    } else if (value === "" || numValue === 0) {
      setBtcValue("0");
    }
  };

  const formatDisplayValue = (value: string) => {
    const num = parseFloat(value);
    if (isNaN(num) || num === 0) return 0;
    return num;
  };

  // Set responsive AOS animation
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setAosAnimation("fade-up");
      } else {
        setAosAnimation("fade-left");
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Animate through dummy values when not editing
  useEffect(() => {
    if (editingField) return; // Don't animate when user is editing

    const interval = setInterval(() => {
      setCurrentValueIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % dummyValues.length;
        setBtcValue(dummyValues[nextIndex].btc);
        setUsdValue(dummyValues[nextIndex].usd);
        return nextIndex;
      });
    }, 3000); // Change values every 3 seconds

    return () => clearInterval(interval);
  }, [editingField]);

  useLayoutEffect(() => {
    const glowElement = glowRef.current;

    if (glowElement) {
      gsap.to(glowElement, {
        scale: 0.6,
        repeat: -1,
        yoyo: true,
        duration: 4,
        ease: "power1.inOut",
      });
    }
  }, []);

  return (
    <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-12 px-4 sm:px-6 md:px-12 lg:px-16 xl:px-20 py-20 md:py-32 xl:py-[200px]">
      <div className="w-full xl:w-[616px] flex flex-col items-start gap-6 md:gap-8" data-aos="fade-right" data-aos-duration="700">
        <TextFade direction="up" className="flex flex-col items-start w-full gap-3">
          <h2 className="w-full max-w-[433px] [text-shadow:4px_4px_20px_#b2862d66] font-domaine-display font-semibold text-white text-2xl md:text-4xl xl:text-[46px] tracking-[0.46px] leading-tight md:leading-[51.4px]">
            Crypto
            <br />
            Infrastructure Built In
          </h2>
          <p className="w-full max-w-[508px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base md:text-lg xl:text-xl tracking-[0] leading-6 md:leading-7">
            Seamlessly convert between fiat and crypto directly inside your
            Clutched account.Trade Bitcoin, Ethereum, USDC, and USDT with
            institutional-grade security through Fireblocks.
          </p>
        </TextFade>

        <TextFade direction="up" className="w-full">
          <div className="flex flex-row items-start w-full gap-2 sm:flex-row sm:gap-5 sm:w-auto">
            <SolidButton className="w-full sm:w-auto">Open Account</SolidButton>
            <OutlinedButton className="w-full sm:w-auto">
              Contact Sales
            </OutlinedButton>
          </div>
        </TextFade>
      </div>
      <div className="relative w-full lg:w-auto" data-aos={aosAnimation} data-aos-duration="700" data-aos-easing="ease-out-cubic">
      <div
          ref={glowRef}
          className="absolute inset-0 bg-[#7a653d] rounded-full blur-[150px] opacity-50"
        ></div>
      <div className="card-moving-border rounded-[30px] speed-normal p-[2px] relative">

        <Card
          className="flex flex-col w-full lg:w-[500px] xl:w-[616px] max-w-[616px] items-end gap-6 p-6 md:p-8 xl:p-12 rounded-[30px] relative z-10"
          style={{
            background: `linear-gradient(to bottom, rgba(4, 4, 6, 1) 0%, rgb(31, 26, 15,1) 50%, rgba(4, 4, 6, 1) 100%)`,
          }}
        >
          {/* Card content */}

          <CardContent className="flex flex-col items-center w-full gap-4 p-0">
            <div className="relative flex h-[129px] sm:h-[159px] items-start justify-between p-6 w-full bg-[#140f05] rounded-[20px]">
              <div className="flex flex-col items-start flex-1 gap-2 sm:gap-6">
                <div className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-[#d9b469] text-xs tracking-[1.00px] leading-[15.6px]">
                  Swap
                </div>
                <div className="relative flex flex-col items-start w-full gap-0 sm:gap-3">
                  <div className="flex items-center [font-family:'SF_Pro-Bold',Helvetica] font-normal text-3xl sm:text-4xl md:text-5xl tracking-[-0.96px] leading-[52px]">
                    {editingField === "btc" ? (
                      <input
                        type="number"
                        value={btcValue}
                        onChange={(e) => handleBtcChange(e.target.value)}
                        onFocus={() => setEditingField("btc")}
                        onBlur={() => setEditingField(null)}
                        className="w-full max-w-[300px] p-0 font-bold text-[#f9eadb] bg-transparent border-none outline-none appearance-none tracking-[-0.46px] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none caret-white"
                        step="0.0001"
                        autoFocus
                      />
                    ) : (
                      <NumberFlow
                        value={formatDisplayValue(btcValue)}
                        format={{
                          useGrouping: false,
                          minimumFractionDigits: 4,
                          maximumFractionDigits: 4
                        }}
                        className="w-full max-w-[300px] font-bold text-[#f9eadb] tracking-[-0.46px] cursor-pointer"
                        onClick={() => setEditingField("btc")}
                      />
                    )}
                  </div>

                </div>
                
              </div>
              <div className="flex items-start gap-4 p-0 sm:p-2 bg-[#140f05] rounded-[555px]">
                <div className="flex items-center gap-1">
                  <img className="w-4 h-4" alt="Btc" src="/btc.svg" />
                  <div className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-c-4c-4c-4 text-sm tracking-[0] leading-6 whitespace-nowrap">
                    BTC
                  </div>
                </div>
                <img
                  className="w-5 h-5"
                  alt="Chevron down"
                  src="/chevron-down.svg"
                />
              </div>
              <div className="absolute bottom-2 [font-family:'SF_Pro-Light',Helvetica] font-normal text-sm tracking-[0] leading-6">
                    <span className="font-light text-[#c4c4c4]">
                      Available:
                    </span>
                    <span className="font-light text-[#f9eadb]">
                      {" "}
                      BTC 0.154322
                    </span>
                  </div>
            </div>

            <div className="relative flex h-[129px] sm:h-[159px] items-start justify-between p-6 w-full bg-[#140f05] rounded-[20px]">
              <div className="flex flex-col items-start flex-1 gap-2 sm:gap-6">
                <div className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-[#d9b469] text-xs tracking-[1.00px] leading-[15.6px]">
                  Get
                </div>
                <div className="relative flex flex-col items-start w-full gap-3 ">
                  <div className="flex items-center [font-family:'SF_Pro-Bold',Helvetica] font-normal text-3xl sm:text-4xl md:text-5xl tracking-[-0.96px] leading-[52px]">
                    {editingField === "usd" ? (
                      <input
                        type="number"
                        value={usdValue}
                        onChange={(e) => handleUsdChange(e.target.value)}
                        onFocus={() => setEditingField("usd")}
                        onBlur={() => setEditingField(null)}
                        className="w-full max-w-[300px] p-0 font-bold text-[#f9eadb] bg-transparent border-none outline-none appearance-none tracking-[-0.46px] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none caret-white"
                        step="0.01"
                        autoFocus
                      />
                    ) : (
                      <NumberFlow
                        value={formatDisplayValue(usdValue)}
                        format={{
                          useGrouping: false,
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2
                        }}
                        className="w-full max-w-[300px] font-bold text-[#f9eadb] tracking-[-0.46px] cursor-pointer"
                        onClick={() => setEditingField("usd")}
                      />
                    )}

                  </div>

                </div>
              </div>
              <div className="flex items-center gap-4 p-0 sm:p-2 bg-[#140f05] rounded-[555px]">
                <div className="flex items-center gap-1">
                  <img
                    className="w-4 h-4"
                    alt="Cryptocurrency usd"
                    src="/cryptocurrency-usd.svg"
                  />
                  <div className="[font-family:'SF_Pro-Medium',Helvetica] font-medium text-c-4c-4c-4 text-sm tracking-[0] leading-6 whitespace-nowrap">
                    USD
                  </div>
                </div>
                <img
                  className="w-5 h-5"
                  alt="Chevron down"
                  src="/chevron-down.svg"
                />
              </div>
               <div className="absolute bottom-2 [font-family:'SF_Pro-Light',Helvetica] font-normal text-sm tracking-[0] leading-6">
                    <span className="font-light text-[#c4c4c4]">
                      Available:
                    </span>
                    <span className="font-light text-[#f9eadb]">
                      {" "}
                      $123,216.00
                    </span>
                  </div>
            </div>

            <div className="flex items-center justify-center p-[5px] sm:p-[14.36px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#f9eadb] rounded-[79px] border-[5px] sm:border-[13px] border-solid border-[#281e0a]">
              <img
                className="w-[15px] sm:w-[34.47px] h-[15px] sm:h-[34.47px]"
                alt="Convert"
                src="/convert.svg"
              />
            </div>
          </CardContent>
        </Card>
      </div>
      </div>
    </div>
  );
};
