import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const RAIN_STICKERS = [
  { text: "0 bugs*", color: "#2EE59D" },
  { text: "SHIP IT!", color: "#FF5E3A" },
  { text: "flutter pub get", color: "#26B5FF" },
  { text: "★ AIR 1 ★", color: "#FFD23F" },
  { text: "git push -f", color: "#FF6B9D" },
  { text: "LGTM 👍", color: "#FFF9ED" },
];

export default function EasterEggRain({ active, onClose }) {
  const prefersReduced = useReducedMotion();

  return (
    <AnimatePresence>
      {active && (
        <div
          aria-live="polite"
          className="pointer-events-none fixed inset-0 z-[9990] overflow-hidden"
        >
          {/* Falling stickers */}
          {!prefersReduced &&
            Array.from({ length: 18 }).map((_, i) => {
              const item = RAIN_STICKERS[i % RAIN_STICKERS.length];
              const left = `${(i * 5.5 + (i % 3) * 2) % 94}%`;
              const delay = (i % 6) * 0.08;
              const rotate = ((i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 8));
              return (
                <motion.div
                  key={i}
                  initial={{ y: -80, opacity: 1, rotate: 0 }}
                  animate={{ y: "105vh", opacity: [1, 1, 0], rotate }}
                  transition={{ duration: 2.4 + (i % 3) * 0.35, delay, ease: "easeIn" }}
                  style={{ left, backgroundColor: item.color }}
                  className="sticker-sm font-mono-dev fixed top-0 rounded-xl px-3 py-1.5 text-xs font-bold text-[#141414]"
                >
                  {item.text}
                </motion.div>
              );
            })}

          {/* Funny Toast Message */}
          <div className="pointer-events-auto fixed bottom-6 left-1/2 z-[9995] -translate-x-1/2 px-4">
            <motion.div
              initial={{ scale: 0.8, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.8, y: 20, opacity: 0 }}
              className="sticker flex items-center gap-3 rounded-2xl bg-[#FFD23F] px-5 py-3 text-[#141414]"
            >
              <span className="font-mono-dev text-xs font-bold sm:text-sm">
                🎉 Achievement Unlocked: 0 bugs found (we didn&apos;t check prod)
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border-2 border-[#141414] bg-white px-2.5 py-1 font-mono-dev text-xs font-bold"
              >
                OK
              </button>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
