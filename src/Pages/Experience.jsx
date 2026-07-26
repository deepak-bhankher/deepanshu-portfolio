import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

// Edit this list with your real experience — company, role, and duration
const experiences = [
  {
    company: "HEXABIRD.PVT.LTD",
    role: "UI/UX DESIGNER ",
    duration: "22 - Past",
  },
  {
    company: "LOVERCRAFTGIFTS.PVT.LTD",
    role: "GRAPHIC DESIGNER",
    duration: "24 - Past",
  },
  {
    company: "SUPERBLIZ.PVT.LTD",
    role: "UI/UX & GRAPHIC DESIGNER",
    duration: "25 - 26 Present",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-[85vh] flex flex-col justify-center px-6 md:pl-14 md:pr-8 py-20 border-t border-white/5"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="flex items-center gap-2 text-stone-400 text-sm mb-8"
      >
        <span className="w-2 h-2 rounded-full bg-stone-400" />
        Experiences
      </motion.div>

      <motion.h2
        custom={1}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="text-2xl md:text-4xl leading-snug mb-14 max-w-3xl"
        style={{ fontFamily: "'Quicksand', sans-serif" }}
      >
        <span className="text-white">
         I will Offer More then Just a Place to Live It’s
a Space Designed to Reflect Your Unique <br/>
        </span>
        <span className="text-stone-600">Style &amp; Inspiration</span>
      </motion.h2>

      <div className="flex flex-col max-w-3xl">
        {experiences.map((exp, i) => (
          <motion.div
            key={exp.company}
            custom={i + 2}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="group"
          >
            <div className="flex items-center justify-between gap-6 py-8">
              <div>
                <p className="text-stone-500 text-xs tracking-wide italic mb-2">
                  {exp.company}
                </p>
                <h3
                  className="text-xl md:text-2xl text-white italic"
                  style={{ fontFamily: "'Quicksand', sans-serif" }}
                >
                  {exp.role}
                </h3>
              </div>
              <span className="shrink-0 px-4 py-2 rounded-full text-sm bg-white/5 border border-white/10 text-stone-300 transition-colors duration-300 group-hover:bg-amber-500 group-hover:text-black group-hover:border-amber-500">
                {exp.duration}
              </span>
            </div>
            <div className="h-px w-full bg-white/10" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}