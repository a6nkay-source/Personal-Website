"use client";

import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { About, Experience } from "@/components/hospital/About";
import { Contact } from "@/components/hospital/Contact";
import { DepartmentScene } from "@/components/hospital/DepartmentScene";
import { Hero } from "@/components/hospital/Hero";
import { IcuScene } from "@/components/hospital/IcuScene";
import { useIntroDone } from "@/components/hospital/introState";
import { PageContext } from "@/components/hospital/PhotoLayer";
import { WalkScene } from "@/components/hospital/WalkScene";
import { Workstation } from "@/components/hospital/Workstation";
import { departments } from "@/content/departments";
import { projects } from "@/content/projects";
import { setBookPage } from "./bookStore";

type Page = {
  /** Hash for the page; `aliases` also open it (a project's slug, a sub-section). */
  id: string;
  aliases?: string[];
  /** Chapter line shown in the page counter and announced to screen readers. */
  chapter: string;
  /** Seconds autoplay stays on the page (on top of the time it takes to scroll it). */
  dwell: number;
  content: ReactNode;
};

const FLIP_SECONDS = 1.05;
const FLIP_EASE = [0.6, 0.02, 0.28, 1] as const;
/** Autoplay: wait this long before scrolling a tall page, then scroll at this speed. */
const SCROLL_AFTER = 2.5;
const SCROLL_SPEED = 55; // px per second
const AUTOPLAY_KEY = "bookAutoplay";

/** One project on its own page, under its department's running head. */
function ProjectPage({ dept, slug, k, n }: { dept: (typeof departments)[number]; slug: string; k: number; n: number }) {
  const project = projects.find((p) => p.slug === slug)!;
  return (
    <div className="flex min-h-full flex-col justify-center bg-paper px-5 pb-24 pt-24 sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-7xl">
        <p className="label mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
          <span className="text-blue">
            {dept.number} · {dept.title}
          </span>
          <span aria-hidden className="h-3 w-px bg-line" />
          <span>
            Project {k + 1} of {n}
          </span>
        </p>
        <Workstation project={project} />
      </div>
    </div>
  );
}

function buildPages(): Page[] {
  const pages: Page[] = [
    { id: "top", chapter: "Cover", dwell: 8, content: <Hero /> },
    { id: "walk", chapter: "01 · The corridor", dwell: 12, content: <WalkScene /> },
    { id: "icu", chapter: "02 · ICU viewing area", dwell: 22, content: <IcuScene /> },
  ];
  for (const d of departments) {
    pages.push({ id: d.id, chapter: `${d.number} · ${d.title}`, dwell: 7 + 3 * d.photos.length, content: <DepartmentScene dept={d} /> });
    d.projects.forEach((slug, k) => {
      const name = projects.find((p) => p.slug === slug)?.name ?? slug;
      pages.push({
        id: slug,
        chapter: `${d.number} · ${name}`,
        dwell: 10,
        content: <ProjectPage dept={d} slug={slug} k={k} n={d.projects.length} />,
      });
    });
  }
  pages.push(
    {
      id: "about",
      chapter: "About me",
      dwell: 10,
      content: (
        <div className="min-h-full bg-shell">
          <About />
        </div>
      ),
    },
    {
      id: "experience",
      aliases: ["recognition"],
      chapter: "Experience",
      dwell: 8,
      content: (
        <div className="min-h-full bg-paper">
          <Experience />
        </div>
      ),
    },
    {
      id: "contact",
      chapter: "Contact",
      dwell: 10,
      content: (
        <div className="flex min-h-full flex-col justify-center bg-navy pb-16">
          <Contact />
        </div>
      ),
    },
  );
  return pages;
}

/** Autoplay on or off, remembered for the tab. `null` means the visitor hasn't chosen. */
const autoplayStore = {
  get: (): string | null => {
    try {
      return sessionStorage.getItem(AUTOPLAY_KEY);
    } catch {
      return null;
    }
  },
  set: (on: boolean) => {
    try {
      sessionStorage.setItem(AUTOPLAY_KEY, on ? "on" : "off");
    } catch {}
    window.dispatchEvent(new Event("book-autoplay"));
  },
  subscribe: (l: () => void) => {
    window.addEventListener("book-autoplay", l);
    return () => window.removeEventListener("book-autoplay", l);
  },
};

