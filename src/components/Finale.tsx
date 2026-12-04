"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { site } from "@/content/site";
import { EASE } from "./ui/Reveal";

const isDev = process.env.NODE_ENV === "development";

const words = "The future of medicine will be built at the intersection of science, engineering, and imagination.".split(" ");

function GithubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export function Finale() {
  const links = [
    { href: site.links.github, label: "GitHub", sub: "a6nkay-source", icon: <GithubIcon /> },
    { href: site.links.linkedin, label: "LinkedIn", sub: "Anshuman Kumar", icon: <LinkedinIcon /> },
  ];

  return (
    <section data-tour="finale" id="contact" className="relative flex min-h-[110svh] flex-col justify-between pb-10 pt-28" aria-labelledby="finale-title">
      <div className="mx-auto w-full max-w-4xl px-6 text-center">
        <p className="hud text-cyan">Final station</p>
        <blockquote className="mt-6 font-display text-[clamp(26px,3.6vw,44px)] font-medium leading-[1.18] tracking-[-0.02em] text-white">
          {words.map((w, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-20% 0px" }}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.05 }}
            >
              {w}&nbsp;
            </motion.span>
          ))}
        </blockquote>
      </div>

      <div className="mx-auto mt-[38vh] w-full max-w-4xl px-4 sm:mt-[44vh]">
        <motion.div
          className="glass rounded-3xl p-6 sm:p-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="finale-title" className="font-display text-[clamp(30px,4vw,44px)] font-semibold tracking-[-0.03em]">
                ANSHUMAN KUMAR
              </h2>
              <p className="mt-1 text-[15px] text-mist">Open to research collaborations, mentorship and conversations about medical AI.</p>
            </div>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-line bg-white/[0.03] p-4 transition hover:border-cyan/40 hover:bg-cyan/[0.06]"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-white/[0.06] text-white">{l.icon}</span>
                <span className="flex-1">
                  <span className="block text-[15px] text-white">{l.label}</span>
                  <span className="block text-[12.5px] text-fog">{l.sub}</span>
                </span>
                <ArrowUpRight size={16} className="text-fog transition group-hover:text-cyan" />
              </a>
            ))}
            {site.email ? (
              <a href={`mailto:${site.email}`} className="group flex items-center gap-3 rounded-2xl border border-line bg-white/[0.03] p-4 transition hover:border-cyan/40 hover:bg-cyan/[0.06]">
                <span className="grid size-10 place-items-center rounded-xl bg-white/[0.06] text-white">
                  <Mail size={17} />
                </span>
                <span className="flex-1">
                  <span className="block text-[15px] text-white">Email</span>
                  <span className="block text-[12.5px] text-fog">{site.email}</span>
                </span>
              </a>
            ) : (
              <div className={`flex items-center gap-3 rounded-2xl border p-4 ${isDev ? "border-dashed border-amber-200/30" : "border-line bg-white/[0.02]"}`}>
                <span className="grid size-10 place-items-center rounded-xl bg-white/[0.04] text-fog">
                  <Mail size={17} />
                </span>
                <span>
                  <span className="block text-[15px] text-mist">Email</span>
                  <span className="block text-[12.5px] text-fog">{isDev ? "Placeholder: set email in src/content/site.ts" : "Available on request via LinkedIn"}</span>
                </span>
              </div>
            )}
          </div>
        </motion.div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-[13px] text-fog sm:flex-row">
          <span>© 2026 Anshuman Kumar</span>
          <span className="hud text-[10px]">Medicine × AI × Engineering</span>
          <span className="flex gap-4">
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              LinkedIn
            </a>
            <a href="#top" className="hover:text-white">
              Back to entrance ↑
            </a>
          </span>
        </footer>
      </div>
    </section>
  );
}
