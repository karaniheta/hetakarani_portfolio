import React from "react";
import { profile } from "../data";
import { DraggableSticker, SectionHeading, STICKER_COLORS } from "./StickerPrimitives";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading kicker="01 // whoami" title="About Me" color="mint" rotate={-2} />

      <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
        {/* 2-3 line summary */}
        <div className="lg:col-span-7">
          <DraggableSticker
            rotate={-0.7}
            drag={false}
            className="rounded-3xl bg-white p-5 text-[#141414] sm:p-6"
          >
            <p className="text-sm font-medium leading-relaxed sm:text-base">
              {profile.about}
            </p>
          </DraggableSticker>
        </div>

        {/* 3 quick highlights from PDF as small stickers */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
          {profile.highlights.map((item, idx) => (
            <DraggableSticker
              key={item.label}
              rotate={item.rotate}
              delay={idx * 0.06}
              className={`flex items-center justify-between rounded-2xl px-5 py-3.5 ${
                STICKER_COLORS[item.color] || STICKER_COLORS.sun
              }`}
            >
              <div>
                <div className="font-display text-base font-extrabold leading-tight sm:text-lg">
                  {item.label}
                </div>
                <div className="font-mono-dev text-xs font-bold opacity-80">
                  {item.sub}
                </div>
              </div>
              <span
                aria-hidden="true"
                className="font-mono-dev rounded-lg border-2 border-[#141414] bg-white px-2 py-0.5 text-xs font-bold"
              >
                ★
              </span>
            </DraggableSticker>
          ))}
        </div>
      </div>
    </section>
  );
}
