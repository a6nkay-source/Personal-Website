"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experience, recognition } from "@/content/profile";
import { EASE, Eyebrow, Reveal } from "./ui/Reveal";

const KIND_COLOR: Record<string, string> = {
  Venture: "text-cyan border-cyan/30 bg-cyan/10",
  Leadership: "text-teal border-teal/30 bg-teal/10",
  Clinical: "text-rose-200 border-rose-200/25 bg-rose-200/10",
  Competition: "text-amber-200 border-amber-200/25 bg-amber-200/10",
  Research: "text-silver border-silver/25 bg-silver/10",
  Education: "text-mist border-line bg-white/5",
};

const isDev = process.env.NODE_ENV === "development";

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const pending = recognition.filter((r) => !r.verified);

  return (
    <section data-tour="timeline" id="timeline" className="relative py-28" aria-labelledby="timeline-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <Reveal className="mb-14 max-w-2xl px-2">
          <Eyebrow index="05">Experience & achievements</Eyebrow>
          <h2 id="timeline-title" className="mt-5 font-display text-[clamp(34px,4.6vw,56px)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Where the work happens.
          </h2>
        </Reveal>

        <div className="glass rounded-3xl px-5 py-10 sm:px-10">
          <ol ref={ref} className="relative">
            <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line sm:left-[147px]" />
            <motion.span aria-hidden className="absolute left-[7px] top-2 w-px origin-top bg-gradient-to-b from-cyan to-teal sm:left-[147px]" style={{ scaleY, bottom: 8 }} />

            {experience.map((e, i) => (
              <motion.li
                key={e.org}
                className="relative grid gap-2 pb-10 pl-8 last:pb-0 sm:grid-cols-[120px_1fr] sm:gap-12 sm:pl-0"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 0.8, ease: EASE, delay: i * 0.04 }}
              >
                <span className="hud pt-1.5 text-[10px] text-fog sm:text-right">{e.when}</span>
                <span aria-hidden className="absolute left-0 top-1.5 grid size-[15px] place-items-center rounded-full border border-cyan/50 bg-abyss sm:left-[140px]">
                  <span className="size-1.5 rounded-full bg-cyan" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-[19px] font-medium text-white">{e.org}</h3>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] ${KIND_COLOR[e.kind]}`}>{e.kind}</span>
                  </div>
                  <p className="mt-0.5 text-[14.5px] text-cyan/90">{e.role}</p>
                  <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-mist">{e.body}</p>
                  {e.points && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {e.points.map((p) => (
                        <li key={p} className="rounded-md bg-white/[0.04] px-2.5 py-1 text-[12.5px] text-mist">
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.li>
            ))}

            {/* Editable placeholders: visible only while running locally (npm run dev). */}
            {isDev &&
              pending.map((r) => (
                <li key={r.title} className="relative grid gap-2 pb-6 pl-8 sm:grid-cols-[120px_1fr] sm:gap-12 sm:pl-0">
                  <span className="hud pt-1.5 text-[10px] text-amber-200/70 sm:text-right">To verify</span>
                  <div className="rounded-xl border border-dashed border-amber-200/30 p-4">
                    <p className="text-[15px] text-amber-100/90">{r.title}</p>
                    <p className="mt-1 text-[12.5px] text-fog">
                      Placeholder (dev only). Add the exact award and year in src/content/profile.ts, then set verified: true.
                    </p>
                  </div>
                </li>
              ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
