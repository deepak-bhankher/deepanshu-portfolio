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

export default function About() {
  return (
    <section
      id="about"
      className="min-h-[60vh] flex flex-col justify-center px-6 md:pl-14 md:pr-8 py-20 border-t border-white/5"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="flex items-center gap-2 text-stone-400 text-sm mb-8"
      >
        <span className="w-2 h-2 rounded-full bg-stone-400" />
        About Me
      </motion.div>

      <div className="flex flex-col md:flex-row md:items-start gap-8 md:gap-16">
        <motion.h2
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="text-3xl md:text-5xl leading-tight md:max-w-xl"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          <span className="text-white">Behind Every Great Build </span>
          <span className="text-stone-500">is an Even Greater Story</span>
        </motion.h2>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="text-stone-400 text-sm md:text-base leading-relaxed md:max-w-sm md:pt-2"
        >
          Every design has a starting point, and for truly impactful visuals.
          It’s the narrative that guides the creative process, ensuring the
          final product resonates with meaning.
        </motion.p>
      </div>
    </section>
  );
}
