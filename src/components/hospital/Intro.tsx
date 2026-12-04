"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { photos } from "@/content/photos";
import { finishIntro, useIntroDone } from "./introState";
import { PhotoLayer } from "./PhotoLayer";

const EASE = [0.22, 1, 0.36, 1] as const;
/** When the final beat (and the Enter button) arrives, in seconds. */
const END = 8.6;

const origin = (f: [number, number]) => `${f[0] * 100}% ${f[1] * 100}%`;

/** One caption in the film: fades in at `at`, holds, fades out after `dur` seconds. */
function Beat({ at, dur, label, line }: { at: number; dur: number; label: string; line: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: [0, 1, 1, 0], y: [12, 0, 0, -6] }}
      transition={{ delay: at, duration: dur, times: [0, 0.16, 0.84, 1], ease: "easeOut" }}
      className="absolute bottom-[16svh] left-6 right-6 max-w-xl sm:left-12"
    >
      <p className="label text-white/65">{label}</p>
      <p className="mt-3 text-[clamp(24px,3.4vw,44px)] font-semibold leading-[1.1] tracking-[-0.02em] text-white">{line}</p>
    </motion.div>
  );
}

/**
 * The opening film: a short, self-playing sequence on a da Vinci system. It pushes
 * in on the draped robotic arms over the table, cuts to the surgeon at the console,
 * then offers a button into the site, which starts on the name screen.
 * Plays once per tab; Skip and Escape leave at any time.
 */
export function Intro() {
  const reduce = useReducedMotion() ?? false;
  const done = useIntroDone();
  const [phase, setPhase] = useState<"on" | "leaving" | "off">("on");
  const enterRef = useRef<HTMLButtonElement>(null);

  const enter = useCallback(() => {
    window.scrollTo(0, 0);
    setPhase("leaving");
    finishIntro();
  }, []);

  // Escape skips; once the button is up, move keyboard focus to it.
  useEffect(() => {
    if (done) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && enter();
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => enterRef.current?.focus({ preventScroll: true }), (reduce ? 0.3 : END + 0.6) * 1000);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [done, enter, reduce]);

  if (phase === "off" || (done && phase === "on")) return null;

  const end = reduce ? 0 : END;

  return (
    <motion.div
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-label="Introduction: robot-assisted surgery"
      initial={false}
      animate={{ opacity: phase === "leaving" ? 0 : 1 }}
      transition={{ duration: 1.1, ease: EASE }}
      onAnimationComplete={() => phase === "leaving" && setPhase("off")}
      className="intro fixed inset-0 z-[150] overflow-hidden bg-black text-white"
    >
      {/* Fade up from black */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, ease: "easeOut" }} className="absolute inset-0">
        {/* Shot 1: the arms over the table, slow push-in */}
        <motion.div
          className="absolute inset-0"
          style={{ transformOrigin: origin(photos.daVinciArms.focus) }}
          initial={{ scale: 1, opacity: reduce ? 0 : 1 }}
          animate={reduce ? { opacity: 0 } : { scale: 1.22, opacity: [1, 1, 0] }}
          transition={{ duration: 5.8, ease: "linear", opacity: { duration: 5.8, times: [0, 0.8, 1] } }}
        >
          <PhotoLayer photo={photos.daVinciArms} priority />
          {/* The operating lights breathe a little */}
          {!reduce && (
            <motion.div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(ellipse_45%_30%_at_55%_12%,rgba(255,248,232,0.5),transparent_70%)] mix-blend-screen"
              animate={{ opacity: [0.15, 0.4, 0.2, 0.35] }}
              transition={{ duration: 5.8, ease: "easeInOut" }}
            />
          )}
        </motion.div>

        {/* Shot 2: the surgeon at the console, slow pull-out */}
        <motion.div
          className="absolute inset-0"
          style={{ transformOrigin: origin(photos.daVinciConsole.focus) }}
          initial={{ opacity: reduce ? 1 : 0, scale: reduce ? 1 : 1.16 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            opacity: { delay: reduce ? 0 : 4.6, duration: 1.2, ease: "easeInOut" },
            scale: { delay: reduce ? 0 : 4.6, duration: 7, ease: EASE },
          }}
        >
          <PhotoLayer photo={photos.daVinciConsole} priority />
        </motion.div>
      </motion.div>

      {/* Grade for legibility */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,12,18,0.85)_0%,rgba(8,12,18,0.35)_45%,rgba(8,12,18,0.15)_100%)]" />
      {/* Final beat: settle darker so the button reads */}
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-black"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.35 }}
        transition={{ delay: end, duration: 1.2 }}
      />

      {/* Letterbox: open at the final beat */}
      {!reduce && (
        <>
          <motion.div
            aria-hidden
            className="absolute inset-x-0 top-0 h-[7svh] origin-top bg-black sm:h-[9svh]"
            animate={{ scaleY: [1, 1, 0] }}
            transition={{ duration: END + 1, times: [0, END / (END + 1), 1], ease: EASE }}
          />
          <motion.div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-[7svh] origin-bottom bg-black sm:h-[9svh]"
            animate={{ scaleY: [1, 1, 0] }}
            transition={{ duration: END + 1, times: [0, END / (END + 1), 1], ease: EASE }}
          />
        </>
      )}

      {/* Captions */}
      {!reduce && (
        <>
          <Beat at={0.9} dur={3.4} label="Robot-assisted surgery" line="Robotic arms hold the instruments over the patient." />
          <Beat at={5.2} dur={3.2} label="At the console" line="The surgeon steers every movement, watching a magnified 3D view." />
        </>
      )}

      {/* Final beat: into the site */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: end + 0.3, duration: 1.1, ease: EASE }}
        className="absolute bottom-[14svh] left-6 right-6 max-w-xl sm:left-12"
      >
        <p className="label text-white/65">da Vinci surgical system</p>
        <p className="mt-3 text-[clamp(28px,4.2vw,56px)] font-semibold leading-[1.05] tracking-[-0.03em]">Where medicine meets engineering.</p>
        <button
          ref={enterRef}
          type="button"
          onClick={enter}
          className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-[16px] font-medium text-ink shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition hover:bg-beige focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Enter website
          <ArrowRight size={17} className="transition group-hover:translate-x-0.5" />
        </button>
      </motion.div>

      {/* Progress through the film */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="absolute bottom-[7svh] left-0 h-px w-full origin-left bg-white/70 sm:bottom-[9svh]"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1, opacity: [1, 1, 0] }}
          transition={{ duration: END, ease: "linear", opacity: { duration: END + 0.6, times: [0, 0.93, 1] } }}
        />
      )}

      {/* Skip, always available */}
      <motion.button
        type="button"
        onClick={enter}
        initial={{ opacity: 0 }}
        animate={reduce ? { opacity: 0, visibility: "hidden" } : { opacity: [0, 1, 1, 0], visibility: ["visible", "visible", "visible", "hidden"] }}
        transition={{ delay: 0.8, duration: END, times: [0, 0.1, 0.92, 1] }}
        className="absolute right-4 top-[calc(7svh+12px)] rounded-full border border-white/30 bg-black/30 px-4 py-1.5 text-[13px] text-white/85 backdrop-blur-sm transition hover:bg-white/15 sm:right-8 sm:top-[calc(9svh+16px)]"
      >
        Skip intro
      </motion.button>

      <p className="absolute bottom-2 right-3 z-10 text-[10px] text-white/45">
        <span className="hidden sm:inline">da Vinci surgical system · photos: </span>Hospitalhoms (CC BY-SA 4.0), U.S. Navy Medicine
      </p>
    </motion.div>
  );
}
