import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/hospital/Nav";
import { departments } from "@/content/departments";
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

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-10 md:grid-cols-[200px_1fr] md:gap-10">
      <h2 className="label pt-1 text-blue">{title}</h2>
      <div className="text-[16.5px] leading-relaxed text-slate">{children}</div>
    </section>
  );
}

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((a) => (
      <li key={a} className="flex gap-3">
        <span className="mt-[11px] h-px w-3 shrink-0 bg-blue" />
        <span>{a}</span>
      </li>
    ))}
  </ul>
);

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  // Walk the building in order: department by department
  const order = departments.flatMap((d) => d.projects);
  const k = order.indexOf(p.slug);
  const next = getProject(order[(k + 1) % order.length])!;
  const dept = departments.find((d) => d.projects.includes(p.slug));
  const [cover, ...gallery] = p.images;
  const contain = p.slug === "parkinsons-voice-ai";

  return (
    <div className="min-h-svh bg-paper">
      <Nav home={false} />
      <main id="main" className="mx-auto max-w-5xl px-5 pb-24 pt-28 sm:px-8">
        <Link href={`/#${p.slug}`} className="inline-flex items-center gap-2 text-[14px] text-slate transition hover:text-ink">
          <ArrowLeft size={15} /> Back to {dept ? dept.title : "the building"}
        </Link>

        <header className="mt-10">
          <p className="label text-blue">
            {[dept ? `${dept.number} · ${dept.title}` : "Project", dept?.title.toLowerCase() === p.category.toLowerCase() ? null : p.category]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <h1 className="mt-4 text-[clamp(42px,6.4vw,76px)] font-semibold leading-[0.98] tracking-[-0.035em] text-ink">{p.name}</h1>
          <p className="mt-5 max-w-2xl text-[clamp(18px,2vw,22px)] leading-snug text-ink/80">{p.tagline}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {p.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-navy px-5 py-2.5 text-[14px] font-medium text-white transition hover:bg-ink"
              >
                {l.label} <ArrowUpRight size={14} />
              </a>
            ))}
            <span className="rounded-full border border-line px-4 py-2.5 text-[13.5px] text-slate">Role: {p.role}</span>
            {p.highlight && <span className="rounded-full bg-blue-soft px-4 py-2.5 text-[13.5px] text-navy">{p.highlight}</span>}
          </div>
        </header>

        {p.video ? (
          <figure className="bezel mt-12 rounded-[14px] p-[1.2%]">
            <video
              src={p.video.src}
              poster={p.video.poster}
              controls
              muted
              playsInline
              preload="metadata"
              aria-label={cover?.alt ?? p.name}
              className="block aspect-video w-full rounded-[4px] bg-black"
            />
            <figcaption className="px-1 pt-2 text-[12.5px] text-muted">{p.video.label}</figcaption>
          </figure>
        ) : cover ? (
          <figure className="bezel mt-12 rounded-[14px] p-[1.2%]">
            <div className="relative overflow-hidden rounded-[4px] bg-black" style={{ aspectRatio: `${cover.width}/${cover.height}` }}>
              <Image src={cover.src} alt={cover.alt} fill priority sizes="(max-width: 1024px) 100vw, 1000px" className={contain ? "bg-white object-contain" : "object-cover"} />
            </div>
          </figure>
        ) : (
          <div className="mt-12 grid aspect-[16/7] place-items-center rounded-[8px] border border-dashed border-stone bg-shell p-8 text-center">
            <div>
              <p className="label text-muted">Media coming soon</p>
              <p className="mt-3 max-w-md text-[15px] text-slate">Product images and a demo will be added here.</p>
            </div>
          </div>
        )}

        <div className="mt-16">
          <Block title="Overview">
            <p>{p.summary}</p>
            {p.note && <p className="mt-4 rounded-[6px] border border-[#e3d3b0] bg-[#f6efe0] px-4 py-3 text-[14.5px] text-[#6b5730]">{p.note}</p>}
          </Block>
          <Block title="The problem">
            <p>{p.problem}</p>
          </Block>
          <Block title="Technical approach">
            <Bullets items={p.approach} />
          </Block>
          {p.tech.length > 0 && (
            <Block title="Technologies">
              <ul className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <li key={t} className="rounded-full border border-line bg-shell px-3 py-1 text-[13.5px] text-ink">
                    {t}
                  </li>
                ))}
              </ul>
            </Block>
          )}
          <Block title="My contributions">
            <Bullets items={p.contributions} />
            {p.pending && <p className="mt-5 text-[14px] text-muted">More details coming soon: {p.pending.join(", ").toLowerCase()}.</p>}
          </Block>
        </div>

        {gallery.length > 0 && (
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {gallery.map((img) => (
              <figure key={img.src}>
                <div className="bezel rounded-[10px] p-[2%]">
                  <div className="relative overflow-hidden rounded-[3px] bg-black" style={{ aspectRatio: `${img.width}/${img.height}` }}>
                    <Image src={img.src} alt={img.alt} fill sizes="(max-width: 640px) 100vw, 480px" className="object-cover" />
                  </div>
                </div>
                <figcaption className="mt-2.5 text-[13px] text-muted">{img.alt}</figcaption>
              </figure>
            ))}
          </div>
        )}

        <Link
          href={`/projects/${next.slug}`}
          className="group mt-20 flex items-center justify-between rounded-[8px] border border-line bg-shell p-7 transition hover:border-blue/40"
        >
          <span>
            <span className="label text-muted">Next room</span>
            <span className="mt-2 block text-[clamp(26px,3.5vw,36px)] font-semibold tracking-tight text-ink">{next.name}</span>
            <span className="mt-1 block text-[14.5px] text-slate">{next.tagline}</span>
          </span>
          <ArrowRight className="shrink-0 text-blue transition group-hover:translate-x-1" />
        </Link>
      </main>
    </div>
  );
}
