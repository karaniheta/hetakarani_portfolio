import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { skillGroups } from "../data";
import { DraggableSticker, SectionHeading, STICKER_COLORS, useIsTouchOrMobile } from "./StickerPrimitives";

const ROTATIONS = [-4, 3, -2, 4.5, -3, 2.5];

export default function Skills() {
  const prefersReduced = useReducedMotion();
  const isMobile = useIsTouchOrMobile();

  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading kicker="05 // sticker pile" title="Tech Stack" color="pink" rotate={2} />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, groupIdx) => (
          <DraggableSticker
            key={group.category}
            rotate={groupIdx % 2 === 0 ? -1.2 : 1.2}
            delay={groupIdx * 0.05}
            drag={false}
            className="rounded-3xl bg-white p-5 text-[#141414]"
          >
            <div className="mb-4 flex items-center justify-between">
              <span
                className={`sticker-sm rounded-xl px-3 py-1 font-display text-sm font-extrabold uppercase tracking-wide ${
                  STICKER_COLORS[group.color] || STICKER_COLORS.sun
                }`}
              >
                {group.category}
              </span>
              <span className="font-mono-dev text-xs font-bold text-[#4A4842]">
                {group.items.length} stickers
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {group.items.map((skill, idx) => {
                const rot = ROTATIONS[(groupIdx + idx) % ROTATIONS.length];
                return (
                  <motion.span
                    key={skill}
                    style={{ rotate: isMobile ? rot * 0.4 : rot }}
                    whileHover={
                      prefersReduced
                        ? undefined
                        : {
                            scale: 1.12,
                            rotate: [rot, rot - 5, rot + 5, 0],
                            transition: { duration: 0.32 },
                          }
                    }
                    whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                    className={`sticker-sm inline-flex min-h-[38px] cursor-default select-none items-center rounded-xl px-3 py-1.5 font-mono-dev text-xs font-bold ${
                      STICKER_COLORS[group.color] || STICKER_COLORS.cream
                    }`}
                  >
                    {skill}
                  </motion.span>
                );
              })}
            </div>
          </DraggableSticker>
        ))}
      </div>
    </section>
  );
}
