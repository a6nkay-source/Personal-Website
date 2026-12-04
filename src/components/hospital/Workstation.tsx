"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { useCanvasLoop } from "@/components/ui/useCanvasLoop";

const EASE = [0.22, 1, 0.36, 1] as const;

/** What each screen is showing, in plain words, so nothing reads as real clinical data. */
const SCREEN_LABEL: Record<string, string> = {
  surgivision: "Synthetic laparoscopic clip",
  "uscapes-ai": "Illustrative concept · not product footage",
  hydrosense: "USGS station network",
  "drive-mumbai": "Simulation · OpenStreetMap city",
  "onconova-ai": "Synthetic demo CT",
  "biopathway-mapper": "Live database records",
  sightsense: "Hackathon build",
  "parkinsons-voice-ai": "External validation figure",
  freezeguard: "In progress · no results yet",
  stockpilot: "Recorded demo · simulated market",
  stockquest: "Live demo · generated prices",
  "ai-stock-research-lab": "No screenshots yet",
  "dynasty-ai": "Sample family data",
  anchor: "No screenshots yet",
  questar: "Live demo · static build",
  ride2rider: "Demo data · simulated drivers",
  "neon-escape": "No screenshots yet",
};

export function githubLink(p: Project) {
  return p.links.find((l) => /github\.com\/(a6nkay-source|ConnorSawaya|virajrungta)\//.test(l.href));
}

function Slides({ project }: { project: Project }) {
  const [i, setI] = useState(0);
  const n = project.images.length;

  useEffect(() => {
    if (n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % n), 5000);
    return () => window.clearInterval(id);
  }, [n]);

  const contain = project.slug === "parkinsons-voice-ai";
  return (
    <>
      <AnimatePresence initial={false}>
        <motion.div
          key={i}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <Image
            src={project.images[i].src}
            alt={project.images[i].alt}
            fill
            sizes="(max-width: 1024px) 94vw, 680px"
            className={contain ? "bg-white object-contain" : "object-cover"}
          />
        </motion.div>
      </AnimatePresence>
      {n > 1 && (
        <div className="absolute bottom-2.5 right-3 z-10 flex gap-1.5">
          {project.images.map((img, k) => (
            <button
              key={img.src}
              type="button"
              aria-label={`Show image ${k + 1} of ${n}: ${img.alt}`}
              aria-pressed={k === i}
              onClick={() => setI(k)}
              className={`h-1.5 rounded-full transition-all ${k === i ? "w-5 bg-white" : "w-1.5 bg-white/45 hover:bg-white/80"}`}
            />
          ))}
        </div>
      )}
    </>
  );
}

/** USCAPES.ai has no product images yet: an illustrative hearing-assistance signal chain. */
function SignalChain() {
  const ref = useCanvasLoop((x, t, w, h) => {
    x.fillStyle = "#0d1116";
    x.fillRect(0, 0, w, h);
    x.strokeStyle = "rgba(255,255,255,0.05)";
    x.lineWidth = 1;
    for (let gx = 0; gx < w; gx += w / 16) {
      x.beginPath();
      x.moveTo(gx, 0);
      x.lineTo(gx, h);
      x.stroke();
    }
    const trace = (y0: number, noise: number, color: string, amp: number) => {
      x.strokeStyle = color;
      x.lineWidth = 1.4;
      x.beginPath();
      for (let i = 0; i <= w; i += 2) {
        const u = i / w;
        const env = Math.max(0, Math.sin(u * 7 + t * 1.2)) ** 2;
        const v =
          env * amp * Math.sin(u * 140 + t * 7) * Math.sin(u * 23 - t * 1.6) +
          noise * amp * 0.3 * Math.sin(u * 410 + t * 31) * Math.sin(u * 97 + t * 6);
        if (i === 0) x.moveTo(i, y0 + v);
        else x.lineTo(i, y0 + v);
      }
      x.stroke();
    };
    trace(h * 0.3, 1, "rgba(200,205,212,0.7)", h * 0.11);
    trace(h * 0.66, 0.05, "#8fb7d8", h * 0.11);
    x.font = `500 ${Math.max(9, w * 0.017)}px Inter, Helvetica, Arial, sans-serif`;
    x.fillStyle = "rgba(255,255,255,0.6)";
    x.fillText("Input: speech + background noise", 14, 22);
    x.fillText("Assisted output", 14, h * 0.5 + 4);
  });

  return (
    <>
      <canvas ref={ref} className="absolute inset-0 size-full" aria-hidden />
      <div className="absolute inset-x-3 bottom-9 flex flex-wrap items-center gap-1.5">
        {["Microphone", "Enhance", "Transcribe", "Translate"].map((s, k) => (
          <span key={s} className="flex items-center gap-1.5">
            <span className="rounded border border-white/15 bg-white/5 px-2 py-0.5 text-[10.5px] text-white/80">{s}</span>
            {k < 3 && <span className="text-white/35">→</span>}
          </span>
        ))}
      </div>
    </>
  );
}

