import React, { useState } from "react";
import { Home, ListTree, Layers, FileText, Tag, MessageSquare, Mail } from "lucide-react";

const navItems = [
  { key: "intro", icon: Home },
  { key: "about", icon: ListTree },
  { key: "services", icon: Layers },
  { key: "experience", icon: FileText },
  { key: "work", icon: Tag },
  { key: "reviews", icon: MessageSquare },
  { key: "contact", icon: Mail },
];

export default function RightSidebar({ activeKey = "intro", onNavigate }) {
  const [active, setActive] = useState(activeKey);

  const handleClick = (key) => {
    setActive(key);
    onNavigate?.(key);
  };

  return (
    <aside className="flex md:w-20 w-full md:h-full h-16 flex-row md:flex-col items-center justify-center gap-3 md:gap-5 md:border-l border-t md:border-t-0 border-white/5">
      {navItems.map(({ key, icon: Icon }) => {
        const isActive = active === key;
        return (
          <button
            key={key}
            onClick={() => handleClick(key)}
            className={`w-11 h-11 cursor-pointer rounded-full flex items-center justify-center transition-all duration-300 ${
              isActive
                ? "bg-white text-black scale-105"
                : "text-stone-500 hover:text-stone-200 hover:bg-white/5 hover:-translate-y-0.5"
            }`}
          >
            <Icon size={18} />
          </button>
        );
      })}
    </aside>
  );
}