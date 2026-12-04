"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useBookPage } from "@/components/book/bookStore";

import { BASE } from "@/lib/base";
const links = [
  { id: "icu", label: "ICU" },
  { id: "imaging", label: "Imaging" },
  { id: "surgical", label: "Surgical" },
  { id: "engineering", label: "Engineering" },
  { id: "research", label: "Research" },
  { id: "innovation", label: "Innovation" },
  { id: "games", label: "Games" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
].map((l) => ({ ...l, href: `${BASE}/#${l.id}` }));

export function Nav({ home = true }: { home?: boolean }) {
  const page = useBookPage();
  // The menu belongs to the page it was opened on, so a page turn closes it.
  const [openOn, setOpenOn] = useState<number | null>(null);
  const open = openOn === page;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) => setOpenOn((typeof next === "function" ? next(open) : next) ? page : null);

  const solid = !home || page > 0 || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow,color] duration-500 ${
        solid ? "bg-shell/85 text-ink shadow-[0_1px_0_rgba(27,35,48,0.08)] backdrop-blur-md" : "text-white"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-10">
        <Link href="/" className="flex items-baseline gap-3" aria-label="Anshuman Kumar, home">
          <span className="whitespace-nowrap text-[15px] font-semibold tracking-[0.06em]">ANSHUMAN KUMAR</span>
          <span className={`hidden whitespace-nowrap text-[12.5px] xl:inline ${solid ? "text-muted" : "text-white/65"}`}>Medicine · Engineering · Research</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`rounded-full px-3 py-1.5 text-[13.5px] transition ${solid ? "text-slate hover:bg-ink/5 hover:text-ink" : "text-white/80 hover:text-white"}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-line px-5 md:hidden"
          >
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 text-[16px] text-ink last:border-0">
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
