"use client";

import { useEffect, useRef } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface HeroTextProps {
  progress: MotionValue<number>;
}

interface BeatConfig {
  start: number;
  end: number;
  title: string;
  subtitle: string;
  align: "center" | "left" | "right";
  showCTA?: boolean;
}

const BEATS: BeatConfig[] = [
  {
    start: 0.0,
    end: 0.22,
    title: "Probably the best.",
    subtitle: "A legend, crafted since 1847.",
    align: "center",
  },
  {
    start: 0.25,
    end: 0.47,
    title: "Cold. Pure. Perfect.",
    subtitle: "Brewed with the finest Hallertau hops.",
    align: "left",
  },
  {
    start: 0.50,
    end: 0.72,
    title: "170 years of craft.",
    subtitle: "The same recipe. Uncompromised.",
    align: "right",
  },
  {
    start: 0.75,
    end: 0.97,
    title: "Taste the legend.",
    subtitle: "Find Carlsberg near you.",
    align: "center",
    showCTA: true,
  },
];

export default function HeroText({ progress }: HeroTextProps) {
  const elementsRef = useRef<(HTMLDivElement | null)[]>([]);

  const updateTextStyles = (p: number) => {
    BEATS.forEach((beat, index) => {
      const element = elementsRef.current[index];
      if (!element) return;

      const { start, end } = beat;
      const fadeInEnd = start + 0.12;
      const fadeOutStart = end - 0.12;

      let opacity = 0;
      let yOffset = 0;

      if (p >= start && p <= end) {
        // Calculate Opacity
        if (p < fadeInEnd) {
          // Fading in
          opacity = (p - start) / 0.12;
        } else if (p > fadeOutStart) {
          // Fading out
          opacity = 1 - (p - fadeOutStart) / 0.12;
        } else {
          // Fully visible
          opacity = 1;
        }

        // Calculate Y Offset (translateY)
        // Enter: translateY(20px) -> translateY(0)
        const enterProgress = Math.min((p - start) / 0.12, 1);
        const enterY = 20 * (1 - enterProgress);

        // Exit: translateY(0) -> translateY(-20px)
        const exitProgress = Math.min(Math.max((p - fadeOutStart) / 0.12, 0), 1);
        const exitY = -20 * exitProgress;

        yOffset = enterY + exitY;
      } else {
        opacity = 0;
        // Keep it at default translation when out of range
        yOffset = p < start ? 20 : -20;
      }

      // Apply styles directly to DOM elements
      element.style.opacity = opacity.toFixed(4);
      element.style.transform = `translateY(${yOffset.toFixed(2)}px)`;
      // Hide completely via visibility to prevent blocking interactions when not visible
      element.style.visibility = opacity > 0 ? "visible" : "hidden";
    });
  };

  // Run initial calculation once progress is available
  useEffect(() => {
    updateTextStyles(progress.get());
  }, [progress]);

  // Listen to changes on the smoothed scroll progress MotionValue
  useMotionValueEvent(progress, "change", (latest) => {
    updateTextStyles(latest);
  });

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-10 select-none">
      {BEATS.map((beat, index) => {
        // Alignment classes
        let alignmentClasses = "";
        let inlineStyles: React.CSSProperties = {};

        if (beat.align === "center") {
          alignmentClasses = "left-1/2 -translate-x-1/2 text-center items-center justify-center";
          inlineStyles = { top: "50%", transform: "translate(-50%, -50%)" };
        } else if (beat.align === "left") {
          alignmentClasses = "left-[8vw] text-left items-start justify-center";
          inlineStyles = { top: "50%", transform: "translateY(-50%)" };
        } else if (beat.align === "right") {
          alignmentClasses = "right-[8vw] text-right items-end justify-center";
          inlineStyles = { top: "50%", transform: "translateY(-50%)" };
        }

        return (
          <div
            key={index}
            ref={(el) => {
              elementsRef.current[index] = el;
            }}
            style={inlineStyles}
            className={`absolute flex flex-col max-w-[520px] w-full px-6 transition-opacity duration-75 ease-out ${alignmentClasses}`}
          >
            <h2 className="text-[clamp(2.5rem,7vw,5rem)] font-extrabold text-white/90 tracking-[-0.03em] leading-[1.05]">
              {beat.title}
            </h2>
            <p className="text-[clamp(1rem,2vw,1.25rem)] text-white/55 mt-4 font-normal leading-[1.6]">
              {beat.subtitle}
            </p>
            {beat.showCTA && (
              <button
                onClick={() => {
                  const statsSection = document.getElementById("stats-section");
                  if (statsSection) {
                    statsSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="pointer-events-auto cursor-pointer mt-8 px-10 py-3.5 text-[13px] font-semibold uppercase tracking-[0.15em] text-[#C8A84B] border border-[#C8A84B] bg-transparent hover:bg-[#C8A84B] hover:text-[#004B23] transition-all duration-300 active:scale-[0.98]"
              >
                Find a pint
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
