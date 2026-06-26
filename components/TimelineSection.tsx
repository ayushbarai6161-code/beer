"use client";

import { motion } from "framer-motion";

const entryVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.215, 0.61, 0.355, 1] as [number, number, number, number], // easeOutCubic
    },
  },
};

export default function TimelineSection() {
  const milestones = [
    {
      year: "1847",
      title: "The Founding",
      body: "J.C. Jacobsen brews the first Carlsberg lager in Copenhagen, setting a new scientific standard for bottom-fermented beer.",
    },
    {
      year: "1875",
      title: "The Carlsberg Laboratory",
      body: "Jacobsen establishes the world's first dedicated brewing research lab. Scientists here discover the pH scale, changing chemistry forever.",
    },
    {
      year: "1904",
      title: "The Green Bottle",
      body: "Carlsberg introduces its iconic green bottle — instantly recognisable worldwide and a design icon that stands unchanged to this day.",
    },
    {
      year: "1973",
      title: "Probably the Best",
      body: "Orson Welles voices the legendary tagline: 'Probably the best lager in the world.' One of advertising history's most iconic campaigns begins.",
    },
  ];

  return (
    <section className="w-full bg-[#004B23] px-6 py-28 md:py-32 flex justify-center items-center z-20 relative">
      <div className="w-full max-w-[800px] flex flex-col items-start">
        
        {/* Eyebrow & Heading */}
        <div className="flex flex-col items-start text-left mb-16 max-w-[560px]">
          <span className="text-[0.7rem] font-semibold text-[#C8A84B] tracking-[0.3em] uppercase mb-4">
            A Living History
          </span>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.4rem)] font-bold text-white/90 leading-[1.1] whitespace-pre-line select-none">
            Four milestones that{"\n"}changed brewing.
          </h2>
        </div>

        {/* Timeline Container */}
        <div className="relative w-full border-l-2 border-[rgba(200,168,75,0.20)] pl-12 flex flex-col gap-12 ml-1">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={entryVariants}
              // Add a slight cascade delay manually per index to complement the viewport trigger
              transition={{ delay: index * 0.15 }}
              className="relative flex flex-col items-start text-left group"
            >
              {/* Timeline Marker Dot */}
              {/* Left is -53px because container padding-left is 48px (12rem/3 px) plus border-l-2 offset */}
              <div className="absolute w-[12px] h-[12px] rounded-full bg-[#C8A84B] left-[-55px] top-[6px] border-2 border-[#004B23] shadow-[0_0_10px_rgba(200,168,75,0.4)] group-hover:scale-[1.25] transition-transform duration-300" />

              {/* Year Label */}
              <span className="text-[13px] font-bold tracking-wider text-[#C8A84B] uppercase mb-1.5">
                {milestone.year}
              </span>

              {/* Title */}
              <h3 className="text-white/90 text-[18px] font-semibold mb-2">
                {milestone.title}
              </h3>

              {/* Description */}
              <p className="text-white/45 text-[14px] leading-[1.65] max-w-[560px] font-normal">
                {milestone.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
