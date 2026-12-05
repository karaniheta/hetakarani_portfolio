import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Moon, Sun, Loader2 } from "lucide-react";
import { profile } from "../data";

export default function Navbar({ dark, onToggleDark }) {
  const prefersReduced = useReducedMotion();
  const [loaded, setLoaded] = useState(prefersReduced);

  useEffect(() => {
    if (prefersReduced) return;
    const t = setTimeout(() => setLoaded(true), 950);
    return () => clearTimeout(t);
  }, [prefersReduced]);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#education", label: "Education" },
    { href: "#experience", label: "Work" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Say hi" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2"
      >
        {/* Left: Spinner-to-name sticker + Build status */}
        <div className="flex items-center gap-2.5">
          <a
            href="#top"
            className="sticker-sm inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFD23F] px-4 py-2 text-[#141414] transition-transform hover:-rotate-2"
          >
            {!loaded ? (
              <span className="inline-flex items-center gap-2 font-mono-dev text-xs font-bold">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>compiling...</span>
              </span>
            ) : (
              <motion.span
                initial={prefersReduced ? false : { scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-display text-sm font-extrabold tracking-tight sm:text-base"
              >
                {profile.name}
              </motion.span>
            )}
          </a>

          <span className="sticker-sm font-mono-dev hidden items-center gap-1.5 rounded-full bg-[#2EE59D] px-3 py-1.5 text-xs font-bold text-[#141414] sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[#141414]" aria-hidden="true" />
            Build: passing
          </span>
        </div>

        {/* Right: Jump links + Dark/Light toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden items-center gap-1.5 md:flex">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                style={{ transform: `rotate(${idx % 2 === 0 ? -1.5 : 1.5}deg)` }}
                className="sticker-sm inline-flex min-h-[44px] items-center rounded-xl bg-white px-3.5 py-1.5 text-sm font-bold text-[#141414] transition-transform hover:scale-105 hover:bg-[#FFF9ED]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            data-cursor-label={dark ? "LIGHT" : "DARK"}
            className="sticker-sm inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full bg-[#26B5FF] px-3.5 py-2 text-xs font-bold text-[#141414] transition-transform hover:rotate-3 active:scale-95"
          >
            {dark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
            <span className="font-mono-dev hidden sm:inline">
              {dark ? "LIGHT" : "DARK"}
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}
