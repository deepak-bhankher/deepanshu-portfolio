import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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

export default function LeftMobileCard({ onGetStarted }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="relative w-full h-full rounded-[2rem] p-5 flex flex-col items-center overflow-hidden transition-shadow duration-500 hover:shadow-[0_20px_60px_-15px_rgba(245,158,11,0.25)]"
      style={{
        background: "linear-gradient(180deg,#171310 0%, #0d0b09 100%)",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Available badge */}
      <div className="w-full flex justify-center mb-5">
        <div
          className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-white bg-black/30 text-xs"
          style={{ fontFamily: "'Quicksand', sans-serif" }}
        >
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          Available for Projects
        </div>
      </div>

      {/* Photo */}
      <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden mb-5 group">
        <motion.img
          src="/deepanshu.png"
          alt="Dipanshu"
          className="w-full h-full object-cover "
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
        {/* subtle overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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
      <div className="flex items-center  gap-3 mb-6">
        {[XIcon, InstagramIcon, FacebookIcon].map((Icon, i) => (
          <button
            key={i}
            className="w-9 h-9 cursor-pointer rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 hover:bg-amber-500 hover:text-black hover:-translate-y-1 hover:border-amber-500"
          >
            <Icon size={16} />
          </button>
        ))}
      </div>

      {/* Get Started */}
      <button
        onClick={onGetStarted}
        className="mt-auto w-full flex items-center justify-between pl-5 pr-2 py-2 rounded-full border border-white/10 bg-black/30 transition-colors duration-300 hover:bg-white/10 group/btn"
      >
        <span className="text-sm">Get Started</span>
        <span className="w-9 h-9 rounded-full bg-white cursor-pointer flex items-center justify-center transition-transform duration-300 group-hover/btn:rotate-45">
          <ArrowUpRight size={16} className="text-black" />
        </span>
      </button>
    </motion.div>
  );
}