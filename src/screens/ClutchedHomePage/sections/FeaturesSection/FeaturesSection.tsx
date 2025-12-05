import React, { useLayoutEffect, useMemo, useRef } from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { gsap } from "gsap";
import { TextFade } from "@/components/animation/TextFade";
import Lottie from "lottie-react";
import AIPower from "../../../../../public/Animations/AIPower.json";
import AIPower2 from "../../../../../public/Animations/animation3.json";

export const FeaturesSection = (): JSX.Element => {
  return (
    <div className="flex flex-col items-center w-full max-w-[1290px] gap-8 px-4 py-0 sm:py-12 md:gap-12 sm:px-6 md:px-8 lg:px-0 md:py-16 xl:py-20">
      <TextFade
        direction="up"
        className="flex flex-col items-center gap-4 md:gap-6 w-full max-w-[595px] px-0 sm:px-4"
      >
        <h2 className="[text-shadow:4px_4px_20px_#b2862d66] font-domaine-display font-semibold text-white text-3xl md:text-4xl xl:text-[46px] text-center tracking-[0.46px] leading-tight md:leading-[51.4px]">
          A strong financial foundation
        </h2>
        <div className="w-[250px] sm:w-[80%] md:w-[438px] h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />

        <p className="w-full max-w-[566px] [font-family:'SF_Pro-Regular',Helvetica] font-normal text-c-4c-4c-4 text-base md:text-lg xl:text-xl text-center leading-6 md:leading-7 tracking-[0]">
          Traditional banks force everyone into the same box—we build features
          specifically for how modern businesses operate.
        </p>
      </TextFade>

      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 md:gap-8 place-items-center">
        <div data-aos="fade-up" data-aos-duration="700" data-aos-delay="0">
          <FeatureCardStub
            animation={AIPower2}
            title="Secure by Design"
            description="Bank confidently with SOC 2 Type II certification, PCI DSS compliance, multi-factor authentication, and FDIC insurance through federally regulated bank partners"
          />
        </div>
        <div data-aos="fade-up" data-aos-duration="700" data-aos-delay="150">
          <FeatureCardAnimated />
        </div>
        <div data-aos="fade-up" data-aos-duration="700" data-aos-delay="300">
          <FeatureCardStub
            animation={AIPower}
            title="AI-Powered Intelligence"
            description="Banking assistant powered by GPT-4 handles transactions
                through natural language, detects fraud in real-time, and
                provides predictive analytics."
          />
        </div>
      </div>
    </div>
  );
};

interface FeatureCardStubProps {
  animation?: object;
  title: string;
  description: string; // Lottie animation data type
}

const FeatureCardStub = ({
  animation,
  title,
  description,
}: FeatureCardStubProps) => (
  <div className="card-moving-border rounded-[30px] speed-normal p-[1px] relative w-[90vw] sm:w-[350px] md:w-[330px] lg:w-[405.33px]">
    <Card className="w-full h-[453px] border-0 rounded-[30px] relative z-10 bg-black">
      <CardContent className="relative w-full h-full p-0 rounded-[30px]">
        <div className="top-2.5 left-2.5 w-[85px] h-[70px] opacity-50 absolute flex rounded-[30px] overflow-hidden">
          <div className="mt-[-169.0px] w-[122.88px] h-[655.23px] ml-[162.1px] bg-[#e8f4ff] rotate-[-61.76deg] blur-[58.55px]" />
        </div>
        <div className="h-[453px] flex flex-col gap-[0.2px] rounded-[30px] overflow-hidden shadow-[inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(95,55,17,0.01)_0%,rgba(135,85,36,0.01)_23%,rgba(172,124,62,0.01)_50%,rgba(204,171,99,0.01)_80%,rgba(229,204,124,0.01)_100%)] absolute top-0 left-0 w-full">
          <div className="h-[254px] flex items-center justify-center relative mt-[-0.2px] rounded-[30px] overflow-hidden">
            <img
              className="absolute top-px left-0 w-full h-[188px] rounded-l-[30px]"
              alt="Mask group"
              src="/mask-group.png"
              loading="lazy"
            />
            <div className="absolute top-[calc(50.00%_-_49px)] left-[calc(50.00%_-_48px)] w-[98px] h-[98px] bg-[#eabeff4c] rounded-[30px] blur-[21px]" />
            {/* Animation */}
            <Lottie
              animationData={animation || AIPower}
              loop={true}
              autoplay={true}
              className="w-full"
            />
          </div>
          <div className="flex mr-[0.3px] flex-1 max-h-[185px] flex-col w-full items-start gap-6 pt-0 pb-6 px-6">
            <div className="w-[80%] mx-auto h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
            <TextFade
              direction="up"
              className="flex flex-col items-start self-stretch w-full gap-2"
            >
              <h3 className="self-stretch [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-xl sm:text-2xl tracking-[0] leading-[31.2px]">
                {title}
              </h3>
              <p className="self-stretch [font-family:'SF_Pro-Regular',Helvetica] font-normal text-zinc-400 text-sm sm:text-base tracking-[0] leading-6">
                {description}
              </p>
            </TextFade>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
);

