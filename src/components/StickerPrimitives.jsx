import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export const STICKER_COLORS = {
  coral: "bg-[#FF5E3A] text-[#141414]",
  sun: "bg-[#FFD23F] text-[#141414]",
  mint: "bg-[#2EE59D] text-[#141414]",
  sky: "bg-[#26B5FF] text-[#141414]",
  pink: "bg-[#FF6B9D] text-[#141414]",
  cream: "bg-[#FFF9ED] text-[#141414]",
  white: "bg-white text-[#141414]",
};

export function useIsTouchOrMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const narrow = window.innerWidth < 768;
      setIsMobile(coarse || narrow);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile;
}

/**
 * Die-cut sticker wrapper with scroll-triggered "slap-on" reveal
 * and desktop-only drag with gentle spring back.
 */
export function DraggableSticker({
  children,
  className = "",
  rotate = 0,
  delay = 0,
  peel = true,
  drag = true,
  snapBack = true,
  as = "div",
  ...rest
}) {
  const prefersReduced = useReducedMotion();
  const isTouchOrMobile = useIsTouchOrMobile();
  const canDrag = drag && !isTouchOrMobile && !prefersReduced;
  const effectiveRotate = isTouchOrMobile ? rotate * 0.45 : rotate;

  const Component = motion[as] || motion.div;

  return (
    <Component
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, scale: 1.14, y: -14, rotate: effectiveRotate - 3 }
      }
      whileInView={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 1, scale: 1, y: 0, rotate: effectiveRotate }
      }
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        type: "spring",
        stiffness: 380,
        damping: 22,
        delay,
      }}
      whileHover={
        prefersReduced || isTouchOrMobile
          ? undefined
          : { scale: 1.03, rotate: effectiveRotate + (effectiveRotate >= 0 ? 1.5 : -1.5), zIndex: 30 }
      }
      whileTap={prefersReduced ? undefined : { scale: 0.97 }}
      drag={canDrag}
      dragSnapToOrigin={snapBack}
      dragElastic={0.35}
      dragTransition={{ bounceStiffness: 350, bounceDamping: 20 }}
      className={`sticker sticker-lift ${peel ? "sticker-peel" : ""} ${
        canDrag ? "cursor-grab active:cursor-grabbing" : ""
      } ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function SectionHeading({ kicker, title, color = "sun", rotate = -2 }) {
  return (
    <div className="mb-8 flex flex-wrap items-center gap-3">
      <DraggableSticker
        rotate={rotate}
        drag={false}
        peel={false}
        className={`inline-block rounded-2xl px-5 py-2.5 ${STICKER_COLORS[color] || STICKER_COLORS.sun}`}
      >
        {kicker && (
          <span className="font-mono-dev block text-[11px] font-bold uppercase tracking-widest opacity-80">
            {kicker}
          </span>
        )}
        <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
          {title}
        </h2>
      </DraggableSticker>
    </div>
  );
}
