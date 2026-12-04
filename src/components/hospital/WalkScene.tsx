"use client";

import { motion, useMotionValueEvent, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { walkVideo } from "@/content/photos";
import { useScene } from "./PhotoLayer";

/**
 * The walk to the ICU. Real footage of a doctor walking down a hospital corridor,
 * with the camera following from behind. The page's timeline drives the playhead,
 * so the doctor walks the corridor when the page opens (the clip was re-encoded with
 * a keyframe every 6 frames so seeking stays smooth). Under reduced motion the
 * first frame stays still.
 */
export function WalkScene() {
  const { ref, progress: p, reduce } = useScene({ duration: 11, to: 0.87 });
  const video = useRef<HTMLVideoElement>(null);
  const target = useRef(0);

  // Pick the file for the screen size once, without re-rendering.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.src = window.matchMedia("(max-width: 768px)").matches ? walkVideo.small : walkVideo.large;
    v.load();
    // iOS only allows seeking once playback has been started; start and stop at once.
    v.play()
      .then(() => v.pause())
      .catch(() => {});
  }, []);

  // Ease the playhead toward the scroll position each frame.
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const tick = () => {
      const v = video.current;
      if (v && v.duration && !v.seeking) {
        const goal = target.current * (v.duration - 0.05);
        const d = goal - v.currentTime;
        // Jump when far behind (a fast scroll), otherwise glide so the walk stays fluid.
        if (Math.abs(d) > 1.2) v.currentTime = goal - Math.sign(d) * 0.3;
        else if (Math.abs(d) > 0.02) v.currentTime = v.currentTime + d * 0.45;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const walk = useTransform(p, [0.02, 0.86], [0, 1], { clamp: true });
  useMotionValueEvent(walk, "change", (v) => (target.current = v));

  const videoScale = useTransform(p, [0, 1], [1, reduce ? 1 : 1.06]);
  const doorOpacity = useTransform(p, [0.88, 1], [0, 1]);
  const cap = useTransform(p, [0.03, 0.1], [0, 1]);
  const capY = useTransform(cap, [0, 1], [14, 0]);

  return (
    <section ref={ref} id="walk" aria-labelledby="walk-title" className="relative h-svh bg-ink">
      <div className="relative h-full overflow-hidden">
        <motion.video
          ref={video}
          muted
          playsInline
          preload="auto"
          poster={walkVideo.poster}
          aria-label={walkVideo.alt}
          style={{ scale: videoScale }}
          className="absolute inset-0 size-full object-cover"
        />
        {/* Same grade as the photographs: a touch warmer, shadows lifted */}
        <div aria-hidden className="absolute inset-0 bg-[#f2e6d0] opacity-[0.07] mix-blend-multiply" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,rgba(18,24,32,0.55),transparent)]" />

        {/* The walk ends at the ICU: fade to the corridor wall the next scene opens on */}
        <motion.div aria-hidden className="absolute inset-0 bg-[#e6dfd1]" style={{ opacity: doorOpacity }} />

        <motion.div
          style={{ opacity: cap, y: capY }}
          className="pointer-events-none absolute bottom-24 left-4 right-4 max-w-md rounded-2xl bg-black/50 p-5 text-white backdrop-blur-md sm:bottom-10 sm:left-10 sm:right-auto sm:p-6"
        >
          <p className="label text-white/65">Toward intensive care</p>
          <h2 id="walk-title" className="mt-2 text-[clamp(22px,2.4vw,30px)] font-semibold leading-tight tracking-[-0.02em]">
            Down the corridor.
          </h2>
          <p className="mt-2.5 text-[15px] leading-relaxed text-white/80">
            Medicine happens on foot, between rooms. Follow the doctor to the ICU, then on through the departments where the work in
            this portfolio lives.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
