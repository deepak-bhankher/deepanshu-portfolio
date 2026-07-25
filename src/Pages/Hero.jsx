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

export default function Hero() {
  return (
    <section
      id="intro"
      className="min-h-[85vh] flex flex-col justify-center px-6 md:pl-14 md:pr-8 py-8"
    >
      {/* top bar */}
      <div className="flex items-center justify-between text-xs text-stone-500 mb-10">
        <span>Hisar Haryana , 10:24 AM</span>
      </div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="flex items-center gap-2 text-stone-400 text-sm mb-6"
      >
        <span className="w-2 h-2 rounded-full bg-stone-400" />
        Introduction
      </motion.div>

      <motion.h2
        custom={1}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="text-2xl md:text-4xl text-stone-300 font-light leading-tight"
        style={{ fontFamily: "'Quicksand', sans-serif" }}
      >
        Making Your World a Pain
      </motion.h2>

      <motion.h2
        custom={2}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="text-4xl md:text-6xl text-white font-medium leading-tight mb-6"
        style={{ fontFamily: "'Quicksand', sans-serif" }}
      >
        Free Experience
      </motion.h2>

      <motion.p
        custom={3}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="text-stone-400 max-w-xl mb-8"
      >
        My passion lies in crafting elegant, straightforward digital
        experiences. It's a love for simplicity, pure and simple — I build
        across React, Tailwind, Node.js, Express and MongoDB.
      </motion.p>

      <motion.div
        custom={4}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="flex flex-wrap gap-3 mb-12"
      >
        {["Branding", "Web Designing", "Graphic Designing", "Ui & Ux Designing", "Product Designing"].map(
          (tag) => (
            <span
              key={tag}
              className="px-4 py-2 rounded-full text-sm border border-white/10 bg-white/5 transition-colors duration-300 hover:bg-white/10 hover:border-amber-500/40 cursor-default"
            >
              {tag}
            </span>
          )
        )}
      </motion.div>

      <motion.div
        custom={5}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-4 max-w-xl"
      >
        {[
          { label: "Connections", value: "12k" },
          { label: "Success Rate", value: "99%" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl p-6 border border-white/10 bg-white/[0.03] transition-all duration-300 hover:bg-white/[0.06] hover:-translate-y-1"
          >
            <div className="flex items-center gap-2 text-stone-400 text-sm mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
              {s.label}
            </div>
            <div className="text-4xl font-medium text-white">{s.value}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}