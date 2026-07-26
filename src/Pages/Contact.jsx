import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-[70vh] flex flex-col justify-center px-6 md:pl-14 md:pr-8 py-20 border-t border-white/5"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="flex items-center gap-2 text-stone-400 text-sm mb-8"
      >
        <span className="w-2 h-2 rounded-full bg-stone-400" />
        Contact
      </motion.div>

      <motion.h2
        custom={1}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="text-3xl md:text-5xl text-white mb-6 max-w-2xl leading-tight"
        style={{ fontFamily: "'Quicksand', sans-serif" }}
      >
        Got a project in mind? Let's build it together.
      </motion.h2>

      <motion.a
        custom={2}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        href="mailto:cdeepanshu88@gmail.com"
        className="group inline-flex items-center gap-4 text-2xl md:text-4xl text-stone-300 hover:text-white transition-colors duration-300 mb-10 w-fit"
      >
        cdeepanshu88@gmail.com
        <span className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center transition-transform duration-300 group-hover:rotate-45 shrink-0">
          <ArrowUpRight size={18} className="text-black" />
        </span>
      </motion.a>

      <motion.div
        custom={3}
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="flex items-center gap-2 text-stone-500 text-sm"
      >
        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
        Based in Hisar, Haryana — Available Worldwide
      </motion.div>
    </section>
  );
}