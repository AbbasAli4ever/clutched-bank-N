"use client";

import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import SolidButton from "./ui/SolidButton";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Business", href: "/business" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
];

export const Navigation = (): JSX.Element => {
  const pathname = usePathname();
  const [activeLink, setActiveLink] = useState("");

  useEffect(() => {
    const currentItem = navigationItems.find(item => item.href === pathname);
    if (currentItem) {
      setActiveLink(currentItem.label);
    } else if (pathname === "/") {
      setActiveLink("Home");
    }
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-[9999] flex items-center justify-between w-full px-24 py-5 bg-transparent">
      <img className="w-[260px]" alt="Subtraction" src="/subtraction-5-1.svg" />

      <nav className="flex w-auto py-2.5 px-3 items-center justify-center rounded-[30px] shadow-[inset_20px_20px_84px_#6620c71a,inset_-20px_-20px_44px_#d58fb014] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(236,218,170,0.1)_0%,rgba(236,219,170,0.1)_100%)]">
        {navigationItems.map((item) =>
          activeLink === item.label ? (
            <Link
              key={item.label}
              className="inline-flex items-center justify-center gap-2.5 px-4 py-2.5 bg-[#ffffff1a] rounded-[888px] border-[none] backdrop-blur-[2.0px] backdrop-brightness-[110%] [-webkit-backdrop-filter:blur(2.0px)_brightness(110%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.40),inset_1px_0_0_rgba(255,255,255,0.32),inset_0_-1px_1px_rgba(0,0,0,0.13),inset_-1px_0_1px_rgba(0,0,0,0.11)] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[888px] before:[background:linear-gradient(339deg,rgba(255,255,255,0)_0%,rgba(232,227,200,1)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none"
              href={item.href}
              onClick={() => setActiveLink(item.label)}
            >
              <span className="relative w-fit mt-[-1.00px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-[#f7f9db] text-lg tracking-[0] leading-[normal] whitespace-nowrap">
                {item.label}
              </span>
            </Link>
          ) : (
            <Link
              key={item.label}
              className="inline-flex items-center justify-center gap-2.5 px-4 py-2.5"
              href={item.href}
              onClick={() => setActiveLink(item.label)}
            >
              <span className="relative w-fit mt-[-1.00px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-[#f7f9db] text-lg tracking-[0] leading-[normal] whitespace-nowrap">
                {item.label}
              </span>
            </Link>
          ),
        )}
      </nav>

      <div className="flex w-[260px] items-center justify-end gap-0">
        <Button
          variant="ghost"
          className="h-auto w-[120px] px-4 py-3 rounded-[888px] hover:bg-transparent"
        >
          <span className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-[#e9dbf9] text-lg tracking-[0] leading-[normal] whitespace-nowrap">
            Sign In
          </span>
        </Button>

        <SolidButton>Get Started</SolidButton>
      </div>
    </header>
  );
};
