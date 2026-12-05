import React from "react";
import { Briefcase } from "lucide-react";
import { experience } from "../data";
import { DraggableSticker, SectionHeading, STICKER_COLORS } from "./StickerPrimitives";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading kicker="03 // git log" title="Experience" color="sky" rotate={1.5} />

      <div className="relative space-y-6 before:absolute before:bottom-6 before:left-5 before:top-6 before:hidden before:w-1 before:rounded-full before:bg-[#141414] dark:before:bg-white/30 sm:before:block sm:pl-12">
        {experience.map((job, idx) => (
          <div key={job.id} className="relative">
            {/* Timeline pin sticker */}
            <div
              aria-hidden="true"
              className="sticker-sm absolute -left-10 top-6 hidden h-6 w-6 items-center justify-center rounded-full bg-[#FFD23F] text-[#141414] sm:flex"
            >
              <Briefcase className="h-3 w-3" />
            </div>

            <DraggableSticker
              rotate={job.rotate}
              delay={idx * 0.08}
              className="rounded-3xl bg-white p-5 text-[#141414] sm:p-6"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`sticker-sm rounded-xl px-3 py-1 font-display text-sm font-extrabold sm:text-base ${
                      STICKER_COLORS[job.color] || STICKER_COLORS.coral
                    }`}
                  >
                    {job.company}
                  </span>
                  <h3 className="font-display text-base font-extrabold sm:text-lg">
                    {job.role}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono-dev rounded-lg border-2 border-[#141414] bg-[#FFF9ED] px-2.5 py-1 text-xs font-bold">
                    {job.type}
                  </span>
                  <span className="font-mono-dev rounded-lg border-2 border-[#141414] bg-[#FFD23F] px-2.5 py-1 text-xs font-bold">
                    {job.duration}
                  </span>
                </div>
              </div>

              <ul className="mb-4 space-y-2 text-xs font-medium leading-snug sm:text-sm">
                {job.impacts.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FF5E3A]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-dev rounded-full border-2 border-[#141414] bg-[#FAF6EE] px-2.5 py-0.5 text-xs font-bold"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </DraggableSticker>
          </div>
        ))}
      </div>
    </section>
  );
}
