import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ImageOff, Sparkles } from "lucide-react";

// ---- EDIT THIS DATA WITH YOUR REAL PROJECTS ----

const webProjects = [
  {
    title: "Website Design",
    tag: "Polariod's",
    image: "pic1.png",
    url: "https://www.figma.com/proto/3ERmAiizngpvrmIbdHJKfy/Portfolio-Design?node-id=1-3720&t=B5H3TKrN2l7sU5F0-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A2014",
  },
  {
    title: "Website Design",
    tag: "Hubble Meet",
    image: "pic2.png",
    url: "https://www.figma.com/proto/3ERmAiizngpvrmIbdHJKfy/Portfolio-Design?node-id=1-2440&t=B5H3TKrN2l7sU5F0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A2014",
  },
  {
    title: "Website Design",
    tag: "Shri City",
    image: "pic3.png",
    url: "https://www.figma.com/proto/3ERmAiizngpvrmIbdHJKfy/Portfolio-Design?node-id=1-8090&t=B5H3TKrN2l7sU5F0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A2014",
  },
  {
    title: "Website Design",
    tag: "House of Cuttie",
    image: "pic4.png",
    url: "https://www.figma.com/proto/3ERmAiizngpvrmIbdHJKfy/Portfolio-Design?node-id=1-3342&t=B5H3TKrN2l7sU5F0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A2014",
  },
  {
    title: "Website Design",
    tag: "SuperBliz",
    image: "pic5.png",
    url: "https://www.figma.com/proto/3ERmAiizngpvrmIbdHJKfy/Portfolio-Design?node-id=1-5314&t=B5H3TKrN2l7sU5F0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A2014",
  },
  {
    title: "Website Design",
    tag: "Cyrli amarchand mangaldas",
    image: "pic6.png",
    url: "https://www.figma.com/proto/3ERmAiizngpvrmIbdHJKfy/Portfolio-Design?node-id=1-2935&t=B5H3TKrN2l7sU5F0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A2014",
  },
  {
    title: "Website Design",
    tag: "Gita By Hanuman",
    image: "pic7.png",
    url: "https://www.figma.com/proto/3ERmAiizngpvrmIbdHJKfy/Portfolio-Design?node-id=1-8928&t=B5H3TKrN2l7sU5F0-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A2014",
  },
];

const appProjects = [
  {
    title: "Food Delivery App",
    tag: "MERN + Razorpay + Socket.io",
    year: "2026",
    image: "/work/food-app.png",
    url: "",
  },
  {
    title: "Client Mobile UI",
    tag: "App Concept",
    year: "2025",
    image: "/work/app-ui.png",
    url: "",
  },
];

const socialProjects = [];

const magazineProjects = [
  {
    title: " Magazine ",
    tag: "Travel",
    year: "2026",
    image: "magazine1.png",
    url: "https://www.figma.com/proto/3ERmAiizngpvrmIbdHJKfy/Portfolio-Design?node-id=1-15022&t=B5H3TKrN2l7sU5F0-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A2014",
  },
  {
    title: " Magazine ",
    tag: "Love Magazine",
    year: "2026",
    image: "magazine2.png",
    url: "https://www.figma.com/proto/3ERmAiizngpvrmIbdHJKfy/Portfolio-Design?node-id=1-15055&t=B5H3TKrN2l7sU5F0-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A2014",
  },
  {
    title: " Magazine ",
    tag: "Story Magazine",
    year: "2026",
    image: "magazine3.png",
    url: "https://www.figma.com/proto/3ERmAiizngpvrmIbdHJKfy/Portfolio-Design?node-id=1-15046&t=B5H3TKrN2l7sU5F0-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A2014",
  },
  {
    title: " Magazine ",
    tag: "Personal Magazine",
    year: "2026",
    image: "magazine4.png",
    url: "https://www.figma.com/proto/3ERmAiizngpvrmIbdHJKfy/Portfolio-Design?node-id=1-15033&t=B5H3TKrN2l7sU5F0-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A2014",
  },
];

const tabs = [
  { key: "web", label: "Web Design", data: webProjects },
  { key: "app", label: "App Design", data: appProjects },
  { key: "social", label: "Social Media", data: socialProjects },
  { key: "magazine", label: "Magazine", data: magazineProjects },
];

