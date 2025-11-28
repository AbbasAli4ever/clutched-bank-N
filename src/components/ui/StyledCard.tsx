import React, { useEffect, useRef } from "react";
import { Card, CardContent } from "./card";
import { ImQuotesLeft, ImQuotesRight } from "react-icons/im";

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
     <div className={`card-moving-border rounded-[30px] speed-normal p-[1px] relative ${isActive ? "scale-100 opacity-100" : "scale-80"}`}>
          <Card className={`w-[505.33px] h-[453px] border-0 rounded-[30px] relative z-10 bg-black overflow-hidden `}>
            <CardContent className="relative w-full h-full p-0 rounded-[30px]">
              {/* Golden glow effect at top */}
              <div className="absolute top-0 left-0 w-full h-[100px] bg-[#EEEDC4] rounded-full blur-[50px] opacity-40 z-0" />

              <div className="top-2.5 left-2.5 w-[85px] h-[70px] opacity-50 absolute flex rounded-[30px] overflow-hidden">
                <div className="mt-[-169.0px] w-[122.88px] h-[655.23px] ml-[162.1px] bg-[#e8f4ff] rotate-[-61.76deg] blur-[58.55px]" />
              </div>
              <div className="h-[453px] flex flex-col items-center justify-center gap-2 rounded-[30px] overflow-hidden shadow-[inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(95,55,17,0.01)_0%,rgba(135,85,36,0.01)_23%,rgba(172,124,62,0.01)_50%,rgba(204,171,99,0.01)_80%,rgba(229,204,124,0.01)_100%)] w-[505px] relative z-10">
                <div className="w-[75px] h-[75px] rounded-full overflow-hidden">
                  <img
                    src={image}
                    alt={name}
                    className="object-cover w-full h-full"
                  />
                </div>

                {/* Name */}
                <h3 className="text-2xl font-bold text-white">
                  {name}
                </h3>

                {/* Role */}
                <p className="text-sm text-gray-400">
                  {role}
                </p>

                {/* Quote + Text */}
                <div className="relative w-full mt-2 text-center">
                  {/* Left Quote */}
                  <span className="absolute text-2xl text-white -top-8 left-5">
                  <ImQuotesLeft color="white"/>
                  </span>

                  <p className="px-7 text-[14px] leading-6 text-gray-300">
                    {quote}
                  </p>

                  {/* Right Quote */}
                  <span className="absolute text-2xl text-white -bottom-6 right-5">
                    <ImQuotesRight color="white"/>
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
  );
};