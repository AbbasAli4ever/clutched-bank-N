"use client";
import React from "react";
import Lottie from "lottie-react";
import animationData from "../../../../../public/Animations/animatiion.json"
export const ClutchedAnimSection = (): JSX.Element => {
  return (
    <div className="flex items-start justify-center w-full py-10">
      <Lottie
        animationData={animationData}
        loop={true}
        autoplay={true}
        className="w-full h-[500px]"
      />
    </div>
  );
};
