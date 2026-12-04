"use client";

import Image from "next/image";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { createContext, useContext, useEffect, useRef } from "react";
import type { ScenePhoto } from "@/content/photos";

/**
 * A full-bleed photograph that can be pushed into (scaled) toward its focus point.
 * object-position and transform-origin share the focus, so the focus stays put on
 * screen however the photo is cropped.
 */
export function PhotoLayer({
  photo,
  scale,
  opacity,
  priority = false,
  className = "",
  imgClassName = "",
  children,
}: {
  photo: ScenePhoto;
  scale?: MotionValue<number> | number;
  opacity?: MotionValue<number> | number;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  children?: React.ReactNode;
}) {
  const [fx, fy] = photo.focus;
  const origin = `${fx * 100}% ${fy * 100}%`;
  return (
    <motion.div
      className={`absolute inset-0 overflow-hidden will-change-transform ${className}`}
      style={{ scale, opacity, transformOrigin: origin }}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority={priority}
        sizes="100vw"
        className={`object-cover ${imgClassName}`}
        style={{ objectPosition: origin }}
      />
      {children}
    </motion.div>
  );
}

/** Whether the book page a scene sits on is the open one. Outside the book, always open. */
export const PageContext = createContext({ active: true });

/**
 * Progress (0 → 1) through a scene's timeline. Each scene fills one page of the book,
 * and its timeline plays by itself, over `duration` seconds up to `to`, when its page
 * opens. Under reduced motion it jumps straight to the end state.
 */
export function useScene({ duration = 8, to = 1, delay = 0.25 }: { duration?: number; to?: number; delay?: number } = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const progress = useMotionValue(0);
  const { active } = useContext(PageContext);

  useEffect(() => {
    if (!active) return;
    if (reduce) {
      progress.set(to);
      return;
    }
    progress.set(0);
    const run = animate(progress, to, { duration, delay, ease: "linear" });
    return () => run.stop();
  }, [active, reduce, progress, duration, to, delay]);

  return { ref, progress, reduce };
}

/** A push-in: maps progress range to scale range, or holds still under reduced motion. */
export function usePush(progress: MotionValue<number>, input: number[], output: number[], reduce: boolean) {
  const moving = useTransform(progress, input, output);
  const still = useTransform(progress, () => output[0]);
  return reduce ? still : moving;
}
