"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import type { Department } from "@/content/departments";
import type { ScenePhoto } from "@/content/photos";
import { projects } from "@/content/projects";
import { PhotoLayer, usePush, useScene } from "./PhotoLayer";
import { Workstation } from "./Workstation";

/** One photo in the establishing sequence: fades in over the previous one and pushes in. */
function Shot({ photo, k, n, p, reduce }: { photo: ScenePhoto; k: number; n: number; p: MotionValue<number>; reduce: boolean }) {
  const seg = 1 / n;
  const a = k * seg;
  const b = a + seg;
  const scale = usePush(p, [Math.max(0, a - seg * 0.25), b], [1.03, 1.22], reduce);
  const opacity = useTransform(p, k === 0 ? [0, 1] : [a - seg * 0.25, a + seg * 0.05], k === 0 ? [1, 1] : [0, 1]);
  return <PhotoLayer photo={photo} scale={scale} opacity={opacity} />;
}

export function DepartmentScene({ dept }: { dept: Department }) {
  const { ref, progress, reduce } = useScene();
  const n = dept.photos.length;
  const textOpacity = useTransform(progress, [0, 0.12, 0.8, 0.96], [0, 1, 1, 0]);
  const textY = useTransform(progress, [0, 0.12], [20, 0]);
  const fade = useTransform(progress, [0.8, 0.95], [0, 1]);
  const list = dept.projects.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);

  return (
    <section id={dept.id} aria-labelledby={`${dept.id}-title`} className="relative bg-paper">
      <div ref={ref} style={{ height: `${110 + 70 * n}svh` }} className="relative">
        <div className="sticky top-0 -mb-px h-[calc(100svh+1px)] overflow-hidden bg-paper">
          {dept.photos.map((ph, k) => (
            <Shot key={ph.src} photo={ph} k={k} n={n} p={progress} reduce={reduce} />
          ))}
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,24,32,0.35)_0%,transparent_30%,transparent_55%,rgba(18,24,32,0.55)_100%)]" />

          {/* Wayfinding sign */}
          <motion.div style={{ opacity: textOpacity }} className="sign absolute left-4 top-20 rounded-[4px] px-4 py-3 text-white sm:left-10 sm:top-24 sm:px-5">
            <div className="flex items-center gap-4">
              <span className="text-[26px] font-semibold tabular leading-none text-white/90 sm:text-[30px]">{dept.number}</span>
              <span className="h-8 w-px bg-white/25" />
              <span>
                <span id={`${dept.id}-title`} className="block text-[15px] font-semibold tracking-[0.02em] sm:text-[17px]">
                  {dept.title}
                </span>
                <span className="block text-[11.5px] tracking-[0.04em] text-white/65">{dept.wing}</span>
              </span>
            </div>
          </motion.div>

          <motion.p
            style={{ opacity: textOpacity, y: textY }}
            className="absolute bottom-8 left-4 right-4 max-w-xl rounded-2xl bg-shell/90 p-5 text-[15.5px] leading-relaxed text-slate shadow-[0_20px_50px_-25px_rgba(0,0,0,0.5)] backdrop-blur-md sm:bottom-12 sm:left-10 sm:right-auto sm:p-6 sm:text-[16.5px]"
          >
            {dept.intro}
          </motion.p>

          <motion.div aria-hidden className="absolute -inset-px bg-paper" style={{ opacity: fade }} />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl space-y-28 px-5 pb-32 pt-4 sm:px-10 sm:pb-40">
        {list.map((p, k) => (
          <Workstation key={p.slug} project={p} flip={k % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
