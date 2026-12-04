"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { about, experience, interests, recognition } from "@/content/profile";

import { asset } from "@/lib/base";
const EASE = [0.22, 1, 0.36, 1] as const;

function Rise({
  children,
  className = "",
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
}) {
  const M = as === "li" ? motion.li : motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </M>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 border-t border-line bg-shell">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-28 sm:px-10 lg:grid-cols-[320px_1fr] lg:gap-20 lg:py-36">
        <Rise>
          <div className="relative aspect-square w-48 overflow-hidden rounded-[6px] bg-beige shadow-[0_24px_50px_-30px_rgba(0,0,0,0.45)] sm:w-60 lg:w-full">
            <Image src={asset("/images/portrait.jpg")} alt="Anshuman Kumar" fill sizes="(max-width: 1024px) 240px, 320px" className="object-cover" />
          </div>
          {/* Staff-style ID card details */}
          <div className="mt-5 border-l-2 border-blue pl-4 text-[13.5px] leading-relaxed">
            <p className="font-semibold text-ink">Anshuman Kumar</p>
            <p className="text-slate">Student researcher &amp; engineer</p>
            <p className="text-muted">Bellarmine College Preparatory · San Jose, CA</p>
          </div>
        </Rise>

        <div>
          <Rise>
            <p className="label text-blue">About me</p>
            <h2 id="about-title" className="mt-4 max-w-3xl text-[clamp(28px,3.4vw,44px)] font-semibold leading-[1.1] tracking-[-0.025em] text-ink">
              {about.lead}
            </h2>
          </Rise>
          <Rise delay={0.05} className="mt-8 max-w-2xl space-y-5 text-[17px] leading-relaxed text-slate">
            {about.paragraphs.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </Rise>

          <Rise delay={0.1} className="mt-14 grid gap-px overflow-hidden rounded-[6px] border border-line bg-line sm:grid-cols-2">
            {about.pillars.map((p) => (
              <div key={p.title} className="bg-shell p-6">
                <p className="text-[15.5px] font-semibold text-ink">{p.title}</p>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate">{p.body}</p>
              </div>
            ))}
          </Rise>

          <Rise delay={0.1} className="mt-14">
            <p className="label text-muted">Research interests</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {interests.map((i) => (
                <li key={i.id} className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-[13.5px] text-slate" title={i.short}>
                  {i.title}
                </li>
              ))}
            </ul>
          </Rise>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const verified = recognition.filter((r) => r.verified);
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-16 border-t border-line bg-paper">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-28 sm:px-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20 lg:py-32">
        <div>
          <Rise>
            <p className="label text-blue">Experience</p>
            <h2 id="experience-title" className="mt-4 text-[clamp(28px,3.2vw,40px)] font-semibold tracking-[-0.025em] text-ink">
              Where the work happens
            </h2>
          </Rise>
          <ol className="mt-10 border-t border-line">
            {experience.map((e, k) => (
              <Rise as="li" key={e.org} delay={Math.min(k * 0.04, 0.2)} className="grid gap-1 border-b border-line py-6 sm:grid-cols-[150px_1fr] sm:gap-8">
                  <p className="text-[13px] text-muted">
                    {e.kind}
                    <span className="block">{e.when}</span>
                  </p>
                  <div>
                    <p className="text-[17px] font-semibold text-ink">{e.org}</p>
                    <p className="text-[14.5px] text-blue">{e.role}</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate">{e.body}</p>
                    {e.points && <p className="mt-2 text-[13.5px] text-muted">{e.points.join(" · ")}</p>}
                  </div>
              </Rise>
            ))}
          </ol>
        </div>

        <div id="recognition" className="scroll-mt-24">
          <Rise>
            <p className="label text-blue">Recognition</p>
            <h2 className="mt-4 text-[clamp(28px,3.2vw,40px)] font-semibold tracking-[-0.025em] text-ink">Selected recognition</h2>
          </Rise>
          <ul className="mt-10 space-y-4">
            {verified.map((r) => (
              <Rise as="li" key={r.title + r.org} className="rounded-[6px] border border-line bg-shell p-5">
                  <p className="text-[13px] text-muted">
                    {r.org}
                    {r.year ? ` · ${r.year}` : ""}
                  </p>
                  <p className="mt-1 text-[17px] font-semibold text-ink">
                    {r.href ? (
                      <a href={r.href} className="underline-offset-4 hover:underline" {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {r.title}
                      </a>
                    ) : (
                      r.title
                    )}
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate">{r.detail}</p>
              </Rise>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
