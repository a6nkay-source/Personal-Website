"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { EASE } from "./ui/Reveal";

const name = ["ANSHUMAN", "KUMAR"];

export function Hero() {
  return (
    <section data-tour="hero" id="top" className="relative flex min-h-[100svh] items-center">
      <div className="mx-auto w-full max-w-6xl px-6 pb-24 pt-32 sm:px-8">
        <div className="max-w-[760px]">
          <motion.p
            className="hud mb-7 flex items-center gap-3 text-cyan"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.8 }}
          >
            <span className="pulse-soft inline-block size-1.5 rounded-full bg-teal" />
            Research institute · {site.location}
          </motion.p>

          <h1 className="font-display whitespace-nowrap text-[clamp(46px,8.2vw,112px)] font-semibold leading-[0.9] tracking-[-0.035em]">
            {name.map((word, w) => (
              <span key={word} className="block overflow-hidden pb-[0.06em]">
                {word.split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    className={`inline-block ${w === 1 ? "text-gradient" : "text-white"}`}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1.1, ease: EASE, delay: 1.1 + w * 0.18 + i * 0.035 }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-8 text-[clamp(19px,2.2vw,24px)] font-light leading-snug text-white/90"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.75 }}
          >
            Building at the intersection of
            <br />
            <span className="font-normal text-cyan">Medicine</span>
            <span className="mx-2 text-fog">×</span>
            <span className="font-normal text-white">Artificial Intelligence</span>
            <span className="mx-2 text-fog">×</span>
            <span className="font-normal text-teal">Engineering</span>
          </motion.p>

          <motion.p
            className="mt-5 max-w-[520px] text-[16.5px] leading-relaxed text-mist"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.9 }}
          >
            I am a student researcher, developer and innovator interested in using technology to solve meaningful problems in
            healthcare and science.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 2.05 }}
          >
            <a
              href="#stations"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-abyss transition hover:bg-cyan"
            >
              Explore my research
              <ArrowDown size={16} className="transition group-hover:translate-y-0.5" />
            </a>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-[15px] font-medium text-white transition hover:border-cyan/50"
            >
              View my GitHub
              <ArrowUpRight size={16} />
            </a>
            <a href="#about" className="inline-flex items-center rounded-full px-5 py-3 text-[15px] font-medium text-mist transition hover:text-white">
              About me
            </a>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#stations"
        aria-label="Scroll to begin the tour"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1 }}
      >
        <span className="hud text-[10px] text-mist">Scroll to begin the tour</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/25 pt-1.5">
          <span className="scroll-dot block size-1 rounded-full bg-cyan" />
        </span>
      </motion.a>
    </section>
  );
}
