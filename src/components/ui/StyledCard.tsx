import React, { useEffect, useRef } from "react";
import { Card, CardContent } from "./card";
import { ImQuotesLeft, ImQuotesRight } from "react-icons/im";
import gsap from "gsap";

interface StyledCardProps {
  image: string;
  name: string;
  role: string;
  quote: string;
  isActive: boolean;
}



export const StyledCard: React.FC<StyledCardProps> = ({ image, name, role, quote, isActive }) => {
     const innerRef = useRef<HTMLDivElement | null>(null);

  // smooth scaling animation
  useEffect(() => {
    if (!innerRef.current) return;
    gsap.to(innerRef.current, {
      scale: isActive ? 1 : 0.8,
      duration: 0.45,
      ease: "power3.out",
    });
  }, [isActive]);
  return (
     <div className={`card-moving-border rounded-[20px] sm:rounded-[24px] md:rounded-[28px] xl:rounded-[30px] speed-normal p-[1px] relative ${isActive ? "scale-100 opacity-100" : "scale-80"}`}>
          <Card className={`w-[280px] h-[380px] sm:w-[340px] sm:h-[400px] md:w-[400px] md:h-[420px] lg:w-[460px] lg:h-[440px] xl:w-[505.33px] xl:h-[453px] border-0 rounded-[20px] sm:rounded-[24px] md:rounded-[28px] xl:rounded-[30px] relative z-10 bg-black overflow-hidden `}>
            <CardContent className="relative w-full h-full p-0 rounded-[20px] sm:rounded-[24px] md:rounded-[28px] xl:rounded-[30px]">
              {/* Golden glow effect at top */}
              <div className="absolute top-0 left-0 w-full h-[60px] sm:h-[70px] md:h-[80px] xl:h-[100px] bg-[#EEEDC4] rounded-full blur-[30px] sm:blur-[40px] xl:blur-[50px] opacity-40 z-0" />

              <div className="top-2 left-2 sm:top-2.5 sm:left-2.5 w-[60px] h-[50px] sm:w-[70px] sm:h-[60px] xl:w-[85px] xl:h-[70px] opacity-50 absolute flex rounded-[20px] sm:rounded-[24px] xl:rounded-[30px] overflow-hidden">
                <div className="mt-[-120px] w-[90px] h-[480px] sm:mt-[-140px] sm:w-[100px] sm:h-[550px] xl:mt-[-169.0px] xl:w-[122.88px] xl:h-[655.23px] ml-[120px] sm:ml-[140px] xl:ml-[162.1px] bg-[#e8f4ff] rotate-[-61.76deg] blur-[40px] sm:blur-[50px] xl:blur-[58.55px]" />
              </div>
              <div className="h-full flex flex-col items-center justify-center gap-1.5 sm:gap-2 rounded-[20px] sm:rounded-[24px] md:rounded-[28px] xl:rounded-[30px] overflow-hidden shadow-[inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[60px] sm:backdrop-blur-[70px] xl:backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(60px)_brightness(100%)] sm:[-webkit-backdrop-filter:blur(70px)_brightness(100%)] xl:[-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(95,55,17,0.01)_0%,rgba(135,85,36,0.01)_23%,rgba(172,124,62,0.01)_50%,rgba(204,171,99,0.01)_80%,rgba(229,204,124,0.01)_100%)] w-full relative z-10 px-3 sm:px-4 md:px-5 xl:px-0">
                <div className="w-[55px] h-[55px] sm:w-[60px] sm:h-[60px] md:w-[65px] md:h-[65px] xl:w-[75px] xl:h-[75px] rounded-full overflow-hidden">
                  <img
                    src={image}
                    alt={name}
                    className="object-cover w-full h-full"
                  />
                </div>

                {/* Name */}
                <h3 className="text-lg sm:text-xl md:text-xl lg:text-2xl xl:text-2xl font-bold text-white text-center px-2">
                  {name}
                </h3>

                {/* Role */}
                <p className="text-xs sm:text-sm text-gray-400 text-center px-2">
                  {role}
                </p>

                {/* Quote + Text */}
                <div className="relative w-full mt-1 sm:mt-1.5 md:mt-2 text-center">
                  {/* Left Quote */}
                  <span className="absolute text-lg sm:text-xl md:text-2xl text-white -top-6 sm:-top-7 md:-top-8 left-3 sm:left-4 md:left-5">
                  <ImQuotesLeft color="white"/>
                  </span>

                  <p className="px-5 sm:px-6 md:px-7 text-[12px] sm:text-[13px] md:text-[14px] leading-5 sm:leading-5 md:leading-6 text-gray-300">
                    {quote}
                  </p>

                  {/* Right Quote */}
                  <span className="absolute text-lg sm:text-xl md:text-2xl text-white -bottom-4 sm:-bottom-5 md:-bottom-6 right-3 sm:right-4 md:right-5">
                    <ImQuotesRight color="white"/>
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
  );
};