type Role = "open" | "turning" | "under";

/**
 * One sheet of the book. A turning sheet swings on its left edge like a page on a
 * spine: its front is the page itself, its back is plain paper. The sheet underneath
 * sits in the turning page's shadow until it lands.
 */
function Sheet({
  role,
  angle,
  active,
  scrollerRef,
  label,
  children,
}: {
  role: Role;
  angle: MotionValue<number>;
  active: boolean;
  scrollerRef: (el: HTMLDivElement | null) => void;
  label: string;
  children: ReactNode;
}) {
  const turning = role === "turning";
  const tilt = useTransform(angle, (a) => Math.abs(a));
  // Light falls off as the page lifts; the page underneath comes out of its shadow.
  const frontShade = useTransform(tilt, [0, 90], [0, 0.45]);
  const backShade = useTransform(tilt, [90, 180], [0.35, 0]);
  const underShade = useTransform(tilt, [0, 180], [0.55, 0]);
  const lift = useTransform(tilt, [0, 90, 180], [0, 1, 0]);

  return (
    <motion.div
      className="absolute inset-0"
      style={{
        rotateY: turning ? angle : 0,
        transformOrigin: "0% 50%",
        transformStyle: turning ? "preserve-3d" : undefined,
        zIndex: turning ? 2 : 1,
      }}
    >
      <div className="absolute inset-0 overflow-hidden bg-paper [backface-visibility:hidden]">
        <div
          ref={scrollerRef}
          tabIndex={-1}
          role="region"
          aria-roledescription="page"
          aria-label={label}
          aria-hidden={!active || undefined}
          inert={!active}
          className="h-full overflow-y-auto overflow-x-hidden overscroll-contain outline-none [scrollbar-width:thin]"
        >
          <PageContext.Provider value={{ active }}>{children}</PageContext.Provider>
        </div>
        {turning && (
          <>
            {/* The lifted page catches less light toward its free edge */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.05),rgba(0,0,0,0.6))]"
              style={{ opacity: frontShade }}
            />
            <motion.div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.35))]" style={{ opacity: lift }} />
          </>
        )}
        {role === "under" && (
          <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(10,14,20,0.7),rgba(10,14,20,0.25))]" style={{ opacity: underShade }} />
        )}
      </div>
      {turning && (
        // The back of the page: paper, with the gutter shadow along the spine side
        <div aria-hidden className="absolute inset-0 bg-[#f3efe6] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="absolute inset-0 bg-[repeating-linear-gradient(180deg,transparent_0_31px,rgba(90,125,158,0.07)_31px_32px)]" />
          <div className="absolute inset-y-0 right-0 w-40 bg-[linear-gradient(270deg,rgba(60,48,30,0.22),transparent)]" />
          <motion.div className="absolute inset-0 bg-black" style={{ opacity: backShade }} />
        </div>
      )}
    </motion.div>
  );
}

/** Stop / Play for autoplay, with a thin line showing time left on the page. */
function AutoplayButton({ playing, onToggle, progress }: { playing: boolean; onToggle: () => void; progress: MotionValue<number> }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? "Stop turning pages automatically" : "Turn pages automatically"}
      className="relative flex h-9 items-center gap-1.5 overflow-hidden rounded-full px-3.5 text-[13px] font-medium transition hover:bg-white/15"
    >
      {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
      {playing ? "Stop" : "Play"}
      {playing && <motion.span aria-hidden className="absolute inset-x-3 bottom-1 h-[2px] origin-left rounded-full bg-white/70" style={{ scaleX: progress }} />}
    </button>
  );
}

const editable = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));

/**
 * The home page as a book. One page is open at a time and the next one is reached
 * with a page turn, not by scrolling on. A page taller than the screen scrolls inside
 * itself; the wheel or a swipe past its end turns to the next page.
 */
