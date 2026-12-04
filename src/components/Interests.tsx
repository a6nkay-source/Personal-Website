"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { interests } from "@/content/profile";
import { EASE, Eyebrow, Reveal } from "./ui/Reveal";

const C = "#5ce1ff";
const T = "#2dd4bf";
const DIM = "rgba(150,200,255,0.25)";

/** Small animated scientific illustrations, one per interest. */
function Illustration({ id }: { id: string }) {
  switch (id) {
    case "cancer":
      return (
        <svg viewBox="0 0 200 200" className="size-full" aria-hidden>
          <ellipse cx="100" cy="100" rx="80" ry="62" fill="none" stroke={DIM} strokeWidth="1.5" />
          <ellipse cx="70" cy="96" rx="26" ry="38" fill="rgba(92,225,255,0.06)" stroke={DIM} />
          <ellipse cx="130" cy="96" rx="26" ry="38" fill="rgba(92,225,255,0.06)" stroke={DIM} />
          <circle cx="62" cy="82" r="7" fill={T} className="pulse-soft" />
          <circle cx="62" cy="82" r="14" fill="none" stroke={T} strokeDasharray="3 3" className="spin-slow" />
          <line x1="20" y1="100" x2="180" y2="100" stroke={C} strokeWidth="1" opacity="0.6">
            <animate attributeName="y1" values="40;160;40" dur="5s" repeatCount="indefinite" />
            <animate attributeName="y2" values="40;160;40" dur="5s" repeatCount="indefinite" />
          </line>
        </svg>
      );
    case "ai-health":
      return (
        <svg viewBox="0 0 200 200" className="size-full" aria-hidden>
          {[40, 100, 160].map((x, li) =>
            [50, 100, 150].map((y) => (
              <g key={`${x}${y}`}>
                {li < 2 &&
                  [50, 100, 150].map((y2) => <line key={y2} x1={x} y1={y} x2={x + 60} y2={y2} stroke={DIM} />)}
                <circle cx={x} cy={y} r="7" fill="#071226" stroke={li === 2 ? T : C} strokeWidth="1.5" />
              </g>
            )),
          )}
          <circle r="3" fill={C}>
            <animateMotion dur="2.4s" repeatCount="indefinite" path="M40 50 L100 100 L160 150" />
          </circle>
          <circle r="3" fill={T}>
            <animateMotion dur="2.4s" begin="0.8s" repeatCount="indefinite" path="M40 150 L100 50 L160 100" />
          </circle>
        </svg>
      );
    case "vision":
      return (
        <svg viewBox="0 0 200 200" className="size-full" aria-hidden>
          <rect x="30" y="40" width="140" height="120" rx="8" fill="none" stroke={DIM} />
          <path d="M30 130 Q70 90 100 120 T170 100 L170 160 L30 160Z" fill="rgba(45,212,191,0.12)" stroke={T} strokeWidth="1" />
          <rect x="60" y="62" width="44" height="40" fill="none" stroke={C} strokeWidth="1.5">
            <animate attributeName="x" values="60;96;60" dur="4s" repeatCount="indefinite" />
          </rect>
          <text x="62" y="58" fill={C} fontSize="8" fontFamily="monospace">TRACK</text>
          <line x1="30" y1="40" x2="170" y2="40" stroke={C} opacity="0.7">
            <animate attributeName="y1" values="40;160;40" dur="3.5s" repeatCount="indefinite" />
            <animate attributeName="y2" values="40;160;40" dur="3.5s" repeatCount="indefinite" />
          </line>
        </svg>
      );
    case "bme":
      return (
        <svg viewBox="0 0 200 200" className="size-full" aria-hidden>
          <rect x="40" y="70" width="50" height="60" rx="6" fill="none" stroke={C} />
          <rect x="110" y="70" width="50" height="60" rx="6" fill="none" stroke={T} />
          {[80, 92, 104, 116].map((y) => (
            <line key={y} x1="90" y1={y} x2="110" y2={y} stroke={C} className="flow" />
          ))}
          <path d="M20 160 Q40 140 60 160 T100 160 T140 160 T180 160" fill="none" stroke={C} strokeWidth="1.5">
            <animate attributeName="d" dur="1.6s" repeatCount="indefinite" values="M20 160 Q40 140 60 160 T100 160 T140 160 T180 160;M20 160 Q40 180 60 160 T100 160 T140 160 T180 160;M20 160 Q40 140 60 160 T100 160 T140 160 T180 160" />
          </path>
          <circle cx="65" cy="100" r="8" fill="none" stroke={C} className="pulse-soft" />
          <rect x="125" y="88" width="20" height="24" rx="2" fill="rgba(45,212,191,0.15)" stroke={T} />
        </svg>
      );
    case "neuro":
      return (
        <svg viewBox="0 0 200 200" className="size-full" aria-hidden>
          <circle cx="100" cy="100" r="16" fill="rgba(92,225,255,0.12)" stroke={C} strokeWidth="1.5" />
          {[0, 50, 110, 170, 230, 290].map((a) => {
            const r = (a * Math.PI) / 180;
            const x2 = 100 + Math.cos(r) * 75;
            const y2 = 100 + Math.sin(r) * 75;
            return (
              <g key={a}>
                <path d={`M${100 + Math.cos(r) * 16} ${100 + Math.sin(r) * 16} Q${100 + Math.cos(r + 0.4) * 45} ${100 + Math.sin(r + 0.4) * 45} ${x2} ${y2}`} fill="none" stroke={DIM} strokeWidth="1.5" />
                <circle cx={x2} cy={y2} r="3" fill={T} />
              </g>
            );
          })}
          <circle r="2.5" fill={C}>
            <animateMotion dur="1.8s" repeatCount="indefinite" path="M116 100 Q140 120 175 100" />
          </circle>
        </svg>
      );
    case "robotics":
      return (
        <svg viewBox="0 0 200 200" className="size-full" aria-hidden>
          <line x1="40" y1="165" x2="160" y2="165" stroke={DIM} />
          <rect x="70" y="150" width="40" height="15" rx="3" fill="none" stroke={C} />
          <g style={{ transformOrigin: "90px 150px" }}>
            <animateTransform attributeName="transform" type="rotate" values="-12 90 150;12 90 150;-12 90 150" dur="4s" repeatCount="indefinite" />
            <line x1="90" y1="150" x2="90" y2="95" stroke={C} strokeWidth="5" strokeLinecap="round" />
            <circle cx="90" cy="95" r="6" fill="#071226" stroke={T} strokeWidth="1.5" />
            <g>
              <animateTransform attributeName="transform" type="rotate" values="30 90 95;-20 90 95;30 90 95" dur="3s" repeatCount="indefinite" />
              <line x1="90" y1="95" x2="140" y2="80" stroke={C} strokeWidth="4" strokeLinecap="round" />
              <path d="M140 80 l10 -6 M140 80 l10 6" stroke={T} strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 200 200" className="size-full" aria-hidden>
          <path d="M20 120 C50 100 70 140 100 120 S150 100 180 120" fill="none" stroke={C} strokeWidth="1.5">
            <animate attributeName="d" dur="5s" repeatCount="indefinite" values="M20 120 C50 100 70 140 100 120 S150 100 180 120;M20 120 C50 140 70 100 100 120 S150 140 180 120;M20 120 C50 100 70 140 100 120 S150 100 180 120" />
          </path>
          <path d="M20 140 C60 125 80 155 120 140 S160 128 180 140" fill="none" stroke={T} strokeWidth="1" opacity="0.7" />
          {[50, 95, 140].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="60" x2={x} y2="118" stroke={DIM} strokeDasharray="2 3" />
              <circle cx={x} cy="60" r="5" fill="none" stroke={C} />
              <circle cx={x} cy="60" r="10" fill="none" stroke={C} opacity="0.4" className="pulse-soft" style={{ animationDelay: `${i * 0.5}s` }} />
            </g>
          ))}
        </svg>
      );
  }
}

