import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 650, damping: 38 });
  const y = useSpring(rawY, { stiffness: 650, damping: 38 });

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const target = e.target;
      if (!(target instanceof Element)) return;

      const interactive = target.closest("a, button, [role='button']");
      const draggable = target.closest(".cursor-grab, [data-sticker-drag]");

      if (interactive) {
        setIsHovering(true);
        setLabel(interactive.getAttribute("data-cursor-label") || "CLICK");
      } else if (draggable) {
        setIsHovering(true);
        setLabel("DRAG");
      } else {
        setIsHovering(false);
        setLabel("");
      }
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [prefersReduced, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          scale: isPressed ? 0.85 : isHovering ? 1.15 : 1,
          rotate: isHovering ? -8 : 0,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
        className={`flex items-center justify-center rounded-full border-2 border-[#141414] shadow-[2px_2px_0_#141414] ${
          label
            ? "bg-[#FFD23F] px-2.5 py-1 text-[#141414]"
            : "h-5 w-5 bg-[#FF5E3A]"
        }`}
      >
        {label ? (
          <span className="font-mono-dev text-[10px] font-bold tracking-wider">
            {label}
          </span>
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-[#141414]" />
        )}
      </motion.div>
    </motion.div>
  );
}