/** A recorded demo on the monitor: muted, looping, and only playing while on screen. */
function DemoVideo({ video, alt }: { video: NonNullable<Project["video"]>; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={video.src}
      poster={video.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={alt}
      className="absolute inset-0 size-full object-cover object-left-top"
    />
  );
}

/** No screenshots yet: a plain title screen in the project's accent colour. */
function TitleScreen({ project }: { project: Project }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-center bg-[#0f1318] px-[8%]" aria-hidden>
      <div className="absolute inset-0 opacity-30" style={{ background: `radial-gradient(80% 90% at 85% 15%, ${project.accent}, transparent 60%)` }} />
      <p className="relative font-mono text-[clamp(9px,1.1vw,12px)] uppercase tracking-[0.18em]" style={{ color: project.accent }}>
        {project.category}
      </p>
      <p className="relative mt-2 text-[clamp(22px,3.4vw,44px)] font-semibold leading-none tracking-[-0.03em] text-white">{project.name}</p>
      <p className="relative mt-3 max-w-[80%] text-[clamp(11px,1.3vw,15px)] leading-snug text-white/65">{project.tagline}</p>
    </div>
  );
}

/** A desk monitor: matte bezel, stand, and a screen showing the project. */
function Monitor({ project }: { project: Project }) {
  return (
    <div className="relative">
      <div className="bezel rounded-[14px] p-[1.4%] pb-[2.4%]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[4px] bg-black">
          {project.video ? (
            <DemoVideo video={project.video} alt={project.images[0]?.alt ?? project.name} />
          ) : project.images.length ? (
            <Slides project={project} />
          ) : project.slug === "uscapes-ai" ? (
            <SignalChain />
          ) : (
            <TitleScreen project={project} />
          )}
          <div aria-hidden className="screen-glare pointer-events-none absolute inset-0" />
          <span className="pointer-events-none absolute bottom-2.5 left-3 rounded bg-black/55 px-2 py-0.5 text-[10.5px] text-white/85 backdrop-blur-sm">
            {SCREEN_LABEL[project.slug]}
          </span>
        </div>
      </div>
      {/* Stand */}
      <div aria-hidden className="mx-auto h-[38px] w-[9%] min-w-[34px] bg-[linear-gradient(90deg,#9a9ea4,#c9ccd0,#9a9ea4)]" />
      <div aria-hidden className="relative z-10 mx-auto -mb-[6px] h-[9px] w-[30%] rounded-t-[6px] bg-[linear-gradient(180deg,#c9ccd0,#8f9399)] shadow-[0_6px_10px_-4px_rgba(0,0,0,0.5)]" />
    </div>
  );
}

/** The desk the monitor stands on: laminate top, front edge, keyboard. */
function Desk() {
  return (
    <div aria-hidden className="relative -mx-[6%]">
      <div className="h-[34px] bg-[linear-gradient(180deg,#e4ddd0,#d6cebf)] [clip-path:polygon(3%_0,97%_0,100%_100%,0_100%)]" />
      <div className="h-[12px] bg-[linear-gradient(180deg,#bfb6a6,#a89f8f)] shadow-[0_18px_30px_-14px_rgba(40,30,15,0.45)]" />
      {/* Keyboard */}
      <div className="absolute left-1/2 top-[11px] h-[13px] w-[38%] -translate-x-1/2 rounded-[3px] bg-[linear-gradient(180deg,#f2f1ee,#d5d3ce)] shadow-[0_2px_3px_rgba(0,0,0,0.25)] [clip-path:polygon(1.5%_0,98.5%_0,100%_100%,0_100%)]" />
      <div className="absolute left-[73%] top-[12px] h-[11px] w-[5%] rounded-[6px] bg-[linear-gradient(180deg,#f2f1ee,#d2d0cb)] shadow-[0_2px_3px_rgba(0,0,0,0.25)]" />
    </div>
  );
}

export function Workstation({ project, flip = false }: { project: Project; flip?: boolean }) {
  const github = githubLink(project);
  const isPrivate = !github && project.note?.toLowerCase().includes("private");

  return (
    <article id={project.slug} aria-labelledby={`${project.slug}-name`} className="scroll-mt-24">
      <div className={`grid items-end gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1, ease: EASE }}
        >
          <Monitor project={project} />
          <Desk />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1, ease: EASE, delay: 0.1 }}
          className="pb-2 lg:pb-[80px]"
        >
          <p className="label text-blue">{project.category}</p>
          <h3 id={`${project.slug}-name`} className="mt-3 text-[clamp(30px,3.4vw,44px)] font-semibold leading-[1.02] tracking-[-0.03em] text-ink">
            {project.name}
          </h3>
          <p className="mt-3 text-[18px] leading-snug text-ink/85">{project.tagline}</p>
          <p className="mt-4 text-[15.5px] leading-relaxed text-slate">{project.summary}</p>

          <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 border-t border-line pt-4 text-[13.5px]">
            <dt className="text-muted">Role</dt>
            <dd className="text-ink">{project.role}</dd>
            {project.tech.length > 0 && (
              <>
                <dt className="text-muted">Built with</dt>
                <dd className="text-ink">{project.tech.join(" · ")}</dd>
              </>
            )}
            {project.highlight && (
              <>
                <dt className="text-muted">Note</dt>
                <dd className="text-ink">{project.highlight}</dd>
              </>
            )}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href={`/projects/${project.slug}`}
              className="group inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-[14px] font-medium text-white transition hover:bg-ink"
            >
              Explore Project
              <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
            </Link>
            {github && (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[14px] font-medium text-slate underline-offset-4 transition hover:text-ink hover:underline"
              >
                GitHub <ArrowUpRight size={14} />
              </a>
            )}
            {isPrivate && <span className="text-[13.5px] text-muted">Private repository</span>}
          </div>
        </motion.div>
      </div>
    </article>
  );
}
