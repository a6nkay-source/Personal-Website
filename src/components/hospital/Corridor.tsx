"use client";

import { motion, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { photos } from "@/content/photos";
import { site } from "@/content/site";
import { PhotoLayer, usePush, useScene } from "./PhotoLayer";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Scene 01: a hospital corridor in daylight. Scrolling walks the camera down it. */
export function Corridor() {
  const { ref, progress, reduce } = useScene();
  const scale = usePush(progress, [0, 1], [1.04, 1.32], reduce);
  const textY = useTransform(progress, [0, 0.6], [0, reduce ? 0 : -60]);
  const textOpacity = useTransform(progress, [0, 0.45, 0.7], [1, 1, 0]);
  const dim = useTransform(progress, [0.55, 1], [0, 0.55]);

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative h-[190svh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-ink">
        <PhotoLayer photo={photos.corridor} scale={scale} priority />
        {/* Cinematic grade: keep the daylight, lift the shadows for type */}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,24,32,0.72)_0%,rgba(18,24,32,0.38)_42%,rgba(18,24,32,0)_70%)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-[linear-gradient(to_top,rgba(18,24,32,0.82)_0%,rgba(18,24,32,0.55)_45%,transparent)] sm:h-1/3 sm:bg-[linear-gradient(to_top,rgba(18,24,32,0.55),transparent)]" />
        <motion.div aria-hidden className="absolute inset-0 bg-ink" style={{ opacity: dim }} />

        <motion.div style={{ y: textY, opacity: textOpacity }} className="relative flex h-full items-end pb-[14svh] sm:items-center sm:pb-0">
          <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.2 }}
              className="label text-white/70"
            >
              Student researcher &amp; engineer · {site.location}
            </motion.p>
            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
              className="mt-5 text-[clamp(44px,8.4vw,120px)] font-semibold leading-[0.9] tracking-[-0.04em] text-white"
            >
              ANSHUMAN
              <br />
              KUMAR
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.6 }}
              className="mt-6 text-[clamp(19px,2.1vw,26px)] font-medium tracking-[-0.01em] text-white"
            >
              {site.tagline}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.75 }}
              className="mt-3 max-w-md text-[16px] leading-relaxed text-white/80"
            >
              {site.intro}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.9 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <a
                href="#walk"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-ink transition hover:bg-beige"
              >
                Explore My Work
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center rounded-full border border-white/40 px-6 py-3 text-[15px] font-medium text-white backdrop-blur-sm transition hover:border-white hover:bg-white/10"
              >
                About Me
              </a>
            </motion.div>
          </div>
        </motion.div>

        <motion.div style={{ opacity: textOpacity }} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
          <span className="label text-[10px] text-white/60">Scroll to walk in</span>
          <span className="relative h-8 w-px overflow-hidden bg-white/20">
            <span className="scroll-cue absolute left-0 top-0 h-3 w-px bg-white" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
