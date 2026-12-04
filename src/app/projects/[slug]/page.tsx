import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Chip, Eyebrow, Reveal } from "@/components/ui/Reveal";
import { getProject, projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.tagline} ${p.summary}`,
    openGraph: { title: p.name, description: p.tagline, images: p.images[0] ? [{ url: p.images[0].src }] : undefined },
  };
}

function Block({ index, title, children }: { index: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-4 border-t border-line py-10 md:grid-cols-[220px_1fr] md:gap-10">
      <Eyebrow index={index}>{title}</Eyebrow>
      <div className="text-[16px] leading-relaxed text-mist">{children}</div>
    </Reveal>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const k = projects.indexOf(p);
  const next = projects[(k + 1) % projects.length];
  const [cover, ...gallery] = p.images;

  return (
    <>
      <div aria-hidden className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_-10%,#123064_0%,#071226_45%,#030814_100%)]" />
      <div aria-hidden className="grid-bg fixed inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <Nav home={false} />
      <main id="main" className="mx-auto max-w-5xl px-5 pb-24 pt-32 sm:px-8">
        <Link href={`/#${p.slug}`} className="inline-flex items-center gap-2 text-[14px] text-mist transition hover:text-white">
          <ArrowLeft size={15} /> Back to the tour
        </Link>

        <Reveal className="mt-10">
          <p className="hud text-cyan">
            Station {String(k + 1).padStart(2, "0")} · {p.category}
          </p>
          <h1 className="mt-4 font-display text-[clamp(44px,7vw,84px)] font-semibold leading-[0.95] tracking-[-0.035em]">{p.name}</h1>
          <p className="mt-5 max-w-2xl text-[clamp(18px,2vw,22px)] leading-snug text-white/85">{p.tagline}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-[14px] font-medium text-abyss transition hover:bg-cyan">
                {l.label} <ArrowUpRight size={14} />
              </a>
            ))}
            <span className="rounded-full border border-line px-4 py-2.5 text-[13.5px] text-mist">Role: {p.role}</span>
            {p.highlight && <span className="rounded-full border border-teal/30 bg-teal/10 px-4 py-2.5 text-[13.5px] text-teal">{p.highlight}</span>}
          </div>
        </Reveal>

        {cover ? (
          <Reveal delay={0.1} className="glass mt-12 overflow-hidden rounded-3xl p-2">
            <div className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: `${cover.width}/${cover.height}` }}>
              <Image src={cover.src} alt={cover.alt} fill priority sizes="(max-width: 1024px) 100vw, 1000px" className={p.slug === "parkinsons-voice-ai" ? "bg-white object-contain" : "object-cover"} />
            </div>
          </Reveal>
        ) : (
          <Reveal delay={0.1} className="glass mt-12 grid aspect-[16/7] place-items-center rounded-3xl p-8 text-center">
            <div>
              <p className="hud text-amber-200/80">Media coming soon</p>
              <p className="mt-3 max-w-md text-[15px] text-mist">Product images and a demo will be added here.</p>
            </div>
          </Reveal>
        )}

        <div className="mt-16">
          <Block index="01" title="Overview">
            <p>{p.summary}</p>
            {p.note && <p className="mt-4 rounded-xl border border-amber-200/20 bg-amber-200/[0.05] px-4 py-3 text-[14px] text-amber-100/90">{p.note}</p>}
          </Block>
          <Block index="02" title="The problem">
            <p>{p.problem}</p>
          </Block>
          <Block index="03" title="Technical approach">
            <ul className="space-y-3">
              {p.approach.map((a) => (
                <li key={a} className="flex gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-cyan" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </Block>
          {p.tech.length > 0 && (
            <Block index="04" title="Technologies">
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            </Block>
          )}
          <Block index={p.tech.length ? "05" : "04"} title="My contributions">
            <ul className="space-y-3">
              {p.contributions.map((c) => (
                <li key={c} className="flex gap-3">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-teal" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            {p.pending && (
              <p className="mt-5 text-[14px] text-fog">More details coming soon: {p.pending.join(", ").toLowerCase()}.</p>
            )}
          </Block>
        </div>

        {gallery.length > 0 && (
          <Reveal className="mt-6 grid gap-4 sm:grid-cols-2">
            {gallery.map((img) => (
              <figure key={img.src} className="glass overflow-hidden rounded-2xl p-1.5">
                <div className="relative overflow-hidden rounded-xl" style={{ aspectRatio: `${img.width}/${img.height}` }}>
                  <Image src={img.src} alt={img.alt} fill sizes="(max-width: 640px) 100vw, 480px" className="object-cover" />
                </div>
                <figcaption className="px-2 pb-1 pt-2.5 text-[12.5px] text-fog">{img.alt}</figcaption>
              </figure>
            ))}
          </Reveal>
        )}

        <Link href={`/projects/${next.slug}`} className="glass group mt-20 flex items-center justify-between rounded-3xl p-7 transition hover:border-cyan/40">
          <span>
            <span className="hud text-fog">Next station</span>
            <span className="mt-2 block font-display text-[clamp(26px,3.5vw,38px)] font-semibold tracking-tight">{next.name}</span>
            <span className="mt-1 block text-[14.5px] text-mist">{next.tagline}</span>
          </span>
          <ArrowRight className="shrink-0 text-cyan transition group-hover:translate-x-1" />
        </Link>
      </main>
    </>
  );
}
