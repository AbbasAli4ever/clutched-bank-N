"use client";
import React from "react";
import Lottie from "lottie-react";
import animationData from "../../../../../public/Animations/animatiion.json"
export const ClutchedAnimSection = (): JSX.Element => {
  return (
    <div className="flex items-start justify-center w-full max-w-[1400px] py-0 sm:py-10">
      <Lottie
        animationData={animationData}
        loop={true}
        autoplay={true}
        className="w-full h-auto "
      />
    </div>
  );
};
