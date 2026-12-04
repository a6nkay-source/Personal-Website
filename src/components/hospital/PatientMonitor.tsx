"use client";

import { useCanvasLoop } from "@/components/ui/useCanvasLoop";

/*
 * A bedside patient monitor drawn in code. Every value is synthetic: an analytic
 * ECG / pleth / respiration model with gentle, deterministic variation. It is
 * labelled on screen as a simulation and shows no patient identifiers.
 */

const C = {
  ecg: "#3ddc84",
  spo2: "#4cc9f0",
  resp: "#f4d35e",
  nibp: "#f1f1ee",
  temp: "#c7b8ea",
  dim: "rgba(241,241,238,0.55)",
  grid: "rgba(255,255,255,0.045)",
};

const g = (x: number, mu: number, s: number, a: number) => a * Math.exp(-0.5 * ((x - mu) / s) ** 2);

/** Smooth deterministic "noise" in [-1, 1]. */
const wobble = (t: number, seed: number) =>
  0.6 * Math.sin(t * 0.37 + seed) + 0.3 * Math.sin(t * 0.91 + seed * 2.1) + 0.1 * Math.sin(t * 2.3 + seed * 0.7);

const HR0 = 74;

/**
 * Beats elapsed by time t: the integral of a heart rate that drifts ±3 bpm.
 * Integrating (rather than t % beatLength) keeps every beat whole as the rate changes.
 */
const beats = (t: number) => {
  const drift =
    (-0.6 * Math.cos(0.074 * t + 1)) / 0.074 - (0.3 * Math.cos(0.182 * t + 2.1)) / 0.182 - (0.1 * Math.cos(0.46 * t + 0.7)) / 0.46;
  return (HR0 * t + 3 * drift) / 60;
};

const phase = (t: number) => {
  const b = beats(t);
  return b - Math.floor(b);
};

const ecg = (t: number) => {
  const p = phase(t);
  return g(p, 0.12, 0.022, 0.12) + g(p, 0.235, 0.008, -0.12) + g(p, 0.255, 0.009, 1) + g(p, 0.275, 0.009, -0.26) + g(p, 0.47, 0.045, 0.28);
};

const pleth = (t: number) => {
  const p = phase(t - 0.22);
  return g(p, 0.22, 0.075, 1) + g(p, 0.5, 0.07, 0.32);
};

const resp = (t: number) => {
  const rr = 15 + wobble(t * 0.1, 4);
  return Math.sin((t * rr * 2 * Math.PI) / 60);
};

