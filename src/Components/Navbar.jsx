import React, { useRef } from "react";
import { motion } from "framer-motion";
import {
  Home,
  ListTree,
  Layers,
  FileText,
  Tag,
  MessageSquare,
  Mail,
  ArrowUpRight,
} from "lucide-react";

// lucide-react removed brand icons (Instagram/Facebook/X) in newer versions,
// so these are simple custom SVGs instead of package imports.
const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 16} height={props.size || 16} fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 16} height={props.size || 16} fill="currentColor">
    <path d="M13.5 21v-7.5h2.5l.5-3h-3V8.2c0-.87.24-1.46 1.49-1.46H16.5V4.14C16.2 4.1 15.2 4 14 4c-2.4 0-4 1.47-4 4.16V10.5H7.5v3H10V21h3.5z" />
  </svg>
);

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" width={props.size || 16} height={props.size || 16} fill="currentColor">
    <path d="M18.9 3H22l-7.6 8.7L23.3 21h-6.8l-5.3-6.4L5 21H1.9l8.1-9.3L1 3h7l4.8 5.9L18.9 3zm-1.2 16.2h1.9L7.4 4.7H5.4l12.3 14.5z" />
  </svg>
);

const navItems = [
  { key: "intro", icon: Home, label: "Introduction" },
  { key: "about", icon: ListTree, label: "About" },
  { key: "services", icon: Layers, label: "Services" },
  { key: "experience", icon: FileText, label: "Experience" },
  { key: "work", icon: Tag, label: "Work" },
  { key: "reviews", icon: MessageSquare, label: "Reviews" },
  { key: "contact", icon: Mail, label: "Contact" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Portfolio() {
  const sectionRefs = useRef({});
  const scrollRef = useRef(null);
  const [active, setActive] = React.useState("intro");

  const scrollTo = (key) => {
    setActive(key);
    sectionRefs.current[key]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className="h-screen w-full flex overflow-hidden text-stone-200"
      style={{
        fontFamily: "'Poppins', sans-serif",
        background:
          "radial-gradient(1200px 600px at 80% 0%, rgba(245,158,11,0.10), transparent 60%), linear-gradient(180deg,#141009 0%, #0c0a08 100%)",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Dancing+Script:wght@600;700&display=swap');
        .scrollbar-hide::-webkit-scrollbar{display:none}
        .scrollbar-hide{-ms-overflow-style:none;scrollbar-width:none}
      `}</style>

      {/* LEFT FIXED PANEL */}
      <aside className="hidden md:flex w-[320px] shrink-0 h-full p-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-full rounded-[2rem] p-5 flex flex-col items-center overflow-hidden"
          style={{
            background: "linear-gradient(180deg,#171310 0%, #0d0b09 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {/* Available badge */}
          <div className="w-full flex justify-start mb-5">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-black/30 text-xs">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              Available for Projects
            </div>
          </div>

          {/* Photo */}
          <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden mb-5">
            <img
              src="/profile.jpg"
              alt="Dipanshu"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(120% 100% at 50% 20%, rgba(245,158,11,0.35), transparent 60%), linear-gradient(180deg,#2a1f14,#0d0b09)",
              }}
            />
          </div>

          {/* Name */}
          <h1
            className="text-4xl mb-1"
            style={{ fontFamily: "'Dancing Script', cursive", fontWeight: 700 }}
          >
            Dipanshu
          </h1>

          <p className="text-stone-200 text-sm mb-1">cdeepanshu88@gmail.com</p>
          <p className="text-stone-500 text-xs mb-5">Based in Hisar Haryana</p>

          {/* Socials */}
          <div className="flex items-center gap-3 mb-6">
            {[
              { Icon: XIcon },
              { Icon: InstagramIcon },
              { Icon: FacebookIcon },
            ].map(({ Icon }, i) => (
              <button
                key={i}
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <Icon size={16} />
              </button>
            ))}
          </div>

          {/* Get Started */}
          <button
            onClick={() => scrollTo("contact")}
            className="mt-auto w-full flex items-center justify-between pl-5 pr-2 py-2 rounded-full border border-white/10 bg-black/30 hover:bg-black/50 transition-colors"
          >
            <span className="text-sm">Get Started</span>
            <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center">
              <ArrowUpRight size={16} className="text-black" />
            </span>
          </button>
        </motion.div>
      </aside>

      {/* CENTER SCROLLING CONTENT */}
      <main
        ref={scrollRef}
        className="flex-1 h-full overflow-y-auto scroll-smooth scrollbar-hide px-6 md:px-14 py-8"
      >
        {/* top bar */}
        <div className="flex items-center justify-between text-xs text-stone-500 mb-10">
          <span>Hisar Haryana , 10:24 AM</span>
        </div>

        {/* INTRO */}
        <section
          id="intro"
          ref={(el) => (sectionRefs.current.intro = el)}
          className="min-h-[85vh] flex flex-col justify-center"
        >
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="flex items-center gap-2 text-stone-400 text-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-stone-400" />
            Introduction
          </motion.div>

          <motion.h2
            custom={1}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="text-3xl md:text-5xl text-stone-300 font-light leading-tight"
          >
            Making Your World a Pain
          </motion.h2>
          <motion.h2
            custom={2}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="text-5xl md:text-8xl text-white font-medium leading-tight mb-6"
          >
            Free Experience
          </motion.h2>

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="text-stone-400 max-w-xl mb-8"
          >
            My passion lies in crafting elegant, straightforward digital
            experiences. It's a love for simplicity, pure and simple — I
            build across React, Tailwind, Node.js, Express and MongoDB.
          </motion.p>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-wrap gap-3 mb-12"
          >
            {["Branding", "Web Designing", "Graphic Designing", "Ui & Ux Designing", "Product Designing"].map(
              (tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 rounded-full text-sm border border-white/10 bg-white/5"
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
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-2 gap-4 max-w-xl"
          >
            {[
              { label: "Connections", value: "12k" },
              { label: "Success Rate", value: "99%" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl p-6 border border-white/10 bg-white/[0.03]"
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

        {/* ABOUT */}
        <section
          id="about"
          ref={(el) => (sectionRefs.current.about = el)}
          className="min-h-[70vh] py-20 border-t border-white/5"
        >
          <SectionHeader label="About" />
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="text-stone-400 max-w-2xl text-lg leading-relaxed"
          >
            I'm Deep — a MERN stack developer based in Hisar, Haryana, working
            with React, Tailwind CSS and Framer Motion on the frontend, and
            Node.js, Express and MongoDB on the backend. Alongside development
            I care about design and photography, which shapes how I build
            interfaces — clean, premium and never over-decorated.
          </motion.p>
        </section>

        {/* SERVICES */}
        <section
          id="services"
          ref={(el) => (sectionRefs.current.services = el)}
          className="min-h-[70vh] py-20 border-t border-white/5"
        >
          <SectionHeader label="Services" />
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              "Frontend Development",
              "Backend & APIs",
              "UI / UX Design",
              "Brand & Graphic Design",
            ].map((s, i) => (
              <motion.div
                key={s}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="rounded-2xl p-6 border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
              >
                <h3 className="text-xl text-white mb-2">{s}</h3>
                <p className="text-stone-400 text-sm">
                  Thoughtful, detail-driven work built to last.
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          ref={(el) => (sectionRefs.current.experience = el)}
          className="min-h-[70vh] py-20 border-t border-white/5"
        >
          <SectionHeader label="Experience" />
          <div className="space-y-6 max-w-2xl">
            {[
              { role: "MERN Stack Developer", place: "Freelance / Client Projects", time: "Ongoing" },
              { role: "Frontend Developer", place: "Design & Agency Projects", time: "Past" },
            ].map((e, i) => (
              <motion.div
                key={e.role}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                className="flex items-center justify-between border-b border-white/5 pb-4"
              >
                <div>
                  <h3 className="text-lg text-white">{e.role}</h3>
                  <p className="text-stone-500 text-sm">{e.place}</p>
                </div>
                <span className="text-stone-400 text-sm">{e.time}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* WORK */}
        <section
          id="work"
          ref={(el) => (sectionRefs.current.work = el)}
          className="min-h-[70vh] py-20 border-t border-white/5"
        >
          <SectionHeader label="Work" />
          <div className="grid sm:grid-cols-2 gap-5">
            {["ciklX — Creative Agency", "RKL Group — Corporate Gifting", "Shadow Eats — Menu Engineering", "Apna Crusher — Marketplace"].map(
              (p, i) => (
                <motion.div
                  key={p}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  className="rounded-2xl aspect-video p-5 flex items-end border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent"
                >
                  <h3 className="text-white">{p}</h3>
                </motion.div>
              )
            )}
          </div>
        </section>

        {/* REVIEWS */}
        <section
          id="reviews"
          ref={(el) => (sectionRefs.current.reviews = el)}
          className="min-h-[60vh] py-20 border-t border-white/5"
        >
          <SectionHeader label="Reviews" />
          <motion.blockquote
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="text-2xl text-stone-300 font-light max-w-2xl"
          >
            "Clean execution, fast turnaround, and a real eye for design detail."
          </motion.blockquote>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          ref={(el) => (sectionRefs.current.contact = el)}
          className="min-h-[60vh] py-20 border-t border-white/5"
        >
          <SectionHeader label="Contact" />
          <motion.a
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            href="mailto:cdeepanshu88@gmail.com"
            className="inline-flex items-center gap-3 text-3xl md:text-5xl text-white hover:text-amber-400 transition-colors"
          >
            cdeepanshu88@gmail.com <ArrowUpRight />
          </motion.a>
        </section>
      </main>

      {/* RIGHT FIXED ICON SIDEBAR */}
      <aside className="hidden md:flex w-20 shrink-0 h-full flex-col items-center justify-center gap-5 border-l border-white/5">
        {navItems.map(({ key, icon: Icon }) => {
          const isActive = active === key;
          return (
            <button
              key={key}
              onClick={() => scrollTo(key)}
              className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                isActive
                  ? "bg-white text-black"
                  : "text-stone-500 hover:text-stone-200 hover:bg-white/5"
              }`}
            >
              <Icon size={18} />
            </button>
          );
        })}
      </aside>
    </div>
  );
}

function SectionHeader({ label }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className="flex items-center gap-2 text-stone-400 text-sm mb-6"
    >
      <span className="w-2 h-2 rounded-full bg-stone-400" />
      {label}
    </motion.div>
  );
}