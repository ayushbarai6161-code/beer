"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import HeroText from "./HeroText";

const TOTAL_FRAMES = 151;

interface CarlsbergCanvasProps {
  fitMode?: "cover" | "contain";
}

export default function CarlsbergCanvas({ fitMode = "cover" }: CarlsbergCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const indicatorRef = useRef<HTMLDivElement>(null);
  
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isOverlayHidden, setIsOverlayHidden] = useState(false);

  // useScroll tracks the scroll progress of the containerRef
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // useSpring smooths out the progress changes (prevents scroll jitter)
  const smoothedProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const drawImage = (img: HTMLImageElement, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Clear canvas before drawing
    ctx.clearRect(0, 0, width, height);

    const imgWidth = img.width;
    const imgHeight = img.height;

    // Calculate scale based on fitMode (cover vs contain)
    const scale = fitMode === "cover"
      ? Math.max(width / imgWidth, height / imgHeight)
      : Math.min(width / imgWidth, height / imgHeight);
      
    const drawWidth = imgWidth * scale;
    const drawHeight = imgHeight * scale;

    const x = (width - drawWidth) / 2;
    const y = (height - drawHeight) / 2;

    // Enable high quality image smoothing to prevent pixelation/blur
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, x, y, drawWidth, drawHeight);
  };

  const resizeCanvas = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    // Scale canvas width/height by device pixel ratio for High-DPI screens
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    // Scale drawing operations back down so they match layout dimensions
    ctx.scale(dpr, dpr);

    // Re-draw current frame after resize
    const latestProgress = smoothedProgress.get();
    const frameIndex = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(latestProgress * TOTAL_FRAMES)));
    const img = imagesRef.current[frameIndex];
    if (img && img.complete) {
      drawImage(img, canvas, ctx);
    }
  };

  // Preload all 151 images into memory
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const handleImageLoad = () => {
      loadedCount++;
      const progressPercent = Math.floor((loadedCount / TOTAL_FRAMES) * 100);
      setLoadProgress(progressPercent);

      if (loadedCount === TOTAL_FRAMES) {
        setIsLoaded(true);
        // Delay hiding the overlay slightly to let the fade-out CSS finish
        setTimeout(() => {
          setIsOverlayHidden(true);
          // Initial canvas resize and draw
          resizeCanvas();
        }, 800);
      }
    };

    const handleImageError = (index: number) => {
      console.warn(`Failed to load frame_${index}.webp`);
      // Count it as loaded to prevent blocking the loader completely
      handleImageLoad();
    };

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/sequence/frame_${i}.webp`;
      img.onload = handleImageLoad;
      img.onerror = () => handleImageError(i);
      loadedImages.push(img);
    }

    imagesRef.current = loadedImages;

    // Event listeners
    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  // Update canvas frames on scroll progress change
  useMotionValueEvent(smoothedProgress, "change", (latest) => {
    if (!isLoaded || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clamp the frame index between 0 and 150
    const frameIndex = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(latest * TOTAL_FRAMES)));
    const img = imagesRef.current[frameIndex];

    if (img && img.complete) {
      // Trigger redraw via requestAnimationFrame for max 60fps performance
      requestAnimationFrame(() => {
        drawImage(img, canvas, ctx);
      });
    }

    // Update Scroll To Explore Indicator opacity (fades out by 8% scroll)
    if (indicatorRef.current) {
      const opacity = latest < 0.08 ? 1 - latest / 0.08 : 0;
      indicatorRef.current.style.opacity = opacity.toFixed(4);
      indicatorRef.current.style.visibility = opacity > 0 ? "visible" : "hidden";
    }
  });

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-[#004B23]">
      {/* Sticky Canvas Container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>

      {/* Hero Text Overlays (Position: Fixed, sitting on top of canvas) */}
      {isLoaded && <HeroText progress={smoothedProgress} />}

      {/* Scroll to Explore Indicator */}
      <div
        ref={indicatorRef}
        className="fixed bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none select-none transition-opacity duration-300"
        style={{ opacity: 1 }}
      >
        <span className="text-[11px] font-medium tracking-[0.2em] text-white/40 uppercase">
          Scroll to explore
        </span>
        <svg
          className="w-4 h-4 text-white/40 animate-bounce mt-1"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>

      {/* Premium Loader Overlay */}
      {!isOverlayHidden && (
        <div
          className={`fixed inset-0 bg-[#004B23] flex flex-col items-center justify-center z-50 transition-opacity duration-700 ease-in-out ${
            isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          {/* Carlsberg "C" monogram - Luxury gold serif text */}
          <div className="relative mb-6">
            <span
              className="text-8xl font-serif text-[#C8A84B] font-bold tracking-tight select-none select-none block"
              style={{ fontFamily: "Georgia, serif" }}
            >
              C
            </span>
            <div className="absolute inset-0 bg-gradient-to-t from-[#004B23] to-transparent opacity-10 pointer-events-none" />
          </div>

          {/* Animated Gold Progress Bar */}
          <div className="w-[200px] h-[2px] bg-white/10 rounded-full overflow-hidden relative">
            <div
              className="h-full bg-[#C8A84B] rounded-full transition-all duration-100 ease-out"
              style={{ width: `${loadProgress}%` }}
            />
          </div>

          {/* Progress Percentage Text */}
          <span className="text-[12px] font-medium text-white/40 mt-3 tracking-wider">
            {loadProgress}%
          </span>
        </div>
      )}
    </div>
  );
}