export function Book() {
  const pages = useMemo(() => buildPages(), []);
  const reduce = useReducedMotion() ?? false;
  const introDone = useIntroDone();
  const [view, setView] = useState<{ index: number; from: number | null; dir: 1 | -1 }>({ index: 0, from: null, dir: 1 });
  const angle = useMotionValue(0);
  const scrollers = useRef(new Map<number, HTMLDivElement>());
  const book = useRef<HTMLDivElement>(null);
  const arrived = useRef(false);
  const pending = useRef<number | null>(null);
  // The view as of the latest change, for event handlers (updated with every change).
  const viewRef = useRef(view);
  const commit = useCallback((next: typeof view) => {
    viewRef.current = next;
    setView(next);
  }, []);

  const find = useCallback(
    (hash: string) => pages.findIndex((p) => p.id === hash || p.aliases?.includes(hash)),
    [pages],
  );

  /** Open page `to`, with a page turn unless `instant`. */
  const go = useCallback(
    (to: number, instant = false) => {
      const { index, from } = viewRef.current;
      if (from !== null) {
        pending.current = to; // turning already: go there once this page lands
        return;
      }
      if (to < 0 || to >= pages.length || to === index) return;
      const dir = to > index ? 1 : -1;
      if (instant || reduce) {
        commit({ index: to, from: null, dir });
        return;
      }
      angle.set(dir === 1 ? 0 : -180);
      commit({ index: to, from: index, dir });
    },
    [pages.length, reduce, angle, commit],
  );
  const step = useCallback((d: 1 | -1) => go(viewRef.current.index + d), [go]);

  // Autoplay: the book reads itself, page after page, until the visitor presses Stop.
  // It is on unless they stopped it (or prefer reduced motion and haven't started it).
  const choice = useSyncExternalStore(autoplayStore.subscribe, autoplayStore.get, () => null);
  const playing = choice === "on" || (choice === null && !reduce);
  const autoProgress = useMotionValue(0);

  useEffect(() => {
    autoProgress.set(0);
    if (!playing || !introDone || view.from !== null) return;
    const page = pages[view.index];
    const last = view.index === pages.length - 1;
    let raf = 0;
    let prev = performance.now();
    let elapsed = 0;
    let scrolled = 0; // seconds spent scrolling, added to the page's time
    const tick = (now: number) => {
      const dt = Math.min(0.5, (now - prev) / 1000); // a background tab pauses frames, so cap the catch-up
      prev = now;
      elapsed += dt;
      const el = scrollers.current.get(view.index);
      const room = el ? el.scrollHeight - el.clientHeight - el.scrollTop : 0;
      if (el && elapsed > SCROLL_AFTER && room > 1) {
        el.scrollTop += SCROLL_SPEED * dt;
        scrolled += dt;
      }
      const total = page.dwell + scrolled + (room > 1 ? room / SCROLL_SPEED : 0);
      autoProgress.set(Math.min(1, elapsed / total));
      if (elapsed >= total && room <= 1) {
        // Round again from the cover after the last page, until the visitor stops it.
        if (last) go(0);
        else step(1);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, introDone, view.index, view.from, pages, step, go, autoProgress]);

  const toggleAutoplay = () => autoplayStore.set(!playing);

  // Run the page turn.
  useEffect(() => {
    if (view.from === null) return;
    const run = animate(angle, view.dir === 1 ? -180 : 0, { duration: FLIP_SECONDS, ease: FLIP_EASE });
    run.then(() => {
      commit({ ...viewRef.current, from: null });
      const next = pending.current;
      pending.current = null;
      if (next !== null) window.setTimeout(() => go(next), 0);
    });
    return () => run.stop();
  }, [view.from, view.dir, angle, commit, go]);

  // Share the open page, keep the address in step, and start each page at its top.
  useEffect(() => {
    setBookPage(view.index);
    if (!arrived.current) return; // leave the address alone until it has been read
    const id = pages[view.index].id;
    const url = view.index === 0 ? window.location.pathname : `#${id}`;
    if ((view.index === 0 ? "" : `#${id}`) !== window.location.hash) window.history.replaceState(window.history.state, "", url);
    const el = scrollers.current.get(view.index);
    if (el && view.from !== null) el.scrollTop = 0;
  }, [view.index, view.from, pages]);

  // Once a turn lands, give keyboard focus to the new page if it was on the old one.
  useEffect(() => {
    if (view.from !== null) return;
    const a = document.activeElement;
    if (!a || a === document.body || !a.isConnected) scrollers.current.get(view.index)?.focus({ preventScroll: true });
  }, [view.from, view.index]);

  // Open the page named in the address on arrival, and follow links to pages.
  useEffect(() => {
    const fromHash = () => {
      const i = find(decodeURIComponent(window.location.hash.slice(1)));
      if (i >= 0) go(i, true);
    };
    fromHash();
    arrived.current = true;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, window.location.href);
      const trim = (p: string) => p.replace(/\/+$/, "");
      if (url.origin !== window.location.origin || trim(url.pathname) !== trim(window.location.pathname)) return;
      const i = url.hash ? find(decodeURIComponent(url.hash.slice(1))) : 0;
      if (i < 0) return;
      e.preventDefault();
      e.stopPropagation();
      go(i);
    };
    window.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", fromHash);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", fromHash);
    };
  }, [find, go]);

  // Wheel, swipe and keys. A page that scrolls is read to its end before the turn.
  useEffect(() => {
    const el = book.current;
    if (!el || !introDone) return;
    const edges = () => {
      const s = scrollers.current.get(viewRef.current.index);
      if (!s) return { top: true, bottom: true };
      return { top: s.scrollTop <= 1, bottom: s.scrollTop + s.clientHeight >= s.scrollHeight - 2 };
    };

    let pull = 0;
    let lastWheel = 0;
    let settling = false; // after a turn, wait for the trackpad's momentum to die down
    const onWheel = (e: WheelEvent) => {
      const now = performance.now();
      const gap = now - lastWheel;
      lastWheel = now;
      if (viewRef.current.from !== null) {
        settling = true;
        e.preventDefault();
        return;
      }
      if (settling) {
        if (gap < 180) {
          e.preventDefault();
          return;
        }
        settling = false;
      }
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const { top, bottom } = edges();
      if ((d > 0 && bottom) || (d < 0 && top)) {
        e.preventDefault();
        pull = Math.sign(d) === Math.sign(pull) ? pull + d : d;
        if (Math.abs(pull) > 50) {
          pull = 0;
          settling = true;
          step(d > 0 ? 1 : -1);
        }
      } else pull = 0;
    };

    let start: { x: number; y: number; top: boolean; bottom: boolean } | null = null;
    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      start = e.touches.length === 1 ? { x: t.clientX, y: t.clientY, ...edges() } : null;
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!start) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      const { top, bottom } = edges();
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
      else if (dy < -80 && Math.abs(dy) > Math.abs(dx) * 1.4 && start.bottom && bottom) step(1);
      else if (dy > 80 && Math.abs(dy) > Math.abs(dx) * 1.4 && start.top && top) step(-1);
      start = null;
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || editable(e.target)) return;
      if (e.target instanceof Element && e.target.closest("[role=dialog]")) return;
      const { top, bottom } = edges();
      const onControl = e.target instanceof Element && e.target.closest("button, a, summary");
      let d: 0 | 1 | -1 = 0;
      if (e.key === "ArrowRight") d = 1;
      else if (e.key === "ArrowLeft") d = -1;
      else if ((e.key === "PageDown" || e.key === "ArrowDown" || (e.key === " " && !e.shiftKey && !onControl)) && bottom) d = 1;
      else if ((e.key === "PageUp" || e.key === "ArrowUp" || (e.key === " " && e.shiftKey && !onControl)) && top) d = -1;
      else if (e.key === "Home" && !onControl) d = -1;
      if (!d) return;
      e.preventDefault();
      if (e.key === "Home") go(0);
      else step(d);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
    };
  }, [introDone, step, go]);

  const { index, from, dir } = view;
  const shown: { i: number; role: Role }[] =
    from === null
      ? [{ i: index, role: "open" }]
      : dir === 1
        ? [
            { i: index, role: "under" },
            { i: from, role: "turning" },
          ]
        : [
            { i: from, role: "under" },
            { i: index, role: "turning" },
          ];
  // Keep sheets in a stable order so a page stays mounted as it changes role.
  shown.sort((a, b) => a.i - b.i);

  const page = pages[index];
  const atFirst = index === 0;
  const atLast = index === pages.length - 1;

  return (
    <>
      <div ref={book} className="fixed inset-0 overflow-hidden bg-[#2a2620] [perspective:2200px] max-sm:[perspective:1300px]">
        {shown.map(({ i, role }) => (
          <Sheet
            key={pages[i].id}
            role={role}
            angle={angle}
            active={i === index}
            label={`Page ${i + 1} of ${pages.length}: ${pages[i].chapter}`}
            scrollerRef={(node) => {
              if (node) scrollers.current.set(i, node);
              else scrollers.current.delete(i);
            }}
          >
            {pages[i].content}
          </Sheet>
        ))}
      </div>

      {introDone && (
        <>
          {/* Page corners: turn back and forward */}
          {[-1, 1].map((d) => {
            const off = d === -1 ? atFirst : atLast;
            return (
              <button
                key={d}
                type="button"
                onClick={() => step(d as 1 | -1)}
                disabled={off}
                aria-label={d === 1 ? `Next page: ${pages[index + 1]?.chapter ?? ""}` : `Previous page: ${pages[index - 1]?.chapter ?? ""}`}
                className={`group fixed top-1/2 z-40 hidden -translate-y-1/2 place-items-center rounded-full bg-ink/45 text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/15 backdrop-blur-md transition hover:bg-ink/75 disabled:pointer-events-none disabled:opacity-0 md:grid md:size-12 ${
                  d === -1 ? "left-4 lg:left-6" : "right-4 lg:right-6"
                }`}
              >
                {d === -1 ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
              </button>
            );
          })}

          {/* Running page counter: bottom centre on wide screens, in the top bar on phones */}
          <div className="fixed right-[58px] top-3.5 z-[60] flex items-center rounded-full bg-ink/55 text-white ring-1 ring-white/10 backdrop-blur-md md:hidden">
            <button type="button" onClick={() => step(-1)} disabled={atFirst} aria-label="Previous page" className="grid size-9 place-items-center rounded-full disabled:opacity-30">
              <ChevronLeft size={16} />
            </button>
            <span className="min-w-[2.6rem] text-center text-[11.5px] tabular">
              {index + 1} / {pages.length}
            </span>
            <button type="button" onClick={() => step(1)} disabled={atLast} aria-label="Next page" className="grid size-9 place-items-center rounded-full disabled:opacity-30">
              <ChevronRight size={16} />
            </button>
          </div>
          <div className="fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 rounded-full bg-ink/55 p-1 text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/10 backdrop-blur-md md:flex">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={atFirst}
              aria-label="Previous page"
              className="grid size-9 place-items-center rounded-full transition hover:bg-white/15 disabled:opacity-30"
            >
              <ChevronLeft size={18} />
            </button>
            <p className="min-w-0 px-1.5 text-center leading-tight">
              <span className="block max-w-[260px] truncate text-[12px] font-medium">{page.chapter}</span>
              <span className="block text-[10.5px] tabular text-white/60">
                Page {index + 1} of {pages.length}
              </span>
            </p>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={atLast}
              aria-label="Next page"
              className="grid size-9 place-items-center rounded-full transition hover:bg-white/15 disabled:opacity-30"
            >
              <ChevronRight size={18} />
            </button>
            <span aria-hidden className="mx-0.5 h-6 w-px bg-white/20" />
            <AutoplayButton playing={playing} onToggle={toggleAutoplay} progress={autoProgress} />
          </div>

          {/* On phones the Stop button sits bottom left, clear of MED BOT */}
          <div className="fixed bottom-5 left-4 z-40 rounded-full bg-ink/55 p-1 text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] ring-1 ring-white/10 backdrop-blur-md md:hidden">
            <AutoplayButton playing={playing} onToggle={toggleAutoplay} progress={autoProgress} />
          </div>
        </>
      )}

      <p aria-live="polite" className="sr-only">
        {from === null ? `Page ${index + 1} of ${pages.length}: ${page.chapter}` : ""}
      </p>
    </>
  );
}
