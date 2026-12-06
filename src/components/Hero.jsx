import React, { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, Download, Mail, MapPin, Terminal } from "lucide-react";
import { profile } from "../data";
import { DraggableSticker, useIsTouchOrMobile } from "./StickerPrimitives";

export async function handleResumeDownload(e, resumeUrl, onMissing) {
  e.preventDefault();
  try {
    const res = await fetch(resumeUrl, { method: "HEAD" });
    const contentType = res.headers.get("content-type") || "";
    if (!res.ok || !contentType.includes("pdf")) {
      onMissing?.();
      return;
    }
    const link = document.createElement("a");
    link.href = resumeUrl;
    link.download = "Heta_Karani_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch {
    onMissing?.();
  }
}

export default function Hero() {
  const prefersReduced = useReducedMotion();
  const isMobile = useIsTouchOrMobile();
  const [resumeNotice, setResumeNotice] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const floatX1 = useTransform(smoothX, [-1, 1], [-12, 12]);
  const floatY1 = useTransform(smoothY, [-1, 1], [-10, 10]);

  const handleMouseMove = (e) => {
    if (prefersReduced || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12">
        {/* Left: Name + About Me description + CTAs */}
        <div className="lg:col-span-7">
          {/* Role & Location badges */}
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <DraggableSticker
              rotate={-3}
              drag={false}
              peel={false}
              className="inline-flex items-center gap-2 rounded-full bg-[#2EE59D] px-4 py-1.5 text-xs font-bold text-[#141414] sm:text-sm"
            >
              <Terminal className="h-4 w-4" aria-hidden="true" />
              <span>{profile.role}</span>
            </DraggableSticker>

            <DraggableSticker
              rotate={2}
              drag={false}
              peel={false}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#141414]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#FF5E3A]" aria-hidden="true" />
              <span>{profile.location}</span>
            </DraggableSticker>
          </div>

          {/* Giant Sticker Name */}
          <h1 className="sr-only">
            {profile.name} — {profile.role}
          </h1>
          <div aria-hidden="true" className="mb-5 flex flex-wrap items-center gap-3 sm:gap-4">
            <DraggableSticker
              rotate={-3}
              className="rounded-3xl bg-[#FF5E3A] px-5 py-2.5 text-[#141414] sm:px-7 sm:py-3.5"
            >
              <span className="font-display block text-4xl font-extrabold leading-none tracking-tight sm:text-5xl lg:text-6xl">
                HETA
              </span>
            </DraggableSticker>

            <DraggableSticker
              rotate={2.5}
              delay={0.08}
              className="rounded-3xl bg-[#FFD23F] px-5 py-2.5 text-[#141414] sm:px-7 sm:py-3.5"
            >
              <span className="font-display block text-4xl font-extrabold leading-none tracking-tight sm:text-5xl lg:text-6xl">
                KARANI
              </span>
            </DraggableSticker>
          </div>

          {/* About Me Description (merged into Hero) */}
          <DraggableSticker
            rotate={-0.6}
            delay={0.12}
            drag={false}
            className="mb-6 max-w-xl rounded-2xl bg-white p-4 text-[#141414] sm:p-5"
          >
            <p className="text-sm font-semibold leading-relaxed sm:text-[15px]">
              {profile.about}
            </p>
          </DraggableSticker>

          {/* Sticker CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              data-cursor-label="WORK"
              className="sticker sticker-lift inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#26B5FF] px-5 py-2.5 font-display text-sm font-extrabold text-[#141414] -rotate-2 hover:rotate-0 sm:text-base"
            >
              <span>See my work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              data-cursor-label="HI!"
              className="sticker sticker-lift inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#FF6B9D] px-5 py-2.5 font-display text-sm font-extrabold text-[#141414] rotate-2 hover:rotate-0 sm:text-base"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Say hi</span>
            </a>

            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                onClick={(e) =>
                  handleResumeDownload(e, profile.resumeUrl, () => setResumeNotice(true))
                }
                data-cursor-label="PDF"
                className="sticker sticker-lift inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[#2EE59D] px-5 py-2.5 font-display text-sm font-extrabold text-[#141414] -rotate-1 hover:rotate-0 sm:text-base"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Resume</span>
              </a>
            )}
          </div>

          {resumeNotice && (
            <p className="font-mono-dev mt-3 inline-block rounded-xl border-2 border-[#141414] bg-[#FFD23F] px-3 py-1.5 text-xs font-bold text-[#141414]">
              Place your PDF at <code>public/resume.pdf</code> to enable download.
            </p>
          )}
        </div>

        {/* Right: Clean Portrait Sticker */}
        <div className="relative lg:col-span-5">
          <div className="mx-auto flex max-w-[340px] flex-col items-center">
            <motion.div
              className="w-full max-w-[290px] sm:max-w-[330px]"
              style={isMobile || prefersReduced ? undefined : { x: floatX1, y: floatY1 }}
            >
              <DraggableSticker
                rotate={-2}
                delay={0.1}
                className="flex aspect-square flex-col items-center justify-center overflow-hidden rounded-3xl bg-[#FFF9ED] p-2.5 text-center text-[#141414]"
              >
                {profile.photoUrl ? (
                  <img
                    src={profile.photoUrl}
                    alt={`${profile.name} portrait`}
                    className="h-full w-full rounded-2xl object-cover object-top"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-[#141414] bg-[#FF5E3A] font-display text-3xl font-extrabold text-[#141414]">
                    {profile.initials}
                  </div>
                )}
              </DraggableSticker>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