const FeatureCardAnimated = () => {
  // refs for individual card DOM nodes
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  // container ref for measurements (optional)
  const containerRef = useRef<HTMLDivElement | null>(null);
  // percentages to display
  const percentages = useMemo(
    () => ["Instant Virtual Card", "Earn 2% Cashback", "Real time tracking"],
    []
  );

  useLayoutEffect(() => {
    // ensure we have all 3 refs
    if (
      !cardRefs.current ||
      cardRefs.current.length < 3 ||
      cardRefs.current.some((c) => c == null)
    ) {
      return;
    }

    const elems = cardRefs.current as HTMLDivElement[]; // non-null asserted for easier typing

    // compute height/offset using first element (fallback to 80 if not available)
    const cardHeight = elems[0]?.offsetHeight || 80;
    const yOffset = cardHeight * 0.6; // tune as needed

    // set initial stacked positions (top, middle, bottom)
    gsap.set(elems[0], { y: -yOffset, scale: 0.8, opacity: 0.45, zIndex: 1 });
    gsap.set(elems[1], { y: 0, scale: 1, opacity: 1, zIndex: 10 });
    gsap.set(elems[2], { y: yOffset, scale: 0.8, opacity: 0.45, zIndex: 1 });

    // timeline that cycles the three cards
    const tl = gsap.timeline({
      repeat: -1,
      defaults: {
        duration: 0.3,
        ease: "none",
        force3D: true,
      },
    });

    function cycleOnce() {
      // animate top -> middle, middle -> bottom, bottom -> top
      tl.to(elems[0], { y: 0, scale: 1, opacity: 1, zIndex: 10 }, 0);
      tl.to(elems[1], { y: yOffset, scale: 0.8, opacity: 0.45, zIndex: 1 }, 0);
      tl.to(elems[2], { y: -yOffset, scale: 0.8, opacity: 0.45, zIndex: 1 }, 0);

      // after animation finishes, rotate the refs array so next cycle animates the correct DOM nodes
      tl.call(() => {
        // rotate the array in place: move first to end
        const first = elems.shift()!;
        elems.push(first);
        // After reordering our references we must immediately set positional transforms to match visual stack
        // This prevents jumpy visuals when timeline loops:
        gsap.set(elems[2], {
          y: -yOffset,
          scale: 0.8,
          opacity: 0.45,
          zIndex: 1,
        });
        gsap.set(elems[1], { y: 0, scale: 1, opacity: 1, zIndex: 10 });
        gsap.set(elems[0], {
          y: yOffset,
          scale: 0.8,
          opacity: 0.45,
          zIndex: 1,
        });
      });

      // pause for 3s between cycles
      tl.to({}, { duration: 3 });
    }

    // build a repeating sequence: call cycleOnce repeatedly on the timeline
    // but we only need one call because timeline repeats infinitely
    cycleOnce();

    // start playing
    tl.play();

    return () => {
      tl.kill();
      gsap.set(elems, { clearProps: "all" });
    };
  }, []);

  return (
    <div className="card-moving-border rounded-[30px] speed-normal p-[1px] relative w-[90vw] sm:w-[350px] md:w-[330px] lg:w-[405.33px]">
      <Card className="w-full h-[453px] border-0 rounded-[30px] relative z-10 bg-black">
        <CardContent className="relative w-full h-full p-0 rounded-[30px]">
          <div className="h-[453px] flex flex-col gap-[0.2px] rounded-[30px] overflow-hidden shadow-[inset_20px_20px_84px_#c786201a,inset_-20px_-20px_44px_#d5c48f14] backdrop-blur-[77px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(77px)_brightness(100%)] bg-[linear-gradient(180deg,rgba(95,55,17,0.01)_0%,rgba(135,85,36,0.01)_23%,rgba(172,124,62,0.01)_50%,rgba(204,171,99,0.01)_80%,rgba(229,204,124,0.01)_100%)] absolute top-0 left-0 w-full">
            <div
              ref={containerRef}
              className="h-[254px] relative mt-[-0.2px] rounded-[30px] overflow-hidden flex flex-col items-center justify-center"
            >
              {/* the three animated cards */}
              {percentages.map((p, idx) => (
                <div
                  key={p}
                  // store a ref for GSAP to animate
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="anim-card absolute rounded-[20px] bg-[linear-gradient(135deg,rgba(255,255,255)_0%,transparent_60%)] p-[1px] pointer-events-none"
                  style={{ width: 220, height: 84 }} // fixed size helps with consistent measurements
                >
                  <div className="p-[10px] bg-[#574929] rounded-[19px] w-full h-full flex items-center justify-center">
                    <div className="relative w-[200px] h-[60px] bg-[linear-gradient(116deg,rgba(80,44,12,1)_0%,rgba(163,106,51,1)_47%,rgba(238,217,136,1)_100%)] rounded-[20px] flex items-center justify-center">
                      <span className="[font-family:'SF_Pro-Semibold',Helvetica] font-semibold text-white text-[18px] tracking-[-0.2px]">
                        {p}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex mr-[0.3px] flex-1 max-h-[185px] flex-col w-full items-start gap-6 pt-0 pb-6 px-6">
              <div className="w-[80%] mx-auto h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
              <TextFade
                direction="up"
                className="flex flex-col items-start self-stretch w-full gap-2"
              >
                <h3 className="self-stretch [font-family:'SF_Pro-Bold',Helvetica] font-bold text-white text-xl sm:text-2xl tracking-[0] leading-[31.2px]">
                  Reward Your Business
                </h3>
                <p className="self-stretch [font-family:'SF_Pro-Regular',Helvetica] font-normal text-zinc-400 text-sm sm:text-base tracking-[0] leading-6">
                  Unlimited virtual and physical cards with 2% cashback on all spending. Set granular controls and spending limits for every card.
                </p>
              </TextFade>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
