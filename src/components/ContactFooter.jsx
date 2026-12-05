import React from "react";
import { Code2, Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "../data";
import { DraggableSticker, SectionHeading } from "./StickerPrimitives";

export default function ContactFooter() {
  const { contact } = profile;

  return (
    <footer id="contact" className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16">
      <SectionHeading kicker="06 // ping me" title="Say Hi" color="coral" rotate={1.5} />

      <DraggableSticker
        rotate={-0.6}
        drag={false}
        className="rounded-3xl bg-[#FFD23F] p-6 text-[#141414] sm:p-10"
      >
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h3 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
              Got an app idea, internship, or interesting backend problem?
            </h3>
            <p className="mt-2 text-xs font-semibold sm:text-sm">
              I&apos;m based in {profile.location} and always happy to chat about Flutter, Spring Boot, or AI builds.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${contact.email}`}
              data-cursor-label="EMAIL"
              className="sticker-sm inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#FF5E3A] px-5 py-3 font-display text-base font-extrabold text-[#141414] transition-transform hover:-rotate-2 hover:scale-105"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
              <span>{contact.email}</span>
            </a>

            <a
              href={`tel:${contact.phone}`}
              data-cursor-label="CALL"
              className="sticker-sm inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-white px-4 py-3 font-mono-dev text-sm font-bold text-[#141414] transition-transform hover:rotate-2 hover:scale-105"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{contact.phone}</span>
            </a>
          </div>
        </div>

        {/* Social Link Stickers */}
        <div className="mt-7 flex flex-wrap items-center gap-3 border-t-2 border-[#141414]/20 pt-6">
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="sticker-sm inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#26B5FF] px-4 py-2 text-sm font-bold text-[#141414] hover:-rotate-2"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>

          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            className="sticker-sm inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2EE59D] px-4 py-2 text-sm font-bold text-[#141414] hover:rotate-2"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>

          {contact.leetcode ? (
            <a
              href={contact.leetcode}
              target="_blank"
              rel="noreferrer"
              className="sticker-sm inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FF6B9D] px-4 py-2 text-sm font-bold text-[#141414] hover:-rotate-2"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>LeetCode</span>
            </a>
          ) : (
            <span className="font-mono-dev inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border-2 border-dashed border-[#141414]/50 bg-white/60 px-4 py-2 text-xs font-bold">
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>LeetCode: URL pending</span>
            </span>
          )}
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              download="Heta_Karani_Resume.pdf"
              className="sticker-sm inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-bold text-[#141414] hover:rotate-2"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          )}
        </div>
      </DraggableSticker>

      {/* Footer */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold opacity-80">
        <p className="font-mono-dev">
          © {new Date().getFullYear()} {profile.name} · Built with React, Tailwind &amp; way too many stickers.
        </p>
      </div>
    </footer>
  );
}
