import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, LayoutTemplate, Code2, Sparkles, ArrowUpRight } from "lucide-react";

const services = [
  {
    id: "01",
    title: "Graphic Design",
    icon: Code2,
    iconBg: "linear-gradient(135deg,#f59e0b,#7c3f00)",
    items: [
      "Poster Design",
      "E-Commerce (A+ PDP)",
      "Branding Designs & E book Designs",
      "Albums & Illustration",
    ],
  },
  {
    id: "02",
    title: "Ui & Ux Design",
    icon: LayoutTemplate,
    iconBg: "linear-gradient(135deg,#22c55e,#083d1f)",
    items: [
      "Imagery  & Photography Style",
      "Grid & Layout Systems",
      "Inhanced User Exprience",
    ],
  },
  {
    id: "03",
    title: "Web Design",
    icon: Palette,
    iconBg: "linear-gradient(135deg,#ef4444,#3d0a0a)",
    items: [
      "3D Design",
      "Sopify Related Sites (E-Commerce)",
      "IT Sector Design",
      "Portfolios Design",
    ],
  },
  {
    id: "04",
    title: "Logo Design",
    icon: Sparkles,
    iconBg: "linear-gradient(135deg,#3b82f6,#0a1a3d)",
    items: ["Meaning + Modern", "Mockups", "Guideline Design"],
  },
];

export default function Services() {
  const [hovered, setHovered] = useState(null);

  return (
    <section
      id="services"
      className="min-h-[90vh] flex flex-col justify-center px-6 md:pl-14 md:pr-8 py-20 border-t border-white/5"
    >
      <div className="flex items-center gap-2 text-stone-400 text-sm mb-8">
        <span className="w-2 h-2 rounded-full bg-stone-400" />
        My Services
      </div>

      <div className="flex flex-col">
        {services.map((s) => {
          const isOpen = hovered === s.id;
          const Icon = s.icon;
          return (
            <div
              key={s.id}
              onMouseEnter={() => setHovered(s.id)}
              onMouseLeave={() => setHovered(null)}
              className="border-b border-white/5 last:border-b-0 py-6"
            >
              {/* icon + heading row */}
              <div className="flex items-center gap-5">
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 56, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center overflow-hidden"
                      style={{ background: s.iconBg }}
                    >
                      <Icon size={22} className="text-white shrink-0" />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-baseline justify-between flex-1">
                  <h3
                    className={`text-4xl md:text-6xl transition-colors duration-300 ${
                      isOpen ? "text-white" : "text-stone-600"
                    }`}
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    {s.title}
                  </h3>
                  <span className="text-stone-500 text-sm shrink-0 hidden sm:block">
                    ( {s.id} )
                  </span>
                </div>
              </div>

              {/* expanded list */}
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <ul className="flex flex-col gap-3 text-stone-300 text-base pt-6 pl-[76px]">
                      {s.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-10 text-sm">
        <div className="flex items-center gap-2 text-stone-400">
          <span className="w-2 h-2 rounded-full bg-stone-400" />
          Available to Worldwide
        </div>
        <a
          href="#contact"
          className="flex items-center gap-2 text-white hover:text-amber-400 transition-colors duration-300"
        >
          Contact Me <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}