import React, { useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import EducationAndBadges from "./components/EducationAndBadges";
import ContactFooter from "./components/ContactFooter";
import CustomCursor from "./components/CustomCursor";
import EasterEggRain from "./components/EasterEggRain";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("sticker-theme") === "dark";
  });
  const [eggActive, setEggActive] = useState(false);
  const konamiIdx = useRef(0);
  const eggTimer = useRef(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("sticker-theme", dark ? "dark" : "light");
  }, [dark]);

  const triggerEasterEgg = () => {
    setEggActive(true);
    if (eggTimer.current) clearTimeout(eggTimer.current);
    eggTimer.current = setTimeout(() => setEggActive(false), 4800);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      const expected = KONAMI[konamiIdx.current];
      if (e.key.toLowerCase() === expected.toLowerCase()) {
        konamiIdx.current += 1;
        if (konamiIdx.current === KONAMI.length) {
          konamiIdx.current = 0;
          triggerEasterEgg();
        }
      } else {
        konamiIdx.current = e.key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-hidden">
        <CustomCursor />
        <EasterEggRain active={eggActive} onClose={() => setEggActive(false)} />

        <Navbar dark={dark} onToggleDark={() => setDark((d) => !d)} />

        <main>
          <Hero />
          <About />
          <EducationAndBadges />
          <Experience />
          <Projects />
          <Skills />
        </main>

        <ContactFooter />
      </div>
    </MotionConfig>
  );
}
