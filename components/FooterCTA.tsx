"use client";

import { motion } from "framer-motion";

export default function FooterCTA() {
  return (
    <footer className="w-full bg-[#004B23] border-t border-[rgba(200,168,75,0.10)] px-6 py-24 md:py-28 flex flex-col items-center text-center z-20 relative">
      
      {/* Title */}
      <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-white/90 leading-tight mb-4 select-none">
        Taste the legend.
      </h2>

      {/* Subtext */}
      <p className="text-white/45 text-base md:text-[1.125rem] font-normal max-w-[500px] leading-relaxed mb-10">
        Find Carlsberg at a bar, restaurant, or retailer near you.
      </p>

      {/* Button */}
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => {
          // Simply scroll back to hero or show a mock prompt
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="cursor-pointer border border-[#C8A84B] text-[#C8A84B] px-12 py-4 text-[13px] tracking-[0.15em] uppercase font-semibold bg-transparent hover:bg-[#C8A84B] hover:text-[#004B23] transition-all duration-300 rounded-none"
      >
        Find a pint
      </motion.button>

      {/* Subtle Divider */}
      <div className="w-full max-w-sm h-[1px] bg-white/5 mt-20 mb-8" />

      {/* Footer Text */}
      <span className="text-[11px] text-white/20 tracking-[0.25em] uppercase font-medium">
        © 2024 Carlsberg Group · Drink Responsibly
      </span>
    </footer>
  );
}