export function PatientMonitor({ className = "" }: { className?: string }) {
  const ref = useCanvasLoop((x, t, w, h) => {
    x.fillStyle = "#060807";
    x.fillRect(0, 0, w, h);

    const pad = Math.max(8, w * 0.012);
    const top = Math.max(22, h * 0.075);
    const split = w * 0.69;
    const fs = (k: number) => Math.max(8, w * k);

    // Header
    x.fillStyle = "#121614";
    x.fillRect(0, 0, w, top);
    x.font = `600 ${fs(0.0135)}px Inter, Helvetica, Arial, sans-serif`;
    x.textBaseline = "middle";
    x.fillStyle = "#f4d35e";
    x.fillText("SIMULATED DATA", pad, top / 2);
    const sw = x.measureText("SIMULATED DATA").width;
    x.fillStyle = C.dim;
    x.font = `500 ${fs(0.0125)}px Inter, Helvetica, Arial, sans-serif`;
    const narrow = w < 560;
    x.fillText(narrow ? "Not a real patient" : "Illustrative demo · not a real patient · Bed 04", pad + sw + pad * 1.5, top / 2);
    const now = new Date();
    const clock = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    x.textAlign = "right";
    x.fillText(narrow ? clock : `Adult  ·  ${clock}`, w - pad, top / 2);
    x.textAlign = "left";

    // Waveform area
    const rows = [
      { label: "II", unit: "ECG  x1", color: C.ecg, fn: ecg, amp: 0.36, base: 0.68 },
      { label: "Pleth", unit: "", color: C.spo2, fn: pleth, amp: 0.34, base: 0.78 },
      { label: "Resp", unit: "", color: C.resp, fn: resp, amp: 0.2, base: 0.5 },
    ];
    const areaH = h - top - pad;
    const rowH = areaH / rows.length;
    const wx0 = pad;
    const wx1 = split - pad;
    const ww = wx1 - wx0;
    const pxPerSec = ww / 6; // 6-second sweep
    const cursor = ((t * pxPerSec) % ww + ww) % ww;
    const gap = Math.max(10, ww * 0.025);

    // faint grid
    x.strokeStyle = C.grid;
    x.lineWidth = 1;
    for (let gx = wx0; gx < wx1; gx += ww / 24) {
      x.beginPath();
      x.moveTo(gx, top);
      x.lineTo(gx, h);
      x.stroke();
    }

    rows.forEach((r, i) => {
      const y0 = top + rowH * i;
      x.fillStyle = r.color;
      x.font = `600 ${fs(0.012)}px Inter, Helvetica, Arial, sans-serif`;
      x.textBaseline = "top";
      x.fillText(r.label, wx0 + 2, y0 + pad * 0.6);
      if (r.unit) {
        x.fillStyle = C.dim;
        x.fillText(r.unit, wx0 + 2 + x.measureText(r.label).width + pad, y0 + pad * 0.6);
      }
      x.strokeStyle = r.color;
      x.lineWidth = Math.max(1.2, w * 0.0018);
      x.lineJoin = "round";
      x.beginPath();
      let pen = false;
      for (let px = 0; px <= ww; px += 1.5) {
        // Each column shows the value written when the sweep last passed it.
        let age = (cursor - px) / pxPerSec;
        if (age < 0) age += ww / pxPerSec;
        const ahead = (px - cursor + ww) % ww;
        if (ahead > 0 && ahead < gap) {
          pen = false;
          continue;
        }
        const v = r.fn(t - age);
        const y = y0 + rowH * r.base - v * rowH * r.amp;
        if (!pen) {
          x.moveTo(wx0 + px, y);
          pen = true;
        } else x.lineTo(wx0 + px, y);
      }
      x.stroke();
    });

    // Numerics (update every 2 s, like a real monitor's averaging)
    const tick = Math.floor(t / 2);
    const hr = Math.round(HR0 + 2.5 * wobble(tick * 0.9, 1));
    const spo2 = Math.round(98 + 0.8 * wobble(tick * 0.6, 2));
    const rr = Math.round(15 + wobble(tick * 0.4, 4));
    const tempC = (36.8 + 0.1 * wobble(tick * 0.05, 6)).toFixed(1);

    x.fillStyle = "#0b0e0c";
    x.fillRect(split, top, w - split, h - top);
    x.strokeStyle = "rgba(255,255,255,0.08)";
    x.beginPath();
    x.moveTo(split, top);
    x.lineTo(split, h);
    x.stroke();

    const nx = split + pad * 1.2;
    const nw = w - split - pad * 2.4;
    const cell = (y: number, hgt: number, label: string, unit: string, value: string, color: string, big: number, sub?: string) => {
      x.textBaseline = "top";
      x.textAlign = "left";
      x.fillStyle = color;
      x.font = `600 ${fs(0.012)}px Inter, Helvetica, Arial, sans-serif`;
      x.fillText(label, nx, y + pad * 0.6);
      x.fillStyle = C.dim;
      x.font = `500 ${fs(0.0105)}px Inter, Helvetica, Arial, sans-serif`;
      x.fillText(unit, nx, y + pad * 0.6 + fs(0.016));
      x.textAlign = "right";
      x.fillStyle = color;
      x.font = `500 ${fs(big)}px Inter, Helvetica, Arial, sans-serif`;
      x.textBaseline = "alphabetic";
      x.fillText(value, nx + nw, y + hgt - pad * 0.7);
      if (sub && !narrow) {
        x.textAlign = "left";
        x.font = `500 ${fs(0.0125)}px Inter, Helvetica, Arial, sans-serif`;
        x.fillText(sub, nx, y + hgt - pad * 0.7);
      }
      x.strokeStyle = "rgba(255,255,255,0.06)";
      x.beginPath();
      x.moveTo(split, y + hgt);
      x.lineTo(w, y + hgt);
      x.stroke();
    };

    const a = h - top;
    cell(top, a * 0.3, "HR", "bpm", String(hr), C.ecg, 0.068);
    cell(top + a * 0.3, a * 0.25, "SpO₂", "%", String(spo2), C.spo2, 0.058);
    cell(top + a * 0.55, a * 0.17, "NIBP", "mmHg", "118/76", C.nibp, 0.033, "(90)");
    cell(top + a * 0.72, a * 0.14, "RR", "rpm", String(rr), C.resp, 0.03);
    cell(top + a * 0.86, a * 0.14, "Temp", "°C", tempC, C.temp, 0.026);
    x.textAlign = "left";
    x.textBaseline = "alphabetic";
  });

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="Simulated bedside patient monitor showing synthetic ECG, pulse oximetry and respiration traces. Illustrative data, not a real patient."
      className={`block size-full ${className}`}
    />
  );
}
