"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useId, useMemo, useState } from "react";
import { EASE, Eyebrow, Reveal } from "./ui/Reveal";
import { useCanvasLoop } from "./ui/useCanvasLoop";
import { seeded } from "./lab/random";

const MONO = "500 10px ui-monospace, Menlo, monospace";

function SimLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="hud inline-flex items-center gap-2 rounded-md border border-amber-300/25 bg-amber-300/[0.07] px-2.5 py-1 text-[9.5px] text-amber-200/90">
      <span className="size-1.5 rounded-full bg-amber-300/80" />
      {children}
    </p>
  );
}

function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: readonly T[]; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-lg border border-line bg-black/20 p-0.5">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={value === o}
          onClick={() => onChange(o)}
          className={`rounded-md px-3 py-1.5 text-[12.5px] transition ${value === o ? "bg-cyan/15 text-cyan" : "text-mist hover:text-white"}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function Toggle({ on, onChange, children }: { on: boolean; onChange: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="inline-flex items-center gap-2.5 text-[12.5px] text-mist hover:text-white"
    >
      <span className={`relative h-5 w-9 rounded-full border transition ${on ? "border-cyan/60 bg-cyan/25" : "border-line bg-black/30"}`}>
        <span className={`absolute top-0.5 size-3.5 rounded-full transition-all ${on ? "left-[18px] bg-cyan" : "left-0.5 bg-fog"}`} />
      </span>
      {children}
    </button>
  );
}

/* ================= Medical imaging ================= */

const WINDOWS = { Lung: [1500, -600], "Soft tissue": [400, 40], Bone: [1800, 400] } as const;
type Win = keyof typeof WINDOWS;

function useNoise() {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const x = c.getContext("2d")!;
    const img = x.createImageData(256, 256);
    const rand = seeded(11);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = rand() * 255;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = 22;
    }
    x.putImageData(img, 0, 0);
    return c;
  }, []);
}

function CtCanvas({ slice, win, overlay }: { slice: number; win: Win; overlay: boolean }) {
  const noise = useNoise();
  const ref = useCanvasLoop(
    (x, t, w, h) => {
      const [W, L] = WINDOWS[win];
      const g = (hu: number) => {
        const v = Math.round(Math.min(1, Math.max(0, (hu - (L - W / 2)) / W)) * 255);
        return `rgb(${v},${v},${Math.min(255, v + 6)})`;
      };
      const s = slice / 100;
      const size = Math.min(w, h);
      x.fillStyle = g(-1000);
      x.fillRect(0, 0, w, h);
      x.save();
      x.translate(w / 2, h / 2);
      const k = size / 400;
      const bodyScale = 0.86 + 0.14 * Math.sin(Math.PI * (0.2 + s * 0.6));
      // fat + body
      x.fillStyle = g(-90);
      x.beginPath(); x.ellipse(0, 0, 170 * k * bodyScale, 125 * k * bodyScale, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = g(45);
      x.beginPath(); x.ellipse(0, 0, 160 * k * bodyScale, 116 * k * bodyScale, 0, 0, Math.PI * 2); x.fill();
      // ribs
      x.fillStyle = g(650);
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2 + 0.1;
        if (Math.abs(Math.sin(a)) > 0.92 && Math.sin(a) > 0) continue;
        x.beginPath();
        x.ellipse(Math.cos(a) * 150 * k * bodyScale, Math.sin(a) * 106 * k * bodyScale, 7 * k, 5 * k, a, 0, Math.PI * 2);
        x.fill();
      }
      // lungs
      const lung = 0.55 + 0.45 * Math.sin(Math.PI * s);
      x.fillStyle = g(-820);
      x.beginPath(); x.ellipse(-62 * k, -6 * k, 56 * k * lung + 10 * k, 82 * k * lung, -0.12, 0, Math.PI * 2); x.fill();
      x.beginPath(); x.ellipse(62 * k, -6 * k, 56 * k * lung + 10 * k, 82 * k * lung, 0.12, 0, Math.PI * 2); x.fill();
      // vessels
      x.fillStyle = g(-500);
      for (let i = 0; i < 18; i++) {
        const a = i * 2.39996;
        const r = (12 + (i % 6) * 9) * k * lung;
        x.beginPath(); x.arc((i % 2 ? 62 : -62) * k + Math.cos(a) * r, -6 * k + Math.sin(a) * r * 1.3, 2.2 * k, 0, Math.PI * 2); x.fill();
      }
      // heart / mediastinum
      const heart = Math.max(0, Math.sin(Math.PI * (s - 0.25) * 1.6));
      x.fillStyle = g(40);
      x.beginPath(); x.ellipse(10 * k, 18 * k, 42 * k * (0.4 + heart * 0.6), 38 * k * (0.4 + heart * 0.6), 0.3, 0, Math.PI * 2); x.fill();
      x.fillStyle = g(180);
      x.beginPath(); x.arc(-8 * k, -26 * k, 11 * k, 0, Math.PI * 2); x.fill();
      // spine
      x.fillStyle = g(900);
      x.beginPath(); x.ellipse(0, 92 * k * bodyScale, 20 * k, 18 * k, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = g(250);
      x.beginPath(); x.ellipse(0, 92 * k * bodyScale, 9 * k, 8 * k, 0, 0, Math.PI * 2); x.fill();
      // nodule
      const nod = Math.max(0, 1 - Math.abs(s - 0.46) / 0.12);
      if (nod > 0) {
        x.fillStyle = g(30);
        x.beginPath(); x.arc(-78 * k, -34 * k, 13 * k * Math.sqrt(nod), 0, Math.PI * 2); x.fill();
      }
      x.restore();
      if (noise) {
        x.globalAlpha = 0.9;
        x.drawImage(noise, (t * 40) % 64 - 64, 0, w + 128, h + 128);
        x.globalAlpha = 1;
      }
      if (overlay && nod > 0) {
        const cx = w / 2 - 78 * k;
        const cy = h / 2 - 34 * k;
        const r = 13 * k * Math.sqrt(nod);
        const halo = x.createRadialGradient(cx, cy, r * 0.8, cx, cy, r * 2.4);
        halo.addColorStop(0, "rgba(255,190,90,0.35)");
        halo.addColorStop(1, "rgba(255,190,90,0)");
        x.fillStyle = halo;
        x.beginPath(); x.arc(cx, cy, r * 2.4, 0, Math.PI * 2); x.fill();
        x.strokeStyle = "#2dd4bf";
        x.lineWidth = 1.6;
        x.setLineDash([4, 3]);
        x.beginPath(); x.arc(cx, cy, r + 2, 0, Math.PI * 2); x.stroke();
        x.setLineDash([]);
        x.font = MONO;
        x.fillStyle = "#2dd4bf";
        x.fillText("MODEL OUTLINE", cx + r + 8, cy - 4);
        x.fillStyle = "rgba(255,200,120,0.95)";
        x.fillText("UNCERTAINTY", cx + r + 8, cy + 10);
      }
      x.font = MONO;
      x.fillStyle = "rgba(92,225,255,0.85)";
      x.fillText(`AXIAL · SLICE ${String(Math.round(slice)).padStart(3, "0")}/100`, 12, 20);
      x.fillText(`W ${WINDOWS[win][0]}  L ${WINDOWS[win][1]}`, 12, 34);
      x.fillStyle = "rgba(255,255,255,0.5)";
      x.fillText("R", 10, h / 2);
      x.fillText("L", w - 16, h / 2);
    },
    [slice, win, overlay, noise],
  );
  return <canvas ref={ref} className="size-full" role="img" aria-label="Simulated CT slice of a chest phantom, not patient data" />;
}

function ImagingTable() {
  const [panel, setPanel] = useState<"Slice viewer" | "OncoNova app">("Slice viewer");
  const [slice, setSlice] = useState(46);
  const [win, setWin] = useState<Win>("Lung");
  const [overlay, setOverlay] = useState(true);
  const sliderId = useId();

  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-black sm:aspect-[4/3.2]">
        {panel === "Slice viewer" ? (
          <CtCanvas slice={slice} win={win} overlay={overlay} />
        ) : (
          <Image src="/images/projects/onconova-scan.jpg" alt="OncoNova AI showing lesion outlines on a synthetic demo CT" fill sizes="(max-width: 1024px) 92vw, 560px" className="object-cover" />
        )}
      </div>
      <div className="flex flex-col gap-5">
        <SimLabel>{panel === "Slice viewer" ? "Simulated phantom · not patient data" : "Screenshot · synthetic demo CT"}</SimLabel>
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight">Medical imaging table</h3>
          <p className="mt-2 text-[14.5px] leading-relaxed text-mist">
            Scroll through slices of a procedurally drawn chest phantom, change the display window, and switch on a model-style
            outline with its uncertainty halo, the idea at the heart of OncoNova AI.
          </p>
        </div>
        <Segmented label="Panel" value={panel} options={["Slice viewer", "OncoNova app"] as const} onChange={setPanel} />
        {panel === "Slice viewer" && (
          <>
            <div>
              <label htmlFor={sliderId} className="hud mb-2 flex justify-between text-[10px] text-fog">
                <span>Slice</span>
                <span className="text-cyan">{slice}</span>
              </label>
              <input id={sliderId} type="range" min={1} max={100} value={slice} onChange={(e) => setSlice(+e.target.value)} className="w-full accent-cyan" />
            </div>
            <Segmented label="Window" value={win} options={Object.keys(WINDOWS) as Win[]} onChange={setWin} />
            <Toggle on={overlay} onChange={setOverlay}>
              Model outline + uncertainty
            </Toggle>
          </>
        )}
      </div>
    </div>
  );
}

/* ================= AI research ================= */

const PIPE = [
  { id: "data", label: "Public data", body: "Only openly available cohorts and records. Credentialed datasets are documented, never substituted with synthetic stand-ins." },
  { id: "prep", label: "Leakage-safe split", body: "Splits by subject, not by recording, so the same person never appears in both training and test data." },
  { id: "model", label: "Model", body: "Gradient-boosted trees, 3-D U-Nets or physics-informed networks, chosen for the problem." },
  { id: "cal", label: "Calibrate", body: "Checks whether predicted probabilities match observed outcomes, with conformal prediction intervals." },
  { id: "ext", label: "External test", body: "Evaluate on completely independent cohorts, stations or states the model never saw." },
  { id: "report", label: "Honest report", body: "Report what happened, including results that don't transfer." },
];

const RESULTS = [
  { label: "Parkinson's · internal CV", value: 0.73 },
  { label: "Parkinson's · holdout", value: 0.71 },
  { label: "Parkinson's · external (Little 2008)", value: 0.88 },
  { label: "Parkinson's · external (Sakar 2013)", value: 0.67, adapted: 0.75 },
];

function AiTable() {
  const [sel, setSel] = useState("ext");
  const node = PIPE.find((p) => p.id === sel)!;
  return (
    <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr]">
      <div className="flex flex-col gap-6">
        <div className="relative overflow-x-auto rounded-2xl border border-line bg-black/30 p-5">
          <svg viewBox="0 0 600 120" className="min-w-[520px]" role="img" aria-label="Research pipeline from public data to an honest report">
            <line x1="40" y1="60" x2="560" y2="60" stroke="rgba(92,225,255,0.25)" strokeWidth="1.5" />
            <line x1="40" y1="60" x2="560" y2="60" stroke="#5ce1ff" strokeWidth="1.5" className="flow" />
            {PIPE.map((p, i) => {
              const cx = 40 + i * 104;
              const on = p.id === sel;
              return (
                <g key={p.id} onClick={() => setSel(p.id)} className="cursor-pointer">
                  <circle cx={cx} cy="60" r={on ? 15 : 11} fill={on ? "rgba(92,225,255,0.2)" : "#071226"} stroke={on ? "#5ce1ff" : "rgba(150,200,255,0.4)"} strokeWidth="1.5" />
                  <circle cx={cx} cy="60" r="3.5" fill={on ? "#5ce1ff" : "#6f809e"} />
                  <text x={cx} y={i % 2 ? 100 : 30} textAnchor="middle" fill={on ? "#eef4ff" : "#a9b8d0"} fontSize="12" fontFamily="inherit">
                    {p.label}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="mt-2 flex flex-wrap gap-1.5 lg:hidden">
            {PIPE.map((p) => (
              <button key={p.id} type="button" onClick={() => setSel(p.id)} className={`rounded-md px-2 py-1 text-[11px] ${p.id === sel ? "bg-cyan/15 text-cyan" : "text-mist"}`}>
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={sel} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            <p className="hud text-[10px] text-cyan">Stage · {node.label}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-mist">{node.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div>
        <h3 className="font-display text-2xl font-semibold tracking-tight">AI research table</h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-mist">Subject-level ROC-AUC reported in the Parkinson&apos;s Voice AI repository.</p>
        <div className="mt-5 space-y-4">
          {RESULTS.map((r, i) => (
            <div key={r.label}>
              <div className="mb-1.5 flex justify-between text-[12.5px]">
                <span className="text-mist">{r.label}</span>
                <span className="font-mono text-white">
                  {r.value.toFixed(2)}
                  {r.adapted && <span className="text-teal"> → {r.adapted.toFixed(2)}</span>}
                </span>
              </div>
              <div className="relative h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                {r.adapted && (
                  <motion.div className="absolute inset-y-0 left-0 rounded-full bg-teal/50" initial={{ width: 0 }} whileInView={{ width: `${r.adapted * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE, delay: 0.3 + i * 0.1 }} />
                )}
                <motion.div className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan/70 to-cyan" initial={{ width: 0 }} whileInView={{ width: `${r.value * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE, delay: 0.2 + i * 0.1 }} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[12.5px] leading-relaxed text-fog">
          The 0.67 → 0.75 lift comes from label-free domain adaptation. OncoNova AI&apos;s phantom-trained models reach a Dice of
          only 0.03 on real CT, and the app says so.
        </p>
      </div>
    </div>
  );
}

