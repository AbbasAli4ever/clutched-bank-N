"use client";

import React, { useEffect, useRef, useCallback, useState } from "react";
import { gsap } from "gsap";

interface CardData {
  title: string;
  subtitle: string;
  badge: string;
}

const cardsData: CardData[] = [
  {
    title: "Instant Virtual Cards",
    subtitle: "Create unlimited cards",
    badge: "Earn 2% Cashback",
  },
  {
    title: "Smart Spending",
    subtitle: "Track your expenses",
    badge: "Save 20% Monthly",
  },
  {
    title: "Quick Transfers",
    subtitle: "Send money instantly",
    badge: "Zero Transfer Fees",
  },
];

export const AnimatedCards = React.memo(function AnimatedCards(): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const currentIndexRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const animateCards = useCallback(() => {
    const cards = cardsRef.current;
    if (!cards.length) return;

    const currentIndex = currentIndexRef.current;
    const totalCards = cards.length;
    const nextIndex = (currentIndex + 1) % totalCards;
    const prevIndex = (currentIndex - 1 + totalCards) % totalCards;

    const tl = gsap.timeline();

    tl.to(cards[currentIndex], {
      opacity: 0.4,
      scale: 0.85,
      zIndex: 1,
      duration: 0.6,
      ease: "power2.inOut",
      force3D: true,
    });

    tl.to(
      cards[nextIndex],
      {
        opacity: 1,
        scale: 1,
        zIndex: 10,
        duration: 0.6,
        ease: "power2.inOut",
        force3D: true,
      },
      "-=0.4"
    );

    tl.to(
      cards[prevIndex],
      {
        opacity: 0.4,
        scale: 0.85,
        zIndex: 1,
        duration: 0.6,
        ease: "power2.inOut",
        force3D: true,
      },
      "-=0.6"
    );

    currentIndexRef.current = nextIndex;
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const cards = cardsRef.current;
    if (!cards.length || !isVisible) return;

    gsap.set(cards, {
      opacity: 0.4,
      scale: 0.85,
      zIndex: 1,
      force3D: true,
    });

    gsap.set(cards[0], {
      opacity: 1,
      scale: 1,
      zIndex: 10,
      force3D: true,
    });

    intervalRef.current = setInterval(animateCards, 3000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isVisible, animateCards]);

  return (
    <div ref={containerRef} className="relative w-[405px] h-[254px]">
      {cardsData.map((card, index) => (
        <div
          key={index}
          ref={(el) => {
            cardsRef.current[index] = el;
          }}
          className="absolute top-0 left-0 w-full h-full flex items-center justify-center"
        >
          <div className="relative w-full h-full rounded-[20px] overflow-hidden">
            {/* Corner borders - white on top-left */}
            <div className="absolute top-0 left-0 w-12 h-12 pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-white" />
              <div className="absolute top-0 left-0 w-[2px] h-full bg-white" />
            </div>

            {/* Main gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#6B4E2B] via-[#8B6B3D] to-[#4A3420] rounded-[20px]" />

            {/* Content container */}
            <div className="relative z-10 w-full h-full flex flex-col items-center justify-center gap-4 p-8">
              {/* Top subtitle */}
              <p className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-[#E5DCC8]/60 text-sm tracking-wide">
                {card.subtitle}
              </p>

              {/* Main badge */}
              <div className="relative">
                {/* Background layers for depth */}
                <div className="absolute inset-0 bg-[#E5DCC8]/10 rounded-[20px] blur-xl translate-y-2" />
                <div className="absolute inset-0 bg-[#E5DCC8]/5 rounded-[20px] blur-2xl translate-y-4" />

                {/* Main badge content */}
                <div className="relative bg-gradient-to-br from-[#8B6B3D] to-[#6B4E2B] rounded-[20px] px-8 py-4 shadow-2xl">
                  {/* Top-left white border */}
                  <div className="absolute top-0 left-0 w-8 h-8">
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-white" />
                    <div className="absolute top-0 left-0 w-[2px] h-full bg-white" />
                  </div>

                  <p className="[font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-lg tracking-wide whitespace-nowrap">
                    {card.badge}
                  </p>
                </div>
              </div>

              {/* Bottom title */}
              <p className="[font-family:'SF_Pro-Regular',Helvetica] font-normal text-[#E5DCC8]/60 text-sm tracking-wide">
                {card.title}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
});
