"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUp, ArrowUpRight, Stethoscope, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { answer, starters, type BotReply } from "@/content/medbot";
import { useIntroDone } from "@/components/hospital/introState";

type Message = { id: number; from: "you" | "bot"; reply: BotReply };

const EASE = [0.22, 1, 0.36, 1] as const;
const GREETING: BotReply = {
  text: "Hi, I'm MED BOT. Ask me anything about Anshuman: his UCSC research, projects, awards, experience or how to reach him.",
  suggestions: starters,
};

function Reply({ reply, onAsk }: { reply: BotReply; onAsk: (q: string) => void }) {
  return (
    <>
      <p className="whitespace-pre-line">{reply.text}</p>
      {reply.links && reply.links.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
          {reply.links.map((l) =>
            l.href.startsWith("/") ? (
              <Link key={l.href} href={l.href} className="inline-flex items-center gap-1 font-medium text-blue underline-offset-4 hover:underline">
                {l.label} <ArrowRight size={13} />
              </Link>
            ) : (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-blue underline-offset-4 hover:underline"
              >
                {l.label} <ArrowUpRight size={13} />
              </a>
            ),
          )}
        </div>
      )}
      {reply.suggestions && reply.suggestions.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {reply.suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onAsk(s)}
              className="rounded-full border border-line bg-white px-3 py-1 text-[12.5px] text-slate transition hover:border-blue hover:text-navy"
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

/**
 * MED BOT: a chat assistant about Anshuman and his work. It answers in the browser
 * from the site's own content (see src/content/medbot.ts); nothing is sent anywhere.
 */
export function MedBot() {
  const reduce = useReducedMotion() ?? false;
  const introDone = useIntroDone();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "bot", reply: GREETING }]);
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Keep the newest message in view.
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, thinking, reduce]);

  // Focus the input on open; Escape closes and returns focus to the button.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (q: string) => {
    const question = q.trim();
    if (!question || thinking) return;
    setInput("");
    setMessages((m) => [...m, { id: nextId.current++, from: "you", reply: { text: question } }]);
    setThinking(true);
    // A short pause so the reply reads as a reply, not an echo.
    window.setTimeout(
      () => {
        setMessages((m) => [...m, { id: nextId.current++, from: "bot", reply: answer(question) }]);
        setThinking(false);
      },
      reduce ? 0 : 450,
    );
  };

  // Stay out of the way while the opening film plays.
  if (!introDone) return null;

  return (
    <div className="medbot">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="MED BOT chat"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
            className="fixed inset-x-3 bottom-[84px] z-[120] flex max-h-[min(640px,calc(100svh-110px))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-line bg-shell shadow-[0_24px_60px_-12px_rgba(20,30,45,0.35)] sm:inset-x-auto sm:right-6 sm:w-[400px]"
          >
            <header className="flex items-center gap-3 bg-navy px-4 py-3 text-white">
              <span className="grid size-9 place-items-center rounded-full bg-white/12">
                <Stethoscope size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold tracking-[0.04em]">MED BOT</p>
                <p className="truncate text-[12px] text-white/65">Ask about Anshuman&apos;s research and work</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  buttonRef.current?.focus();
                }}
                aria-label="Close MED BOT"
                className="grid size-9 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <X size={18} />
              </button>
            </header>

            <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4 text-[14px] leading-relaxed">
              {messages.map((m) =>
                m.from === "you" ? (
                  <div key={m.id} className="flex justify-end">
                    <p className="max-w-[85%] rounded-2xl rounded-br-md bg-navy px-3.5 py-2 text-white">{m.reply.text}</p>
                  </div>
                ) : (
                  <div key={m.id} className="max-w-[92%] rounded-2xl rounded-bl-md border border-line bg-white px-3.5 py-2.5 text-ink">
                    <Reply reply={m.reply} onAsk={ask} />
                  </div>
                ),
              )}
              {thinking && (
                <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md border border-line bg-white px-3.5 py-3" aria-label="MED BOT is typing">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="size-1.5 rounded-full bg-muted"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="border-t border-line bg-white px-3 pb-2 pt-3"
            >
              <div className="flex items-center gap-2">
                <label htmlFor="medbot-input" className="sr-only">
                  Ask MED BOT a question
                </label>
                <input
                  id="medbot-input"
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about his projects, research…"
                  autoComplete="off"
                  maxLength={300}
                  className="min-w-0 flex-1 rounded-full border border-line bg-paper px-4 py-2.5 text-[14px] text-ink outline-none transition placeholder:text-muted focus:border-blue"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || thinking}
                  aria-label="Send"
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-navy text-white transition hover:bg-ink disabled:opacity-35"
                >
                  <ArrowUp size={18} />
                </button>
              </div>
              <p className="mt-2 px-1 text-[11px] leading-snug text-muted">
                Answers come from this site only. MED BOT does not give medical advice.
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close MED BOT" : "Open MED BOT, ask about Anshuman"}
        whileHover={reduce ? undefined : { y: -2 }}
        className="fixed bottom-5 right-4 z-[120] flex items-center gap-2 rounded-full bg-navy py-3 pl-3.5 pr-4 text-white shadow-[0_12px_30px_-8px_rgba(20,30,45,0.55)] ring-1 ring-white/10 transition hover:bg-ink sm:right-6"
      >
        {open ? <X size={18} /> : <Stethoscope size={18} />}
        <span className="text-[13.5px] font-semibold tracking-[0.06em]">MED BOT</span>
      </motion.button>
    </div>
  );
}
