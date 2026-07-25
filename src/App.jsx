import React from "react";
import LeftMobileCard from "./Pages/LeftMobileCard";
import Hero from "./Pages/Hero";
import RightSidebar from "./Pages/RightSidebar";

export default function App() {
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
 
      {/* LEFT MOBILE CARD */}
      <div className="hidden md:block w-[320px] shrink-0 p-6 h-full">
        <LeftMobileCard onGetStarted={() => console.log("get started clicked")} />
      </div>
 
      {/* CENTER HERO — only this scrolls */}
      <main className="flex-1 h-full overflow-y-auto custom-scrollbar">
        <Hero />
      </main>
 
      {/* RIGHT SIDEBAR — fixed height, truly centered */}
      <div className="hidden md:block w-20 shrink-0 h-full">
        <RightSidebar onNavigate={(key) => console.log("navigate to", key)} />
      </div>
    </div>
  );
}
 