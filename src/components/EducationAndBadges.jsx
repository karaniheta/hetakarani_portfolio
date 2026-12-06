import React from "react";
import { Award, GraduationCap, ShieldCheck } from "lucide-react";
import { educationAndBadges } from "../data";
import { DraggableSticker, SectionHeading, STICKER_COLORS } from "./StickerPrimitives";

export default function EducationAndBadges() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        kicker="01 // education & wins"
        title="Education & Wins"
        color="sun"
        rotate={-1.5}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {educationAndBadges.map((item, idx) => {
          const Icon =
            item.kind === "Education"
              ? GraduationCap
              : item.kind === "Copyright"
                ? ShieldCheck
                : Award;

          return (
            <DraggableSticker
              key={item.title}
              rotate={item.rotate}
              delay={idx * 0.05}
              className={`flex flex-col justify-between rounded-2xl p-4 ${
                STICKER_COLORS[item.color] || STICKER_COLORS.sky
              }`}
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-mono-dev inline-flex items-center gap-1 rounded-lg border-2 border-[#141414] bg-white px-2 py-0.5 text-[11px] font-bold">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {item.kind}
                  </span>
                  <span className="font-mono-dev text-[11px] font-bold opacity-75">
                    {item.meta}
                  </span>
                </div>
                <h3 className="font-display text-base font-extrabold leading-snug">
                  {item.title}
                </h3>
              </div>

              <p className="mt-2 text-xs font-semibold leading-snug opacity-90">
                {item.detail}
              </p>
            </DraggableSticker>
          );
        })}
      </div>
    </section>
  );
}
