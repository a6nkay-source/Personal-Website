"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { stops } from "./lab/tour";
import { Chip, EASE, Eyebrow, Reveal } from "./ui/Reveal";
import { useCanvasLoop } from "./ui/useCanvasLoop";

const HUD_LABEL: Record<string, string> = {
  surgivision: "Segmentation · synthetic clip",
  "uscapes-ai": "Signal chain · illustrative concept",
  hydrosense: "Forecast network · USGS stations",
  "drive-mumbai": "Simulation · OpenStreetMap city",
  "onconova-ai": "CT analysis · synthetic demo data",
  "biopathway-mapper": "Pathway explorer · live records",
  sightsense: "Hardware · hackathon build",
  "parkinsons-voice-ai": "External validation · figure",
};

function ScreenDisplay({ project }: { project: Project }) {
  const [i, setI] = useState(0);
  const n = project.images.length;

  useEffect(() => {
    if (n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % n), 4500);
    return () => window.clearInterval(id);
  }, [n]);

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-black">
      <AnimatePresence initial={false}>
        <motion.div
          key={i}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <Image
            src={project.images[i].src}
            alt={project.images[i].alt}
            fill
            sizes="(max-width: 820px) 92vw, 520px"
            className={project.slug === "parkinsons-voice-ai" ? "bg-white object-contain" : "object-cover"}
          />
        </motion.div>
      </AnimatePresence>
      <ScreenChrome label={HUD_LABEL[project.slug]} />
      {n > 1 && (
        <div className="absolute bottom-3 right-3 flex gap-1.5">
          {project.images.map((img, k) => (
            <button
              key={img.src}
              type="button"
              aria-label={`Show image ${k + 1} of ${n}: ${img.alt}`}
              onClick={() => setI(k)}
              className={`h-1.5 rounded-full transition-all ${k === i ? "w-5 bg-cyan" : "w-1.5 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ScreenChrome({ label }: { label: string }) {
  return (
    <>
      <div className="scanline" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(3,8,20,0.7),transparent_40%)]" />
      {(["left-2 top-2 border-l border-t", "right-2 top-2 border-r border-t", "left-2 bottom-2 border-l border-b", "right-2 bottom-2 border-r border-b"] as const).map((c) => (
        <span key={c} className={`pointer-events-none absolute size-4 border-cyan/70 ${c}`} />
      ))}
      <span className="hud absolute bottom-3 left-4 flex items-center gap-2 text-[10px] text-white/85">
        <span className="pulse-soft size-1.5 rounded-full bg-teal" />
        {label}
      </span>
    </>
  );
}

/** USCAPES.ai has no screenshots yet: an illustrative hearing-assistance signal chain. */
function AudioDisplay() {
  const ref = useCanvasLoop((x, t, w, h) => {
    x.clearRect(0, 0, w, h);
    const g = x.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#0a1834");
    g.addColorStop(1, "#040b1a");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    const wave = (y0: number, noise: number, color: string, amp: number) => {
      x.strokeStyle = color;
      x.lineWidth = 1.6;
      x.beginPath();
      for (let i = 0; i <= w; i += 2) {
        const u = i / w;
        const env = Math.max(0, Math.sin(u * 8 + t * 1.5)) ** 2;
        const v =
          env * amp * Math.sin(u * 120 + t * 8) * Math.sin(u * 21 - t * 2) +
          noise * amp * 0.28 * Math.sin(u * 380 + t * 29) * Math.sin(u * 91 + t * 7);
        if (i === 0) x.moveTo(i, y0 + v);
        else x.lineTo(i, y0 + v);
      }
      x.stroke();
    };
    wave(h * 0.3, 1, "rgba(169,184,208,0.65)", h * 0.12);
    wave(h * 0.68, 0.06, "#5ce1ff", h * 0.12);
    x.font = "500 10px ui-monospace, Menlo, monospace";
    x.fillStyle = "rgba(92,225,255,0.85)";
    x.fillText("INPUT · SPEECH + BACKGROUND NOISE", 14, 20);
    x.fillText("ASSISTED OUTPUT", 14, h * 0.5);
  });

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line">
      <canvas ref={ref} className="absolute inset-0 size-full" aria-hidden />
      <div className="absolute inset-x-3 bottom-10 flex flex-wrap items-center gap-1.5">
        {["Microphone", "Enhance", "Transcribe", "Translate"].map((s, k) => (
          <span key={s} className="flex items-center gap-1.5">
            <span className="rounded-md border border-cyan/30 bg-abyss/70 px-2 py-1 font-mono text-[10px] text-cyan">{s}</span>
            {k < 3 && <span className="text-fog">→</span>}
          </span>
        ))}
      </div>
      <ScreenChrome label="Illustrative concept · not product footage" />
    </div>
  );
}

function StationPanel({ project, k }: { project: Project; k: number }) {
  const stop = stops.find((s) => s.id === project.slug)!;
  const panelLeft = stop.side === 1; // display is on the right wall, so text sits left
  const github = project.links.find((l) => l.href.includes("github.com/a6nkay-source") || l.href.includes("github.com/ConnorSawaya"));

  return (
    <section
      data-tour={project.slug}
      id={project.slug}
      aria-labelledby={`${project.slug}-title`}
      className="relative flex min-h-[135svh] items-center py-24"
    >
      <div className={`mx-auto flex w-full max-w-6xl px-4 sm:px-8 ${panelLeft ? "justify-start" : "justify-end"}`}>
        <motion.article
          className="glass w-full max-w-[500px] rounded-3xl p-5 sm:p-7"
          initial={{ opacity: 0, x: panelLeft ? -40 : 40, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: false, amount: 0.35 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <div className="mb-5 flex items-center justify-between">
            <p className="hud text-cyan">
              Station {String(k + 1).padStart(2, "0")}
              <span className="text-fog"> / {String(projects.length).padStart(2, "0")}</span>
            </p>
            <p className="hud hidden text-right text-[10px] text-fog sm:block">{project.category}</p>
          </div>

          <h3 id={`${project.slug}-title`} className="font-display text-[clamp(34px,4.2vw,48px)] font-semibold leading-none tracking-[-0.03em] text-white">
            {project.name}
          </h3>
          <p className="mt-3 text-[17px] leading-snug text-white/85">{project.tagline}</p>
          {project.highlight && (
            <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-3 py-1 text-[12.5px] font-medium text-teal">
              {project.highlight}
            </p>
          )}

          <div className="mt-6">{project.images.length ? <ScreenDisplay project={project} /> : <AudioDisplay />}</div>

          <p className="mt-6 text-[15px] leading-relaxed text-mist">{project.summary}</p>
          {project.tech.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          )}
          <p className="mt-4 text-[13px] text-fog">
            Role: <span className="text-mist">{project.role}</span>
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
            <Link
              href={`/projects/${project.slug}`}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-abyss transition hover:bg-cyan"
            >
              Explore project
              <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
            </Link>
            {github && (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[14px] text-mist transition hover:text-white"
              >
                GitHub <ArrowUpRight size={14} />
              </a>
            )}
            {!github && project.note?.includes("private") && <span className="text-[13px] text-fog">Private repository</span>}
          </div>
        </motion.article>
      </div>
    </section>
  );
}

export function Stations() {
  return (
    <div id="stations">
      <div className="mx-auto max-w-6xl px-6 pt-24 sm:px-8">
        <Reveal className="max-w-xl">
          <Eyebrow index="01">Research stations</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(36px,5vw,60px)] font-semibold leading-[1.02] tracking-[-0.03em]">
            A guided walk through <span className="text-gradient">my work.</span>
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-mist">
            Eight stations, each one a real project. Every description comes from the project&apos;s own repository, and the
            prototypes are labelled as prototypes.
          </p>
        </Reveal>
      </div>
      {projects.map((p, k) => (
        <StationPanel key={p.slug} project={p} k={k} />
      ))}
    </div>
  );
}
