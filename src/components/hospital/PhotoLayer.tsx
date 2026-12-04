"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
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

/**
 * Scroll progress (0 → 1) through a tall section whose content is pinned with
 * `position: sticky`. Returns the section ref, progress, and a helper that maps
 * progress to a push-in scale (flat when the visitor prefers reduced motion).
 */
export function useScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const reduce = useReducedMotion() ?? false;
  return { ref, progress: scrollYProgress, reduce };
}

/** A push-in: maps progress range to scale range, or holds still under reduced motion. */
export function usePush(progress: MotionValue<number>, input: number[], output: number[], reduce: boolean) {
  const moving = useTransform(progress, input, output);
  const still = useTransform(progress, () => output[0]);
  return reduce ? still : moving;
}
