import Image from "next/image";
import { about } from "@/content/profile";
import { site } from "@/content/site";
import { Eyebrow, Reveal } from "./ui/Reveal";

export function About() {
  return (
    <section data-tour="about" id="about" className="relative flex min-h-[120svh] items-center py-28" aria-labelledby="about-title">
      <div className="mx-auto flex w-full max-w-6xl justify-end px-4 sm:px-8">
        <div className="glass w-full max-w-[620px] rounded-3xl p-6 sm:p-9">
          <Reveal>
            <Eyebrow index="03">About</Eyebrow>
            <div className="mt-6 flex items-center gap-5">
              {/* Replace /public/images/portrait.jpg to change the portrait. */}
              <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border border-cyan/30 sm:size-28">
                <Image src="/images/portrait.jpg" alt="Portrait of Anshuman Kumar" fill sizes="112px" className="object-cover" />
                <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,transparent_50%,rgba(92,225,255,0.18))]" />
              </div>
              <div>
                <h2 id="about-title" className="font-display text-[clamp(30px,3.6vw,42px)] font-semibold leading-tight tracking-[-0.03em]">
                  {site.name}
                </h2>
                <p className="mt-1 text-[14.5px] text-mist">
                  Student researcher · {site.school}
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-[19px] leading-snug text-white/90">{about.lead}</p>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} className="mt-4 text-[15.5px] leading-relaxed text-mist">
                {p}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {about.pillars.map((p) => (
                <div key={p.title} className="bg-navy/80 p-4">
                  <dt className="text-[14px] font-medium text-white">{p.title}</dt>
                  <dd className="mt-1 text-[13.5px] leading-relaxed text-mist">{p.body}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
