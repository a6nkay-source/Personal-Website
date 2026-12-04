"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { stops, tour } from "./tour";

const LabScene = dynamic(() => import("./LabScene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Measures the `[data-tour]` sections and turns scroll position into `tour.t`. */
function useTourScroll() {
  useEffect(() => {
    let anchors: number[] = [];

    const measure = () => {
      anchors = stops.map((s, i) => {
        const el = document.querySelector<HTMLElement>(`[data-tour="${s.id}"]`);
        if (!el) return i === 0 ? 0 : anchors[i - 1] ?? 0;
        const r = el.getBoundingClientRect();
        const top = r.top + window.scrollY;
        if (i === 0) return 0;
        // A stop is "reached" when its section is centred in the viewport.
        return Math.max(0, top + Math.min(r.height, window.innerHeight * 1.4) / 2 - window.innerHeight / 2);
      });
      update();
    };

    const update = () => {
      const y = window.scrollY;
      let t = 0;
      for (let i = 0; i < anchors.length - 1; i++) {
        const a = anchors[i];
        const b = anchors[i + 1];
        if (y >= b) {
          t = i + 1;
          continue;
        }
        if (y >= a) t = i + (b > a ? (y - a) / (b - a) : 0);
        break;
      }
      tour.t = t;
      window.dispatchEvent(new CustomEvent("tour", { detail: t }));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, []);
}

export default function LabBackground() {
  const [mode, setMode] = useState<"pending" | "full" | "lite" | "none">("pending");
  const [loading, setLoading] = useState(true);
  useTourScroll();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    tour.reducedMotion = mq.matches;
    const onChange = () => (tour.reducedMotion = mq.matches);
    mq.addEventListener("change", onChange);

    const small = window.matchMedia("(max-width: 820px)").matches;
    const weak = (navigator.hardwareConcurrency ?? 8) <= 4;
    // Deciding after mount keeps server and client HTML identical.
    const next = !hasWebGL() ? "none" : small || weak ? "lite" : "full";
    /* eslint-disable react-hooks/set-state-in-effect -- browser capabilities are only known after mount */
    setMode(next);
    if (next === "none") setLoading(false);
    /* eslint-enable react-hooks/set-state-in-effect */

    const done = () => setLoading(false);
    window.addEventListener("lab-ready", done);
    const timer = window.setTimeout(done, 6000);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("lab-ready", done);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <div aria-hidden className="fixed inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_0%,#0d2448_0%,#040a18_55%,#02060f_100%)]" />
      <div aria-hidden className="fixed inset-0 -z-10">
        {(mode === "full" || mode === "lite") && <LabScene lite={mode === "lite"} />}
      </div>
      {/* Readability: darken the edges where text panels sit */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-[5] bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(2,6,15,0.55)_100%)]"
      />
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-abyss"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
          >
            <div className="flex flex-col items-center gap-6">
              <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden>
                <circle cx="36" cy="36" r="32" fill="none" stroke="rgba(92,225,255,0.15)" strokeWidth="1.5" />
                <motion.circle
                  cx="36"
                  cy="36"
                  r="32"
                  fill="none"
                  stroke="#5ce1ff"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, rotate: -90 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2.4, ease: "easeInOut" }}
                  style={{ originX: "50%", originY: "50%" }}
                />
                <text x="36" y="41" textAnchor="middle" fill="#eef4ff" fontSize="15" fontWeight="600" letterSpacing="1.5">
                  AK
                </text>
              </svg>
              <p className="hud text-cyan/80">Initialising laboratory</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