export function Interests() {
  const [active, setActive] = useState(interests[0].id);
  const it = interests.find((i) => i.id === active)!;

  return (
    <section data-tour="interests" id="interests" className="relative flex min-h-[120svh] items-center py-28" aria-labelledby="interests-title">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
        <Reveal className="mb-10 max-w-2xl px-2">
          <Eyebrow index="04">Research interests</Eyebrow>
          <h2 id="interests-title" className="mt-5 font-display text-[clamp(34px,4.6vw,56px)] font-semibold leading-[1.02] tracking-[-0.03em]">
            The questions I keep coming back to.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div role="tablist" aria-label="Research interests" aria-orientation="vertical" className="glass flex flex-col rounded-3xl p-2">
              {interests.map((i, k) => (
                <button
                  key={i.id}
                  role="tab"
                  id={`interest-${i.id}`}
                  aria-selected={active === i.id}
                  aria-controls="interest-panel"
                  onClick={() => setActive(i.id)}
                  onMouseEnter={() => setActive(i.id)}
                  className="group relative flex items-center gap-4 rounded-2xl px-4 py-3.5 text-left"
                >
                  {active === i.id && <motion.span layoutId="interest-bg" className="absolute inset-0 rounded-2xl border border-cyan/25 bg-cyan/[0.07]" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
                  <span className="hud relative w-6 text-[10px] text-fog">{String(k + 1).padStart(2, "0")}</span>
                  <span className="relative flex-1">
                    <span className={`block text-[15.5px] transition ${active === i.id ? "text-white" : "text-mist group-hover:text-white"}`}>{i.title}</span>
                    <span className="block text-[12.5px] text-fog">{i.short}</span>
                  </span>
                </button>
              ))}
            </div>

            <div id="interest-panel" role="tabpanel" aria-labelledby={`interest-${active}`} className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
              <AnimatePresence mode="wait">
                <motion.div key={active} className="relative" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE }}>
                  <div className="mx-auto aspect-square w-full max-w-[260px]">
                    <Illustration id={active} />
                  </div>
                  <h3 className="mt-4 font-display text-[28px] font-semibold tracking-tight">{it.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-mist">{it.body}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {it.related.map((r) => (
                      <Link key={r.slug} href={`/projects/${r.slug}`} className="group inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-[13px] text-white transition hover:border-cyan/50">
                        {r.label}
                        <ArrowRight size={13} className="text-cyan transition group-hover:translate-x-0.5" />
                      </Link>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
