import React from "react";
import { ExternalLink, Github, ShieldCheck } from "lucide-react";
import { projects } from "../data";
import { DraggableSticker, SectionHeading, STICKER_COLORS } from "./StickerPrimitives";

function ProjectCard({ project, index }) {
  return (
    <DraggableSticker
      rotate={project.rotate}
      delay={index * 0.08}
      drag={false}
      className="flex h-full flex-col justify-between rounded-3xl bg-white p-5 text-[#141414] sm:p-6"
    >
      <div>
        {/* Top Row: App Icon Sticker + Title */}
        <div className="mb-3 flex items-center gap-3">
          <div
            className={`sticker-sm flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-extrabold ${
              STICKER_COLORS[project.color] || STICKER_COLORS.mint
            }`}
          >
            {project.iconLabel}
          </div>
          <div>
            <h3 className="font-display text-lg font-extrabold leading-tight sm:text-xl">
              {project.name}
            </h3>
            <p className="text-xs font-bold text-[#4A4842]">{project.subtitle}</p>
          </div>
        </div>

        {/* Optional Govt Copyright Badge */}
        {project.badge && (
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border-2 border-[#141414] bg-[#FF6B9D] px-3 py-1 text-xs font-bold">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{project.badge}</span>
          </div>
        )}

        {/* Resume Description Bullets */}
        <ul className="mb-4 space-y-2 text-xs font-medium leading-snug sm:text-[13px]">
          {project.highlights.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <span
                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5E3A]"
                aria-hidden="true"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom: Single Tech Stack Row + Links */}
      <div>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono-dev rounded-full border-2 border-[#141414] bg-[#FAF6EE] px-2.5 py-0.5 text-[11px] font-bold"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t-2 border-[#141414]/15 pt-3">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="sticker-sm inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#FFF9ED] px-3.5 py-2 text-xs font-bold hover:scale-105"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="sticker-sm inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#2EE59D] px-3.5 py-2 text-xs font-bold hover:scale-105"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </DraggableSticker>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading kicker="04 // shipped" title="Featured Projects" color="coral" rotate={-1.5} />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}
