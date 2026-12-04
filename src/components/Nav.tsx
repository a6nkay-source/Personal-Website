"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { stops } from "./lab/tour";
import { projects } from "@/content/projects";

const links = [
  { href: "/#stations", label: "Research" },
  { href: "/#lab", label: "Lab" },
  { href: "/#about", label: "About" },
  { href: "/#interests", label: "Interests" },
  { href: "/#timeline", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

const stopLabel = (t: number) => {
  const s = stops[Math.round(t)];
  if (!s) return "";
  if (s.kind === "station") {
    const k = projects.findIndex((p) => p.slug === s.id);
    return `Station ${String(k + 1).padStart(2, "0")} · ${projects[k].name}`;
  }
  return { hero: "Entrance", lab: "Research workstations", about: "About", interests: "Research interests", timeline: "Experience", finale: "Final station" }[s.kind] ?? "";
};

export function Nav({ home = true }: { home?: boolean }) {
  const [t, setT] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = (e: Event) => setT((e as CustomEvent<number>).detail);
    window.addEventListener("tour", on);
    return () => window.removeEventListener("tour", on);
  }, []);

  const scrolled = !home || t > 0.15;
  const progress = t / (stops.length - 1);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <motion.nav
        aria-label="Main"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3 transition-[background,border-color,box-shadow] duration-500 sm:px-5 ${
          scrolled ? "glass" : "border border-transparent"
        }`}
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link href="/" className="flex items-center gap-3" aria-label="Anshuman Kumar, home">
          <span className="grid size-9 place-items-center rounded-xl border border-cyan/30 bg-cyan/10 font-display text-[13px] font-semibold tracking-wider text-white">
            AK
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-[14px] font-medium text-white">Anshuman Kumar</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={home ? stopLabel(t) : "project"}
                className="hud text-[9.5px] text-cyan/80"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25 }}
              >
                {home ? stopLabel(t) : "Project file"}
              </motion.span>
            </AnimatePresence>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-lg px-3 py-2 text-[14px] text-mist transition-colors hover:bg-white/5 hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-xl text-mist hover:bg-white/5 hover:text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>

        {home && (
          <span aria-hidden className="absolute inset-x-5 bottom-0 h-px overflow-hidden rounded-full">
            <span className="block h-full origin-left bg-gradient-to-r from-cyan to-teal transition-transform duration-300" style={{ transform: `scaleX(${progress})` }} />
          </span>
        )}
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            className="glass mx-auto mt-2 max-w-6xl rounded-2xl p-2 lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-[15px] text-mist hover:bg-white/5 hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
