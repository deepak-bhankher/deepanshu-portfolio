import React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, ListTree, Layers, FileText, Tag, MessageSquare, Mail } from "lucide-react";
import LeftMobileCard from "./Pages/LeftMobileCard";
import Hero from "./Pages/Hero";
import About from "./Pages/About";
import Experience from "./Pages/Experience";
import Services from "./Pages/Services";
import Work from "./Pages/Work";
import Contact from "./Pages/Contact";
import RightSidebar from "./Pages/RightSidebar";

const mobileNavItems = [
  { key: "intro", icon: Home, label: "Introduction" },
  { key: "about", icon: ListTree, label: "About" },
  { key: "services", icon: Layers, label: "Services" },
  { key: "experience", icon: FileText, label: "Experience" },
  { key: "work", icon: Tag, label: "Work" },
  { key: "reviews", icon: MessageSquare, label: "Reviews" },
  { key: "contact", icon: Mail, label: "Contact" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = (key) => {
    setMenuOpen(false);
    document.getElementById(key)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="h-screen w-full flex flex-col md:flex-row overflow-hidden text-stone-200"
      style={{
        fontFamily: "'Poppins', sans-serif",
        background:
          "radial-gradient(1200px 600px at 80% 0%, rgba(245,158,11,0.10), transparent 60%), linear-gradient(180deg,#141009 0%, #0c0a08 100%)",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Quicksand:wght@400;500;600;700&family=Dancing+Script:wght@600;700&display=swap');

        /* hide scrollbar completely on the center content */
        .custom-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .custom-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* MOBILE MENU BUTTON — hidden on desktop */}
      <button
        onClick={() => setMenuOpen(true)}
        className="md:hidden fixed top-5 right-5 z-50 w-11 h-11 rounded-full bg-black/50 border border-white/15 backdrop-blur-md flex items-center justify-center transition-transform duration-300 active:scale-90"
      >
        <Menu size={20} />
      </button>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {menuOpen && (
          <React.Fragment>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="md:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden fixed top-0 right-0 h-full w-64 z-50 p-6 flex flex-col"
              style={{
                background: "linear-gradient(180deg,#171310 0%, #0d0b09 100%)",
                borderLeft: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <button
                onClick={() => setMenuOpen(false)}
                className="self-end mb-10 w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-colors hover:bg-white/10"
              >
                <X size={16} />
              </button>
              <nav className="flex flex-col gap-1">
                {mobileNavItems.map(({ key, icon: Icon, label }) => (
                  <button
                    key={key}
                    onClick={() => goTo(key)}
                    className="flex items-center gap-3 px-3 py-3 rounded-xl text-stone-300 transition-all duration-300 hover:bg-white/5 hover:text-white hover:translate-x-1"
                    style={{ fontFamily: "'Quicksand', sans-serif" }}
                  >
                    <Icon size={18} />
                    <span className="text-sm">{label}</span>
                  </button>
                ))}
              </nav>
            </motion.div>
          </React.Fragment>
        )}
      </AnimatePresence>

      {/* LEFT MOBILE CARD */}
      <div className="hidden md:block w-[320px] shrink-0 p-6 h-full">
        <LeftMobileCard onGetStarted={() => goTo("contact")} />
      </div>

      {/* CENTER CONTENT — only this scrolls, all sections live here */}
      <main className="flex-1 h-full overflow-y-auto custom-scrollbar">
        <Hero />
        <About />
         <Services />
        <Experience />
       
        <Work />
        <Contact />
      </main>

      {/* RIGHT SIDEBAR — fixed height, truly centered */}
      <div className="hidden md:block w-20 shrink-0 h-full">
        <RightSidebar onNavigate={goTo} />
      </div>
    </div>
  );
}