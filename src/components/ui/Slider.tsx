"use client";
import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

import { StyledCard } from "./StyledCard";

interface Card {
  image: string;
  name: string;
  role: string;
  quote: string;
}

export interface SliderProps {
  cards: Card[];
}

const Slider: React.FC<SliderProps> = ({ cards }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(Math.floor(cards.length / 2));

  // auto-play state
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const autoPlayInterval = 5000; // 5 seconds per slide
  const progressInterval = useRef<NodeJS.Timeout | null>(null);
  const autoPlayTimeout = useRef<NodeJS.Timeout | null>(null);

  // dragging
  const dragging = useRef(false);
  const startX = useRef(0);
  const dragDelta = useRef(0);

  // measurements
  const containerWidth = useRef(0);
  const cardWidth = useRef(300); // fallback
  const spacingRef = useRef(300);

  // visual functions
  const spacing = () => spacingRef.current;
  const zScale = (d: number) => Math.max(0.5, 1 - Math.abs(d) * 0.25);
  const opacityAmount = (d: number) => Math.min(6, Math.abs(d) * 20.5);
  const opacityFor = (d: number) => Math.max(0.15, 1 - Math.abs(d) * 0.35);

  // set refs
  const setCardRef = (el: HTMLDivElement | null, i: number) => {
    cardRefs.current[i] = el;
  };

  // measure sizes
  const measure = () => {
    if (!containerRef.current) return;
    containerWidth.current = containerRef.current.clientWidth;
    // measure first card (if present) for width
    const first = cardRefs.current.find(Boolean);
    if (first) cardWidth.current = (first as HTMLElement).clientWidth || 300;
    // set spacing relative to width and viewport
    const base = Math.max(220, cardWidth.current);
    // increased spacing for better card separation
    spacingRef.current = containerWidth.current < 768 ? base * 0.75 : base * 1.0;
  };

  // layout & animate with infinite rotation (only keep up to +/-2 visible)
  const layoutTo = (centerIndex: number, extraOffset = 0) => {
    if (!containerRef.current) return;
    const cw = containerWidth.current;
    const centerX = cw / 2;
    const s = spacing();
    const totalCards = cards.length;

    cards.forEach((_, i) => {
      const el = cardRefs.current[i];
      if (!el) return;

      // Calculate circular distance (shortest path around the carousel)
      let distance = i - centerIndex;

      // Normalize distance for infinite wrapping
      if (distance > totalCards / 2) {
        distance -= totalCards;
      } else if (distance < -totalCards / 2) {
        distance += totalCards;
      }

      // hide everything beyond 2 positions
      if (Math.abs(distance) > 2) {
        // send offscreen center and hide
        gsap.to(el, {
          x: centerX,
          scale: 0.82,
          opacity: 0,
          duration: 0.45,
          ease: "power3.out",
          overwrite: true,
          onStart() {
            el.style.zIndex = "0";
            el.style.pointerEvents = "none";
          },
          onComplete() {
            el.style.filter = "none";
            // keep it visually hidden but present for future layout
          },
        });
        return;
      }

      // visible range - calculate real x from center
      const x = centerX - (cardWidth.current / 2) + distance * s + extraOffset;
      const scale = zScale(distance);
      const opacity = opacityFor(distance);
      const blur = opacityAmount(distance);
      const zIndex = 200 - Math.abs(distance);

      gsap.to(el, {
        x,
        scale,
        opacity,
        duration: 0.5,
        ease: "power3.out",
        overwrite: true,
        onStart() {
          el.style.zIndex = String(zIndex);
          el.style.pointerEvents = "auto";
        },
        onComplete() {
          el.style.filter = blur > 0 ? `opacity(${blur}px)` : "none";
        },
      });
    });
  };

  // initial layout and on activeIndex change
  useLayoutEffect(() => {
    measure();
    layoutTo(activeIndex, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, cards.length]);

  // resize handler
  useLayoutEffect(() => {
    const onResize = () => {
      measure();
      layoutTo(activeIndex, 0);
    };
    window.addEventListener("resize", onResize);
    // ensure measure on mount
    onResize();
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, cards.length]);

  // pointer handling
  useLayoutEffect(() => {
    const cont = containerRef.current;
    if (!cont) return;

    const onPointerDown = (e: PointerEvent) => {
      setIsAutoPlaying(false);
      dragging.current = true;
      startX.current = e.clientX;
      dragDelta.current = 0;
      try {
        cont.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      dragDelta.current = e.clientX - startX.current;
      // live layout during drag
      layoutTo(activeIndex, dragDelta.current);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging.current) return;
      dragging.current = false;
      // compute shift; positive dragDelta means user moved pointer right,
      // so the content moved right and we should shift active index LEFT (decrease)
      const s = spacing();
      const rawShift = Math.round(dragDelta.current / s);
      let newIndex = activeIndex - rawShift;

      // Wrap around for infinite rotation
      newIndex = ((newIndex % cards.length) + cards.length) % cards.length;

      // small threshold to avoid accidental tiny drags
      const threshold = s * 0.18;
      const finalIndex = Math.abs(dragDelta.current) > threshold ? newIndex : activeIndex;
      setActiveIndex(finalIndex);

      // animate final snap
      layoutTo(finalIndex, 0);

      try {
        cont.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    };

    cont.addEventListener("pointerdown", onPointerDown);
    cont.addEventListener("pointermove", onPointerMove);
    cont.addEventListener("pointerup", onPointerUp);
    cont.addEventListener("pointercancel", onPointerUp);
    cont.addEventListener("pointerleave", onPointerUp);

    return () => {
      cont.removeEventListener("pointerdown", onPointerDown);
      cont.removeEventListener("pointermove", onPointerMove);
      cont.removeEventListener("pointerup", onPointerUp);
      cont.removeEventListener("pointercancel", onPointerUp);
      cont.removeEventListener("pointerleave", onPointerUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, cards.length]);

  // keyboard nav with infinite wrapping
  useLayoutEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setIsAutoPlaying(false);
        setActiveIndex((s) => (s - 1 + cards.length) % cards.length);
      }
      if (e.key === "ArrowRight") {
        setIsAutoPlaying(false);
        setActiveIndex((s) => (s + 1) % cards.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cards.length]);

  // auto-play logic with progress bar
  useLayoutEffect(() => {
    // Clear any existing intervals/timeouts
    const clearTimers = () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
        progressInterval.current = null;
      }
      if (autoPlayTimeout.current) {
        clearTimeout(autoPlayTimeout.current);
        autoPlayTimeout.current = null;
      }
    };

    if (!isAutoPlaying) {
      clearTimers();
      setProgress(0);
      return;
    }

    // Reset progress
    setProgress(0);

    // Update progress bar every 50ms for smooth animation
    const progressStep = (50 / autoPlayInterval) * 100;
    progressInterval.current = setInterval(() => {
      setProgress((prev) => {
        const next = prev + progressStep;
        return next >= 100 ? 100 : next;
      });
    }, 50);

    // Move to next slide after interval
    autoPlayTimeout.current = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
      setProgress(0);
    }, autoPlayInterval);

    return () => {
      clearTimers();
    };
  }, [activeIndex, isAutoPlaying, cards.length, autoPlayInterval]);

  return (
    <section className="w-[100vw] h-[500px] sm:h-[550px] md:h-[600px] lg:h-[640px] xl:h-[550px] flex items-center justify-center relative">
      <div
        ref={containerRef}
        className="relative w-full h-full overflow-hidden select-none xl:overflow-visible"
        style={{ touchAction: "pan-y" }} // prevent vertical scroll capture
      >
        {cards.map((c, i) => (
          <div
            key={i}
            ref={(el) => setCardRef(el, i)}
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              transform: "translate(0, -50%)",
              willChange: "transform, opacity, filter",
              pointerEvents: "none", // will be toggled by layoutTo
            }}
            aria-hidden={i !== activeIndex}
          >
            <StyledCard

              image={c.image}
              name={c.name}
              role={c.role}
              quote={c.quote}
              isActive={i === activeIndex}
            />
          </div>
        ))}

        {/* Left shadow overlay */}
        <div className="absolute left-0 top-0 h-full w-[100px] sm:w-[150px] md:w-[200px] lg:w-[250px] xl:w-[300px] bg-gradient-to-r from-[#040406] via-[#040406]/80 to-transparent pointer-events-none z-30" />

        {/* Right shadow overlay */}
        <div className="absolute right-0 top-0 h-full w-[100px] sm:w-[150px] md:w-[200px] lg:w-[250px] xl:w-[300px] bg-gradient-to-l from-[#040406] via-[#040406]/80 to-transparent pointer-events-none z-30" />
      </div>

      {/* dot navigation */}
      <div className="absolute bottom-2 sm:bottom-4 md:bottom-6 lg:bottom-8 xl:-bottom-16 z-50 w-full h-[80px] sm:h-[100px] md:h-[110px] lg:h-[120px] xl:h-[140px] pt-4 sm:pt-5 md:pt-6 lg:pt-7 justify-center flex gap-1.5 sm:gap-2 items-center">
        {cards.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setIsAutoPlaying(false);
              setActiveIndex(i);
            }}
            className={`relative transition-all duration-300 rounded-full cursor-pointer overflow-hidden ${
              i === activeIndex
                ? "w-8 sm:w-10 md:w-11 lg:w-12 h-2.5 sm:h-3 bg-gray-600"
                : "w-2.5 sm:w-3 h-2.5 sm:h-3 bg-gray-500 hover:bg-gray-400"
            }`}
            aria-label={`Go to card ${i + 1}`}
            aria-current={i === activeIndex ? "true" : "false"}
          >
            {i === activeIndex && isAutoPlaying && (
              <div
                className="absolute top-0 left-0 h-full bg-white transition-all duration-[50ms] ease-linear rounded-full"
                style={{ width: `${progress}%` }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Slider;