/* ================= Surgical technology ================= */

function SurgicalCanvas({ seg, track }: { seg: boolean; track: boolean }) {
  const ref = useCanvasLoop(
    (x, t, w, h) => {
      x.fillStyle = "#000";
      x.fillRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.48;
      x.save();
      x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.clip();
      // tissue
      const bg = x.createRadialGradient(cx - R * 0.2, cy - R * 0.3, R * 0.1, cx, cy, R * 1.1);
      bg.addColorStop(0, "#c07a6c");
      bg.addColorStop(0.55, "#7c3d3a");
      bg.addColorStop(1, "#2a1012");
      x.fillStyle = bg;
      x.fillRect(0, 0, w, h);
      // organ-like region (simulated)
      const ox = cx + Math.sin(t * 0.4) * 4;
      const oy = cy - R * 0.12;
      const organ = x.createRadialGradient(ox - 20, oy - 20, 5, ox, oy, R * 0.45);
      organ.addColorStop(0, "#d6b98f");
      organ.addColorStop(1, "#7d6a45");
      x.fillStyle = organ;
      x.beginPath(); x.ellipse(ox, oy, R * 0.38, R * 0.24, -0.35, 0, Math.PI * 2); x.fill();
      // speculars
      x.fillStyle = "rgba(255,255,255,0.35)";
      for (let i = 0; i < 6; i++) {
        x.beginPath(); x.ellipse(cx + Math.cos(i * 1.7) * R * 0.5, cy + Math.sin(i * 2.3) * R * 0.4, 6, 2.5, i, 0, Math.PI * 2); x.fill();
      }
      // instruments
      const tips = [
        { x: cx - R * 0.15 + Math.sin(t * 0.9) * R * 0.18, y: cy + R * 0.05 + Math.cos(t * 0.7) * R * 0.12, from: [cx - R * 1.1, cy + R * 0.9] },
        { x: cx + R * 0.22 + Math.cos(t * 0.6) * R * 0.14, y: cy - R * 0.02 + Math.sin(t * 1.1) * R * 0.1, from: [cx + R * 1.1, cy + R * 0.8] },
      ];
      tips.forEach((p, i) => {
        const ang = Math.atan2(p.y - p.from[1], p.x - p.from[0]);
        x.save();
        x.translate(p.x, p.y);
        x.rotate(ang);
        const shaft = x.createLinearGradient(0, -9, 0, 9);
        shaft.addColorStop(0, "#4a5260");
        shaft.addColorStop(0.5, "#c9d2de");
        shaft.addColorStop(1, "#2a3038");
        x.fillStyle = shaft;
        x.fillRect(-R * 1.6, -8, R * 1.6, 16);
        x.fillStyle = "#1c2128";
        const open = 0.25 + 0.2 * Math.sin(t * 2 + i);
        x.save(); x.rotate(-open); x.fillRect(0, -4, 22, 5); x.restore();
        x.save(); x.rotate(open); x.fillRect(0, -1, 22, 5); x.restore();
        x.restore();
        if (seg) {
          x.save();
          x.translate(p.x, p.y);
          x.rotate(ang);
          x.fillStyle = "rgba(92,225,255,0.32)";
          x.fillRect(-R * 1.6, -10, R * 1.6 + 24, 20);
          x.restore();
        }
      });
      if (seg) {
        x.fillStyle = "rgba(45,212,191,0.28)";
        x.beginPath(); x.ellipse(ox, oy, R * 0.38, R * 0.24, -0.35, 0, Math.PI * 2); x.fill();
        x.font = MONO;
        x.fillStyle = "#2dd4bf";
        x.fillText("REGION · ORGAN (SIM)", ox - R * 0.2, oy - R * 0.28);
      }
      if (track) {
        tips.forEach((p, i) => {
          x.strokeStyle = "#5ce1ff";
          x.lineWidth = 1.4;
          x.strokeRect(p.x - 26, p.y - 26, 52, 52);
          x.font = MONO;
          x.fillStyle = "#5ce1ff";
          x.fillText(`INSTRUMENT ${i ? "B" : "A"}`, p.x - 26, p.y - 32);
          x.strokeStyle = "rgba(92,225,255,0.35)";
          x.setLineDash([3, 4]);
          x.beginPath();
          for (let k = 0; k < 24; k++) {
            const tt = t - k * 0.06;
            const px = i ? cx + R * 0.22 + Math.cos(tt * 0.6) * R * 0.14 : cx - R * 0.15 + Math.sin(tt * 0.9) * R * 0.18;
            const py = i ? cy - R * 0.02 + Math.sin(tt * 1.1) * R * 0.1 : cy + R * 0.05 + Math.cos(tt * 0.7) * R * 0.12;
            if (k === 0) x.moveTo(px, py);
            else x.lineTo(px, py);
          }
          x.stroke();
          x.setLineDash([]);
        });
      }
      const vig = x.createRadialGradient(cx, cy, R * 0.6, cx, cy, R);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(0,0,0,0.75)");
      x.fillStyle = vig;
      x.fillRect(0, 0, w, h);
      x.restore();
      x.strokeStyle = "rgba(92,225,255,0.35)";
      x.lineWidth = 1;
      x.beginPath(); x.arc(cx, cy, R + 4, 0, Math.PI * 2); x.stroke();
      x.font = MONO;
      x.fillStyle = "rgba(92,225,255,0.85)";
      x.fillText("LAPAROSCOPE · SIM", 12, 20);
      x.fillText(`T+${t.toFixed(1)}s`, 12, 34);
    },
    [seg, track],
  );
  return <canvas ref={ref} className="size-full" role="img" aria-label="Simulated laparoscopic scene with instrument tracking, illustrative only" />;
}

