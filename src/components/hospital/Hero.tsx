"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Trophy } from "lucide-react";
import { photos } from "@/content/photos";
import { site } from "@/content/site";
import { useIntroDone } from "./introState";
import { PhotoLayer, usePush, useScene } from "./PhotoLayer";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade-and-rise entrance, held until the opening film has finished. */
const rise = (delay: number) => ({
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 1.1, ease: EASE, delay } },
});

/**
 * The book's cover: the name, over the surgeon at the da Vinci console where the
 * opening film left off. The photo pushes in slowly while the cover is open.
 */
export function Hero() {
  const { ref, progress: p, reduce } = useScene({ duration: 24, delay: 0 });
  const ready = useIntroDone();
  const state = ready ? "show" : "hidden";
  const consoleScale = usePush(p, [0, 1], [1.02, 1.14], reduce);

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative h-svh">
      <div className="relative h-full overflow-hidden bg-ink">
        <PhotoLayer photo={photos.daVinciConsole} scale={consoleScale} priority />
        {/* Grade: keep the operating-room light, lift the shadows for type */}
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,20,28,0.78)_0%,rgba(14,20,28,0.45)_40%,rgba(14,20,28,0)_68%)]" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/4 bg-[linear-gradient(to_top,rgba(14,20,28,0.85)_0%,rgba(14,20,28,0.5)_45%,transparent)] sm:h-1/3 sm:bg-[linear-gradient(to_top,rgba(14,20,28,0.55),transparent)]" />
        <div className="relative flex h-full items-end pb-[12svh] sm:items-center sm:pb-0">
          {/* Keyed on `ready` so the entrance mounts fresh once the film ends; flipping the
              variant during hydration (a returning visitor) would leave it stuck hidden. */}
          <div key={ready ? "in" : "wait"} className="mx-auto w-full max-w-7xl px-6 sm:px-10">
            <motion.p
              variants={rise(0.2)}
              initial="hidden"
              animate={state}
              className="label text-white/70"
            >
              Student researcher, UC Santa Cruz · {site.location}
            </motion.p>
            <motion.h1
              id="hero-title"
              variants={rise(0.35)}
              initial="hidden"
              animate={state}
              className="mt-5 text-[clamp(44px,8.4vw,120px)] font-semibold leading-[0.9] tracking-[-0.04em] text-white"
            >
              ANSHUMAN
              <br />
              KUMAR
            </motion.h1>
            <motion.p
              variants={rise(0.6)}
              initial="hidden"
              animate={state}
              className="mt-6 text-[clamp(19px,2.1vw,26px)] font-medium tracking-[-0.01em] text-white"
            >
              {site.tagline}
            </motion.p>
            <motion.p
              variants={rise(0.75)}
              initial="hidden"
              animate={state}
              className="mt-3 max-w-md text-[16px] leading-relaxed text-white/80"
            >
              {site.intro}
            </motion.p>
            <motion.div
              variants={rise(0.85)}
              initial="hidden"
              animate={state}
              className="mt-6"
            >
              <Link
                href="/projects/sightsense"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[13px] text-white/90 backdrop-blur-sm transition hover:bg-white/20"
              >
                <Trophy size={14} className="text-[#f0d58a]" />
                1st place overall · UCSC AI Hackathon @ SF Tech Week 2026
              </Link>
            </motion.div>
            <motion.div
              variants={rise(0.95)}
              initial="hidden"
              animate={state}
              className="mt-7 flex flex-wrap gap-3"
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
        </div>
        <p className="absolute bottom-2 right-3 text-[10px] text-white/45">
          <span className="hidden sm:inline">da Vinci surgical system · photos: </span>Hospitalhoms (CC BY-SA 4.0), U.S. Navy Medicine
        </p>
      </div>
    </section>
  );
}
