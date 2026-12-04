"use client";

import Image from "next/image";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { photos } from "@/content/photos";
import { PatientMonitor } from "./PatientMonitor";
import { usePush, useScene } from "./PhotoLayer";

import { asset } from "@/lib/base";
/** Opacity that is 1 between a and b, with short fades at either end. */
function useBetween(p: MotionValue<number>, a: number, b: number, fade = 0.04) {
  return useTransform(p, [a, a + fade, b - fade, b], [0, 1, 1, b >= 1 ? 1 : 0]);
}

function Caption({
  opacity,
  eyebrow,
  title,
  children,
  tone = "light",
}: {
  opacity: MotionValue<number>;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  const y = useTransform(opacity, [0, 1], [14, 0]);
  return (
    <motion.div
      style={{ opacity, y }}
      className={`pointer-events-none absolute bottom-24 left-4 right-4 max-w-md rounded-2xl p-5 backdrop-blur-md sm:bottom-10 sm:left-10 sm:right-auto sm:p-6 ${
        tone === "light" ? "bg-shell/88 text-ink shadow-[0_20px_50px_-25px_rgba(0,0,0,0.45)]" : "bg-black/55 text-white"
      }`}
    >
      <p className={`label ${tone === "light" ? "text-blue" : "text-white/65"}`}>{eyebrow}</p>
      <h2 className="mt-2 text-[clamp(22px,2.4vw,30px)] font-semibold leading-tight tracking-[-0.02em]">{title}</h2>
      <div className={`mt-2.5 text-[15px] leading-relaxed ${tone === "light" ? "text-slate" : "text-white/80"}`}>{children}</div>
    </motion.div>
  );
}

/**
 * Scene 02, the centrepiece. The doctor from the walk arrives at the ICU viewing
 * window and stands looking in; the camera follows their eyeline through the glass and
 * in on the bedside monitor, which becomes a live simulated monitor drawn in code.
 */
export function IcuScene() {
  const { ref, progress: p, reduce } = useScene({ duration: 20 });
  const [mx, my] = photos.icuRoom.focus;

  // 1. The doctor steps up to the glass (arriving from the walk)
  const arrive = usePush(p, [0, 0.12], [1.1, 1], reduce);
  const arriveY = useTransform(p, [0, 0.12], ["4%", "0%"]);
  const sceneIn = useTransform(p, [0, 0.05], [0, 1]);

  // 2. Hold on the room through the glass, then the camera moves up to the monitor
  const viewScale = usePush(p, [0.06, 0.4, 0.5, 0.6, 0.72], [1, 1.16, 1.9, 3.3, 6.4], reduce);
  const glassOpacity = useTransform(p, [0.42, 0.55], [1, 0]);
  const roomDim = useTransform(p, [0.6, 0.71], [0, 0.94]);

  // 3. The live monitor
  const monitorOpacity = useTransform(p, [0.68, 0.76], [0, 1]);
  const monitorScale = usePush(p, [0.68, 0.82], [0.9, 1], reduce);

  const capA = useBetween(p, 0.04, 0.22);
  const capB = useBetween(p, 0.24, 0.42);
  const capC = useBetween(p, 0.78, 1);

  /*
   * The opening is sized to the photo's own aspect, so the whole room shows through.
   * --oh / --ow are its height and width; the camera pushes toward the monitor in it.
   */
  const aspect = photos.icuRoom.width / photos.icuRoom.height;
  const vars = {
    "--oh": `min(70svh, ${(0.9 / aspect) * 100}vw)`,
    "--ow": `calc(var(--oh) * ${aspect})`,
    "--cy": "48%",
  } as React.CSSProperties;
  const origin = `calc(50% + ${mx - 0.5} * var(--ow)) calc(var(--cy) + ${my - 0.5} * var(--oh))`;

  return (
    <section ref={ref} id="icu" aria-labelledby="icu-title" className="relative h-svh bg-[#e6dfd1]">
      <h2 id="icu-title" className="sr-only">
        ICU viewing area
      </h2>
      <div className="relative h-full overflow-hidden" style={vars}>
        {/* The corridor wall and the ICU viewing window */}
        <motion.div aria-hidden className="absolute inset-0 will-change-transform" style={{ scale: viewScale, opacity: sceneIn, transformOrigin: origin }}>
          {/* Wall: warm paint, light falling from the corridor ceiling */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#e9e3d6_0%,#e3dccd_60%,#d9d1c0_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(255,255,255,0.55),transparent_70%)]" />
          {/* Floor and skirting */}
          <div className="absolute inset-x-0 bottom-0 h-[7%] bg-[linear-gradient(180deg,#cbc7bf,#b8b4ab)]" />
          <div className="absolute inset-x-0 bottom-[7%] h-[2.2%] bg-[linear-gradient(180deg,#c4bcad,#aea697)] shadow-[0_2px_4px_rgba(0,0,0,0.12)]" />

          {/* The window */}
          <div className="absolute left-1/2 top-[var(--cy)] h-[var(--oh)] w-[var(--ow)] -translate-x-1/2 -translate-y-1/2">
            <div className="absolute inset-0 overflow-hidden bg-[#ddd6c8]">
              <Image src={photos.icuRoom.src} alt={photos.icuRoom.alt} fill sizes="(max-width: 768px) 90vw, 50vw" className="object-cover" />
              <motion.div className="absolute inset-0" style={{ opacity: glassOpacity }}>
                {/* Glass: soft reflections of the corridor lights */}
                <div className="screen-glare absolute inset-0" />
                <div className="absolute inset-0 bg-[linear-gradient(200deg,rgba(255,255,255,0.12),transparent_30%,transparent_70%,rgba(255,255,255,0.06))]" />
              </motion.div>
              {/* Depth: the opening is set back into the wall */}
              <div className="absolute inset-0 shadow-[inset_0_14px_28px_-8px_rgba(40,30,15,0.45),inset_10px_0_22px_-10px_rgba(40,30,15,0.3)]" />
              <motion.div className="absolute inset-0 bg-[#050706]" style={{ opacity: roomDim }} />
            </div>
            {/* Aluminium frame */}
            <div className="absolute -inset-[1.1svh] rounded-[2px] border-[1.1svh] border-[#c4c6c5] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.15),0_3px_14px_rgba(0,0,0,0.22)]" />
            {/* Sill */}
            <div className="absolute -bottom-[2.6svh] -left-[2svh] -right-[2svh] h-[1.6svh] rounded-[2px] bg-[linear-gradient(180deg,#ddd7ca,#bdb5a5)] shadow-[0_6px_10px_-4px_rgba(0,0,0,0.28)]" />
          </div>

          {/* Wall sign beside the window */}
          <div className="sign absolute right-[calc(50%+var(--ow)/2+3svh)] top-[calc(var(--cy)-var(--oh)/2)] hidden rounded-[3px] px-3.5 py-2.5 text-white sm:block">
            <p className="text-[12px] font-semibold tracking-[0.08em]">INTENSIVE CARE</p>
            <p className="text-[22px] font-semibold leading-tight tabular">Room 4</p>
            <p className="mt-0.5 text-[10.5px] tracking-[0.04em] text-white/60">Viewing window</p>
          </div>
          <div className="sign absolute left-1/2 top-[calc(var(--cy)-var(--oh)/2-6.5svh)] -translate-x-1/2 rounded-[3px] px-3 py-1.5 text-[11px] font-semibold tracking-[0.08em] text-white sm:hidden">
            INTENSIVE CARE · ROOM 4
          </div>

          {/* The doctor from the walk, standing at the glass and looking in (cut out of the clip) */}
          <motion.div
            className="absolute bottom-[2.5%] left-[calc(50%-var(--ow)*0.5)] aspect-[223/684] h-[60svh] origin-bottom sm:left-[calc(50%-var(--ow)*0.56)] sm:h-[min(76svh,calc(var(--oh)*1.06))]"
            style={{ opacity: glassOpacity, scale: arrive, y: arriveY }}
          >
            <div className="absolute -bottom-[0.6svh] left-[-6%] h-[2.4svh] w-[112%] rounded-[50%] bg-black/35 blur-[7px]" />
            <Image
              src={asset("/images/hospital/doctor-at-glass.png")}
              alt=""
              fill
              sizes="(max-width: 768px) 40vw, 260px"
              className="object-contain object-bottom [filter:brightness(1.04)_sepia(0.1)_saturate(0.95)_blur(0.4px)]"
            />
          </motion.div>
        </motion.div>

        {/* The live (simulated) monitor */}
        <motion.div style={{ opacity: monitorOpacity }} className="absolute inset-0 flex items-center justify-center px-3 pb-[300px] pt-[64px] sm:items-start sm:pb-0 sm:pt-[84px]">
          <motion.div style={{ scale: monitorScale }} className="w-[min(94vw,1000px,calc((100svh-330px)*1.48))] min-w-[min(94vw,340px)]">
            <div className="rounded-[20px] bg-[linear-gradient(180deg,#eeece6,#d9d6ce)] p-[1.6%] pb-[3.2%] shadow-[0_50px_90px_-40px_rgba(0,0,0,0.8)]">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-black ring-1 ring-black/40">
                <PatientMonitor />
                <div aria-hidden className="screen-glare pointer-events-none absolute inset-0" />
              </div>
              <div className="mt-[1.4%] flex items-center justify-between px-[0.6%] text-[#8b887f]">
                <span className="text-[9px] font-medium tracking-[0.14em] sm:text-[10px]">SIMULATION</span>
                <span className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-[#3ddc84]" />
                  <span className="size-3.5 rounded-full border border-[#b9b5ab] bg-[#e4e1da] shadow-inner sm:size-4" />
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <Caption opacity={capA} eyebrow="02 · ICU viewing area" title="Outside the glass.">
          Every project in this building starts with the person on the other side of a window like this one. The question is always
          whether a tool would actually help them.
        </Caption>
        <Caption opacity={capB} eyebrow="Through the window" title="The most-watched screen in a hospital.">
          A bedside monitor turns a body into a few waveforms and numbers that a nurse can read in a second. Good medical technology
          is that clear.
        </Caption>
        <Caption opacity={capC} eyebrow="Simulated · illustrative only" title="Built in code, not taken from a patient.">
          The ECG, pulse oximetry and respiration traces are generated by a small model in the browser. No real patient data is shown
          anywhere on this site.
        </Caption>
      </div>
    </section>
  );
}