function SurgicalTable() {
  const [seg, setSeg] = useState(true);
  const [track, setTrack] = useState(true);
  const [panel, setPanel] = useState<"Simulation" | "SurgiVision app">("Simulation");
  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-black">
        {panel === "Simulation" ? (
          <SurgicalCanvas seg={seg} track={track} />
        ) : (
          <Image src="/images/projects/surgivision-pov.jpg" alt="SurgiVision segmenting a synthetic laparoscopic clip" fill sizes="(max-width: 1024px) 92vw, 560px" className="object-cover" />
        )}
      </div>
      <div className="flex flex-col gap-5">
        <SimLabel>{panel === "Simulation" ? "Simulated scene · illustrative only" : "Screenshot · synthetic clip"}</SimLabel>
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight">Surgical technology table</h3>
          <p className="mt-2 text-[14.5px] leading-relaxed text-mist">
            A drawn laparoscopic view showing the two ideas behind SurgiVision: labelling every pixel by what it is, and
            following each instrument from frame to frame.
          </p>
        </div>
        <Segmented label="Panel" value={panel} options={["Simulation", "SurgiVision app"] as const} onChange={setPanel} />
        {panel === "Simulation" && (
          <div className="flex flex-col gap-3">
            <Toggle on={seg} onChange={setSeg}>
              Segmentation overlay
            </Toggle>
            <Toggle on={track} onChange={setTrack}>
              Instrument tracking
            </Toggle>
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= Biomedical engineering (hearing) ================= */

function HearingCanvas({ reduction }: { reduction: number }) {
  const ref = useCanvasLoop(
    (x, t, w, h) => {
      x.clearRect(0, 0, w, h);
      const k = reduction / 100;
      const sig = (u: number, tt: number, noise: number) => {
        const env = Math.max(0, Math.sin(u * 7 + tt * 1.3)) ** 2;
        return env * Math.sin(u * 110 + tt * 7) * Math.sin(u * 19 - tt * 1.8) + noise * 0.45 * Math.sin(u * 420 + tt * 33) * Math.sin(u * 87 + tt * 9);
      };
      const row = (y0: number, noise: number, color: string, label: string) => {
        x.font = MONO;
        x.fillStyle = "rgba(92,225,255,0.8)";
        x.fillText(label, 8, y0 - h * 0.13);
        x.strokeStyle = color;
        x.lineWidth = 1.5;
        x.beginPath();
        for (let i = 0; i <= w; i += 2) {
          const v = sig(i / w, t, noise) * h * 0.09;
          if (i === 0) x.moveTo(i, y0 + v);
          else x.lineTo(i, y0 + v);
        }
        x.stroke();
      };
      row(h * 0.2, 1, "rgba(169,184,208,0.7)", "MICROPHONE INPUT");
      row(h * 0.52, 1 - k, "#5ce1ff", `ENHANCED OUTPUT · NOISE REDUCTION ${reduction}%`);
      // spectrum
      const bars = 40;
      const bw = w / bars;
      x.fillStyle = "rgba(92,225,255,0.8)";
      x.fillText("SPECTRUM", 8, h * 0.72);
      for (let i = 0; i < bars; i++) {
        const f = i / bars;
        const speech = Math.exp(-(((f - 0.22) / 0.13) ** 2)) * (0.6 + 0.4 * Math.sin(t * 3 + i));
        const noise = (1 - k) * 0.35 * (0.5 + 0.5 * Math.sin(t * 7 + i * 1.7)) * (0.4 + f);
        const v = Math.max(0.03, speech * 0.8 + noise);
        const bh = v * h * 0.22;
        const gr = x.createLinearGradient(0, h - bh, 0, h);
        gr.addColorStop(0, f < 0.45 ? "#5ce1ff" : "rgba(169,184,208,0.7)");
        gr.addColorStop(1, "rgba(92,225,255,0.1)");
        x.fillStyle = gr;
        x.fillRect(i * bw + 1, h - bh - 4, bw - 2, bh);
      }
    },
    [reduction],
  );
  return <canvas ref={ref} className="size-full" role="img" aria-label="Illustrative audio signal before and after noise reduction" />;
}

function BioTable() {
  const [reduction, setReduction] = useState(70);
  const id = useId();
  const blocks = ["Microphone", "Edge processor", "Speech enhancement", "Earpiece or captions"];
  return (
    <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
      <div className="flex flex-col gap-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-[linear-gradient(180deg,#0a1834,#040b1a)] p-3">
          <HearingCanvas reduction={reduction} />
        </div>
        <div className="flex flex-wrap items-center gap-2" aria-label="Hardware and software signal chain">
          {blocks.map((b, i) => (
            <span key={b} className="flex items-center gap-2">
              <span className={`rounded-lg border px-3 py-1.5 text-[12px] ${i % 2 ? "border-teal/30 text-teal" : "border-cyan/30 text-cyan"}`}>{b}</span>
              {i < blocks.length - 1 && (
                <svg width="26" height="8" aria-hidden>
                  <line x1="0" y1="4" x2="26" y2="4" stroke="#5ce1ff" strokeWidth="1.2" className="flow" />
                </svg>
              )}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-5">
        <SimLabel>Illustrative concept · not USCAPES.ai&apos;s design</SimLabel>
        <div>
          <h3 className="font-display text-2xl font-semibold tracking-tight">Biomedical engineering table</h3>
          <p className="mt-2 text-[14.5px] leading-relaxed text-mist">
            How a hearing-assistance device can work: hardware picks up sound, software separates speech from noise, and the
            result goes to an earpiece or on-screen captions. This is the problem space USCAPES.ai works in.
          </p>
        </div>
        <div>
          <label htmlFor={id} className="hud mb-2 flex justify-between text-[10px] text-fog">
            <span>Noise reduction</span>
            <span className="text-cyan">{reduction}%</span>
          </label>
          <input id={id} type="range" min={0} max={100} value={reduction} onChange={(e) => setReduction(+e.target.value)} className="w-full accent-cyan" />
        </div>
      </div>
    </div>
  );
}

/* ================= Section ================= */

const TABLES = [
  { id: "imaging", label: "Medical imaging", el: <ImagingTable /> },
  { id: "ai", label: "AI research", el: <AiTable /> },
  { id: "surgical", label: "Surgical technology", el: <SurgicalTable /> },
  { id: "bme", label: "Biomedical engineering", el: <BioTable /> },
];

export function Workstations() {
  const [tab, setTab] = useState(TABLES[0].id);
  return (
    <section data-tour="lab" id="lab" className="relative py-28" aria-labelledby="lab-title">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <Reveal className="mb-10 max-w-2xl px-2">
          <Eyebrow index="02">Research workstations</Eyebrow>
          <h2 id="lab-title" className="mt-5 font-display text-[clamp(34px,4.6vw,56px)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Step up to the tables.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-mist">
            Four interactive benches that show the ideas behind the projects. Every image here is simulated or illustrative. No
            patient data is shown.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass rounded-3xl p-4 sm:p-7">
            <div role="tablist" aria-label="Workstations" className="mb-7 flex gap-1 overflow-x-auto border-b border-line pb-3">
              {TABLES.map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={tab === t.id}
                  aria-controls={`panel-${t.id}`}
                  onClick={() => setTab(t.id)}
                  className={`relative shrink-0 rounded-lg px-4 py-2 text-[14px] transition ${tab === t.id ? "text-white" : "text-mist hover:text-white"}`}
                >
                  {tab === t.id && <motion.span layoutId="tab-bg" className="absolute inset-0 rounded-lg bg-white/[0.07]" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
                  <span className="relative">{t.label}</span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              {TABLES.filter((t) => t.id === tab).map((t) => (
                <motion.div
                  key={t.id}
                  role="tabpanel"
                  id={`panel-${t.id}`}
                  aria-labelledby={`tab-${t.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  {t.el}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
