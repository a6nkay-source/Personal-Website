import { ArrowUpRight, Mail } from "lucide-react";
import { photoCredits, walkVideo } from "@/content/photos";
import { moreWork } from "@/content/projects";
import { site } from "@/content/site";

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

const unsplash = photoCredits.filter((c) => c.source === "unsplash");
const commons = photoCredits.filter((c) => c.source === "commons");

export function Contact() {
  const links = [
    { href: site.links.github, label: "GitHub", sub: "a6nkay-source", icon: <GithubIcon /> },
    { href: site.links.linkedin, label: "LinkedIn", sub: "Anshuman Kumar", icon: <LinkedinIcon /> },
  ];

  return (
    <footer id="contact" aria-labelledby="contact-title" className="scroll-mt-16 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-28 sm:px-10 lg:pt-32">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <p className="label text-white/55">Contact</p>
            <h2 id="contact-title" className="mt-4 text-[clamp(32px,4.4vw,56px)] font-semibold leading-[1.02] tracking-[-0.03em]">
              Let&apos;s talk about research.
            </h2>
            <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-white/70">
              Open to research collaborations, mentorship and conversations about medicine, engineering and medical AI.
            </p>
          </div>

          <div className="space-y-3 self-end">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-[6px] border border-white/12 bg-white/[0.04] p-4 transition hover:border-white/30 hover:bg-white/[0.08]"
              >
                <span className="grid size-10 place-items-center rounded-full bg-white/10">{l.icon}</span>
                <span className="flex-1">
                  <span className="block text-[15.5px] font-medium">{l.label}</span>
                  <span className="block text-[13px] text-white/55">{l.sub}</span>
                </span>
                <ArrowUpRight size={17} className="text-white/45 transition group-hover:text-white" />
              </a>
            ))}
            {site.email && (
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center gap-4 rounded-[6px] border border-white/12 bg-white/[0.04] p-4 transition hover:border-white/30 hover:bg-white/[0.08]"
              >
                <span className="grid size-10 place-items-center rounded-full bg-white/10">
                  <Mail size={17} />
                </span>
                <span className="flex-1">
                  <span className="block text-[15.5px] font-medium">Email</span>
                  <span className="block text-[13px] text-white/55">{site.email}</span>
                </span>
              </a>
            )}
          </div>
        </div>

        <div className="mt-20 grid gap-8 border-t border-white/12 pt-8 text-[13px] text-white/55 md:grid-cols-[1fr_1.4fr]">
          <div>
            <p>© 2026 Anshuman Kumar</p>
            <p className="mt-1">A student researcher and engineer, not a medical professional. All medical visuals are simulated or stock photography.</p>
            <p className="mt-4">
              More on GitHub:{" "}
              {moreWork.map((w, k) => (
                <span key={w.href}>
                  <a href={w.href} target="_blank" rel="noopener noreferrer" className="text-white/75 underline-offset-4 hover:text-white hover:underline">
                    {w.name}
                  </a>
                  {k < moreWork.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
          </div>
          <p className="leading-relaxed">
            Photography from Unsplash (Unsplash License):{" "}
            {unsplash.map((c, k) => (
              <span key={c.src}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-white/75 underline-offset-4 hover:text-white hover:underline">
                  {c.credit}
                </a>
                {k < unsplash.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            da Vinci photos from Wikimedia Commons:{" "}
            {commons.map((c, k) => (
              <span key={c.src}>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-white/75 underline-offset-4 hover:text-white hover:underline">
                  {c.credit}
                </a>{" "}
                (
                {c.license.href ? (
                  <a href={c.license.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-white hover:underline">
                    {c.license.name}
                  </a>
                ) : (
                  c.license.name
                )}
                ){k < commons.length - 1 ? ", " : "."}
              </span>
            ))}{" "}
            Walking footage from Pexels (Pexels License):{" "}
            <a href={walkVideo.href} target="_blank" rel="noopener noreferrer" className="text-white/75 underline-offset-4 hover:text-white hover:underline">
              {walkVideo.credit}
            </a>
            . da Vinci is a trademark of Intuitive Surgical; this site is not affiliated with Intuitive.
          </p>
        </div>
      </div>
    </footer>
  );
}