function ImagePlaceholder({ className }) {
  return (
    <div
      className={`flex items-center justify-center bg-white/[0.03] ${className}`}
    >
      <ImageOff size={28} className="text-white/15" />
    </div>
  );
}

function ImgWithFallback({ src, alt, className }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) return <ImagePlaceholder className={className} />;
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

// Web project card — browser style preview + visit button
function WebCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03] group"
    >
      <ImgWithFallback
        src={project.image}
        alt={project.title}
        className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="flex items-center justify-between p-5">
        <div>
          <h4
            className="text-white text-lg"
            style={{ fontFamily: "'Quicksand', sans-serif" }}
          >
            {project.title}
          </h4>
          <p className="text-stone-500 text-xs mt-1">{project.tag}</p>
        </div>
        <button
          onClick={() => project.url && window.open(project.url, "_blank")}
          disabled={!project.url}
          className="w-11 h-11 shrink-0 rounded-full bg-white flex items-center justify-center transition-transform duration-300 hover:rotate-45 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ArrowUpRight size={18} className="text-black" />
        </button>
      </div>
    </motion.div>
  );
}

// App / Magazine style card — image left, info right, matches reference layout
function InfoCard({ project, index, variant }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="flex flex-col md:flex-row gap-6 md:gap-10 items-start rounded-2xl border border-white/10 bg-white/[0.03] p-6"
    >
      <ImgWithFallback
        src={project.image}
        alt={project.title}
        className={
          variant === "app"
            ? "w-full md:w-52 aspect-[9/16] object-cover rounded-xl shrink-0"
            : "w-full md:w-52 aspect-[3/4] object-cover rounded-xl shrink-0"
        }
      />
      <div className="flex-1">
        <span className="inline-block px-3 py-1 rounded-full text-xs border border-white/10 bg-black/30 text-stone-300 mb-4">
          {project.year}
        </span>
        <p className="text-stone-500 text-sm mb-1">{project.tag}</p>
        <h4
          className="text-2xl md:text-3xl text-white mb-3"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          {project.title}
        </h4>
        <p className="text-stone-400 text-sm leading-relaxed max-w-md mb-4">
          It is a long established fact that a reader will be distracted by the
          readable content of a page when looking at its layout. The point of
          using Lorem Ipsum is that it has
        </p>
        <button
          onClick={() => project.url && window.open(project.url, "_blank")}
          disabled={!project.url}
          className="w-11 h-11 rounded-full bg-white cursor-pointer flex items-center justify-center transition-transform duration-300 hover:rotate-45  "
        >
          <ArrowUpRight size={18} className="text-black" />
        </button>
      </div>
    </motion.div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-24 rounded-2xl border border-dashed border-white/10">
      <Sparkles size={28} className="text-white/20 mb-4" />
      <p className="text-stone-400 text-sm">
        Nothing here yet — social media work is on its way.
      </p>
    </div>
  );
}

export default function Work() {
  const [active, setActive] = useState("web");
  const activeTab = tabs.find((t) => t.key === active);

  return (
    <section
      id="work"
      className="min-h-[90vh] flex flex-col justify-center px-6 md:pl-14 md:pr-8 py-20 border-t border-white/5"
    >
      <div className="flex items-center gap-2 text-stone-400 text-sm mb-8">
        <span className="w-2 h-2 rounded-full bg-stone-400" />
        My Work
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-3 mb-10">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={`px-4 py-2 rounded-full text-sm transition-colors duration-300 ${
              active === t.key
                ? "bg-amber-500 text-black"
                : "text-stone-400 border border-white/10 hover:text-white hover:border-white/30"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab.data.length === 0 ? (
            <EmptyState />
          ) : active === "web" ? (
            <div className="grid sm:grid-cols-2 gap-6">
              {activeTab.data.map((p, i) => (
                <WebCard key={p.title} project={p} index={i} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {activeTab.data.map((p, i) => (
                <InfoCard
                  key={p.title}
                  project={p}
                  index={i}
                  variant={active}
                />
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
