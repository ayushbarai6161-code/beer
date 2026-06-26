"use client";

import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const rowVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: [0.215, 0.61, 0.355, 1] as [number, number, number, number], // easeOutCubic
    },
  },
};

const leftColumnVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: [0.215, 0.61, 0.355, 1] as [number, number, number, number],
    },
  },
};

export default function CraftSection() {
  const rows = [
    {
      title: "Hallertau Hops",
      description: "Bavaria's finest aromatic hops, selected for floral bitterness and depth.",
    },
    {
      title: "Golden Malt",
      description: "Two-row barley malted to a precise golden hue for clean, subtle sweetness.",
    },
    {
      title: "Danish Water",
      description: "Soft, mineral-balanced water filtered through limestone bedrock near Copenhagen.",
    },
    {
      title: "Jacobsen Yeast",
      description: "The original bottom-fermenting lager yeast, preserved and cultivated since 1883.",
    },
  ];

  return (
    <section className="w-full bg-[#003B1C] px-6 py-28 md:py-32 flex justify-center items-center z-20 relative">
      {/* Container holding the grid */}
      <div className="w-full max-w-[1024px] grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
        
        {/* Left Column */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={leftColumnVariants}
          className="flex flex-col items-start text-left max-w-[480px]"
        >
          <span className="text-[0.7rem] font-semibold text-[#C8A84B] tracking-[0.3em] uppercase mb-4">
            The Craft
          </span>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.4rem)] font-bold text-white/90 leading-[1.1] mb-6 whitespace-pre-line select-none">
            Hallertau hops.{"\n"}Golden malt.{"\n"}Pure water.
          </h2>
          <p className="text-[1.05rem] text-white/55 leading-relaxed font-normal">
            Every bottle begins with the finest Hallertau hops from Bavaria — hand-selected for their aromatic profile and subtle bitterness. Combined with pale malt and the purest spring water, the result is a pilsner of extraordinary clarity and balance.
          </p>
        </motion.div>

        {/* Right Column: Rows */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col w-full"
        >
          {rows.map((row, index) => {
            const isLast = index === rows.length - 1;
            return (
              <motion.div
                key={index}
                variants={rowVariants}
                className={`flex gap-4 pb-6 pt-6 first:pt-0 ${
                  !isLast ? "border-b border-[rgba(200,168,75,0.10)]" : ""
                }`}
              >
                {/* Custom dot marker */}
                <div className="w-1.5 h-1.5 rounded-full bg-[#C8A84B] mt-2 flex-shrink-0" />
                
                {/* Text contents */}
                <div className="flex flex-col text-left">
                  <h3 className="text-white/80 text-[14px] font-semibold mb-1">
                    {row.title}
                  </h3>
                  <p className="text-white/40 text-[14px] leading-[1.6] font-normal">
                    {row.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
