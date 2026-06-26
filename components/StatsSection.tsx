"use client";

import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.215, 0.61, 0.355, 1] as [number, number, number, number], // easeOutCubic
    },
  },
};

const textRevealVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.215, 0.61, 0.355, 1] as [number, number, number, number],
    },
  },
};

export default function StatsSection() {
  const stats = [
    { number: "1847", label: "Founded in Copenhagen" },
    { number: "150+", label: "Countries worldwide" },
    { number: "500+", label: "Brands in portfolio" },
  ];

  return (
    <section
      id="stats-section"
      className="relative w-full bg-[#004B23] px-6 py-28 md:py-36 flex flex-col items-center text-center overflow-hidden z-20"
    >
      {/* Decorative subtle gold grid bg line or accent glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1024px] h-[1px] bg-gradient-to-r from-transparent via-[rgba(200,168,75,0.15)] to-transparent" />

      {/* Brand Header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ staggerChildren: 0.1 }}
        className="flex flex-col items-center max-w-[640px] w-full mb-16 md:mb-20"
      >
        <motion.span
          variants={textRevealVariants}
          className="text-[0.7rem] font-semibold text-[#C8A84B] tracking-[0.3em] uppercase mb-4 block"
        >
          Since 1847
        </motion.span>
        <motion.h2
          variants={textRevealVariants}
          className="text-[clamp(2rem,5vw,3.5rem)] font-bold text-white/90 leading-[1.1] mb-6 select-none"
        >
          Brewed with purpose.<br className="hidden sm:inline" /> Shared with pride.
        </motion.h2>
        <motion.p
          variants={textRevealVariants}
          className="text-[clamp(1rem,2vw,1.125rem)] text-white/55 font-normal leading-relaxed max-w-[560px]"
        >
          J.C. Jacobsen founded Carlsberg in Copenhagen with a singular vision: to brew a beer so pure it would stand as a scientific and cultural achievement. 170 years on, that obsession remains unchanged.
        </motion.p>
      </motion.div>

      {/* 3-Column Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="w-full max-w-[720px] rounded-xl border border-[rgba(200,168,75,0.10)] bg-[#004B23] overflow-hidden flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-[rgba(200,168,75,0.08)] shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            variants={cardVariants}
            className="flex-1 py-10 px-8 flex flex-col items-center gap-2 hover:bg-[rgba(200,168,75,0.02)] transition-colors duration-300"
          >
            <span className="text-[clamp(1.8rem,4vw,2.5rem)] font-extrabold text-[#C8A84B] tracking-tight">
              {stat.number}
            </span>
            <span className="text-xs font-semibold text-white/45 tracking-wider uppercase">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
