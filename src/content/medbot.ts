/**
 * MED BOT: a small question-answering assistant that runs entirely in the browser.
 *
 * It has no AI model and no API key. Every answer is assembled from the same
 * verified content the site shows (projects, profile, experience, recognition),
 * so it cannot invent facts. Questions it can't match get a polite redirect, and
 * personal health questions are declined: MED BOT does not give medical advice.
 */
import { departments } from "./departments";
import { about, experience, interests, recognition } from "./profile";
import { projects, type Project } from "./projects";
import { site } from "./site";

export type BotLink = { label: string; href: string };
export type BotReply = { text: string; links?: BotLink[]; suggestions?: string[] };

type Entry = { id: string; keys: string[]; reply: () => BotReply; ask: string };

const STOP = new Set(
  "a an the is are was were be been am i me my you your he him his she her they them their it its of to in on at for with and or but what whats which who whom whose how when where why do does did can could would should will tell about please show give any some this that these those there here has have had from by as into than then so if just like more most also all me us our".split(
    " ",
  ),
);

/** Lowercase words with simple plural / -ing / -ed endings removed. */
export function tokens(q: string): string[] {
  return q
    .toLowerCase()
    .replace(/['’]s\b/g, "")
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .split(/[\s-]+/)
    .map((w) => w.replace(/\.+$/, ""))
    .filter((w) => w && !STOP.has(w))
    .map(stem);
}

function stem(w: string) {
  if (w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const projectLink = (p: Project): BotLink => ({ label: `Open ${p.name}`, href: `/projects/${p.slug}` });
const roomOf = (slug: string) => departments.find((d) => d.projects.includes(slug));
const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;

/** Extra words people might use for each project. */
const PROJECT_WORDS: Record<string, string> = {
  "onconova-ai": "cancer oncology ct tumor tumour imaging radiotherapy radiology scan segmentation uncertainty",
  surgivision: "surgery surgical laparoscopic laparoscopy operating vision cholecystectomy viraj",
  "uscapes-ai": "hearing deaf translation startup company venture cto founder cofounder accessibility",
  hydrosense: "water river creek environment environmental nitrate usgs pinn forecast",
  "drive-mumbai": "driving car autopilot simulator simulation traffic mumbai voice",
  "biopathway-mapper": "gene genes protein pathway biology bioinformatics mutation database",
  sightsense: "cane blind vision impaired low hackathon ucsc lidar iphone raspberry wheel first 1st place winner",
  "parkinsons-voice-ai": "parkinson voice speech neuroscience neurology biomarker classifier",
  freezeguard: "parkinson gait freezing freeze wearable accelerometer sensor viraj belt",
  stockpilot: "stock stocks kid kids finance financial trading investing invest market lesson connor video",
  stockquest: "stock stocks kid kids finance financial trading investing invest market lesson connor",
  "ai-stock-research-lab": "stock stocks wharton finance financial investing invest prediction predict portfolio backtest xgboost",
  "dynasty-ai": "family tree genealogy ancestry relative relatives voice graph",
  anchor: "study studying student students wellness tutor focus homework learning",
  questar: "ar augmented reality trivia scavenger hunt webxr connor",
  ride2rider: "carpool carpooling ride rides family families parent parents connor map",
  "neon-escape": "pygame maze arcade python",
};

const list = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

function projectEntry(p: Project): Entry {
  const room = roomOf(p.slug);
  return {
    id: p.slug,
    ask: `Tell me about ${p.name}`,
    keys: [
      ...tokens(p.name),
      ...tokens(p.category),
      ...p.tech.flatMap(tokens),
      ...tokens(PROJECT_WORDS[p.slug] ?? ""),
      squash(p.name),
    ],
    reply: () => ({
      text: [
        `${p.name}: ${p.tagline}`,
        p.summary,
        `Role: ${p.role}.${p.highlight ? ` ${p.highlight}.` : ""}${room ? ` You'll find it in ${room.number} · ${room.title}.` : ""}`,
        p.note ?? "",
      ]
        .filter(Boolean)
        .join("\n\n"),
      links: [projectLink(p), ...p.links.slice(0, 1)],
    }),
  };
}

const verified = recognition.filter((r) => r.verified);
const teamWork = (who: string) => projects.filter((p) => p.role.includes(who) || p.contributions.some((c) => c.includes(who)));

const topics: Entry[] = [
  {
    id: "hello",
    ask: "Hi",
    keys: ["hi", "hello", "hey", "yo", "hiya", "morning", "afternoon", "evening"],
    reply: () => ({
      text: "Hi! I'm MED BOT. Ask me anything about Anshuman: his research, projects, awards, experience or how to get in touch.",
      suggestions: ["Who is Anshuman?", "What has he built?", "What awards has he won?"],
    }),
  },
  {
    id: "bot",
    ask: "What are you?",
    keys: ["medbot", "bot", "chatbot", "assistant", "human", "website", "site"],
    reply: () => ({
      text: "I'm MED BOT, a small assistant built into this site. I answer from the site's own content about Anshuman and his work, so I won't make things up, and I can't give medical advice.",
      suggestions: ["Who is Anshuman?", "What has he built?"],
    }),
  },
  {
    id: "simulated",
    ask: "Is the ICU data real?",
    keys: ["icu", "monitor", "vital", "vitals", "ecg", "heart", "rate", "simulated", "fake", "real", "data", "patient"],
    reply: () => ({
      text: "No. The bedside monitor in the ICU scene is generated in code and labelled as simulated. No real patient data appears anywhere on this site.",
      links: [{ label: "ICU scene", href: "/#icu" }],
    }),
  },
  {
    id: "who",
    ask: "Who is Anshuman?",
    keys: ["who", "anshuman", "kumar", "about", "yourself", "introduce", "introduction", "background", "bio", "summary", "overview"],
    reply: () => ({
      text: `${site.name} is a student at ${site.school} in ${site.location}, and a student researcher at UC Santa Cruz. He wants to become a physician and researcher.\n\nHe works where medicine, artificial intelligence and engineering meet: medical imaging, neuroscience, assistive hardware and the models behind them.`,
      links: [{ label: "About him", href: "/#about" }],
      suggestions: ["What is his UCSC research?", "What has he built?", "How can I contact him?"],
    }),
  },
  {
    id: "ucsc",
    ask: "What is his UCSC research?",
    keys: ["ucsc", "santa", "cruz", "uc", "university", "researcher", "lab"],
    reply: () => ({
      text: `Anshuman is a student researcher at UC Santa Cruz. He also won 1st place overall at the UCSC AI Hackathon @ SF Tech Week 2026 with SightSense, a smart guide cane for people who are blind or have low vision.`,
      links: [projectLink(bySlug("sightsense")), { label: "Experience", href: "/#experience" }],
      suggestions: ["Tell me about SightSense", "What research has he done?"],
    }),
  },
  {
    id: "doctor",
    ask: "Is he a doctor?",
    keys: ["doctor", "physician", "md", "clinician", "practicing", "career", "goal", "future", "become", "want", "plan", "dream"],
    reply: () => ({
      text: "No. Anshuman is a student, not a doctor. He wants to become a physician and researcher, and his projects explore how technology could help medicine. Nothing on this site is medical advice.",
      suggestions: ["Who is Anshuman?", "What clinical experience does he have?"],
    }),
  },
  {
    id: "school",
    ask: "Where does he go to school?",
    keys: ["school", "bellarmine", "high", "student", "grade", "education", "study", "studie", "class", "prep", "college"],
    reply: () => ({
      text: `Anshuman is a student at ${site.school} in ${site.location}, and a student researcher at UC Santa Cruz.`,
      suggestions: ["What is his UCSC research?", "What are his interests?"],
    }),
  },
  {
    id: "awards",
    ask: "What awards has he won?",
    keys: ["award", "won", "win", "winner", "prize", "recognition", "achievement", "honor", "honour", "accomplishment", "first", "1st", "place", "hackathon", "trophy"],
    reply: () => ({
      text: `Selected recognition:\n${verified.map((r) => `• ${r.title}, ${r.org}${r.year ? ` (${r.year})` : ""}: ${r.detail}`).join("\n")}`,
      links: [{ label: "Experience & recognition", href: "/#experience" }],
      suggestions: ["Tell me about SightSense", "Tell me about AI Stock Research Lab"],
    }),
  },
  {
    id: "experience",
    ask: "What experience does he have?",
    keys: ["experience", "role", "leadership", "job", "position", "cto", "director", "resume", "cv", "volunteer"],
    reply: () => ({
      text: experience.map((e) => `• ${e.role}, ${e.org}: ${e.body}`).join("\n"),
      links: [{ label: "Experience", href: "/#experience" }],
    }),
  },
  {
    id: "clinical",
    ask: "What clinical experience does he have?",
    keys: ["hospital", "clinical", "clinic", "observation", "shadow", "shankara", "india", "oncology", "radiation"],
    reply: () => {
      const e = experience.find((x) => x.kind === "Clinical")!;
      return {
        text: `${e.role} at ${e.org} (${e.when}). ${e.body} He saw ${list((e.points ?? []).map((s) => s.toLowerCase()))}.`,
        suggestions: ["Tell me about OncoNova AI", "Is he a doctor?"],
      };
    },
  },
  {
    id: "robotics",
    ask: "Is he on a robotics team?",
    keys: ["ftc", "robotics", "robot", "first", "tech", "challenge", "business", "sponsor", "fundraising", "cad", "design", "designed", "23230", "23229"],
    reply: () => {
      const e = experience.find((x) => x.org.includes("FTC"))!;
      return {
        text: `Yes. He is ${e.role} for ${e.org}: ${e.body.charAt(0).toLowerCase()}${e.body.slice(1)}\n${(e.points ?? []).map((p) => `• ${p}`).join("\n")}`,
        links: [{ label: "Experience", href: "/#experience" }],
      };
    },
  },
  {
    id: "uscapes",
    ask: "What is USCAPES.ai?",
    keys: ["uscape", "startup", "company", "venture", "founder", "cofounder", "cto", "business"],
    reply: () => projectEntry(bySlug("uscapes-ai")).reply(),
  },
  {
    id: "contact",
    ask: "How can I contact him?",
    keys: ["contact", "email", "mail", "reach", "linkedin", "github", "message", "hire", "connect", "talk", "touch", "social"],
    reply: () => ({
      text: `The best way to reach Anshuman is LinkedIn.${site.email ? ` You can also email ${site.email}.` : ""} His code is on GitHub.`,
      links: [
        { label: "LinkedIn", href: site.links.linkedin },
        { label: "GitHub", href: site.links.github },
      ],
    }),
  },
  {
    id: "skills",
    ask: "What technologies does he use?",
    keys: ["skill", "language", "languages", "tech", "stack", "tool", "technology", "technologie", "programming", "code", "coding", "framework"],
    reply: () => {
      const counts = new Map<string, number>();
      projects.forEach((p) => p.tech.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
      const top = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([t]) => t);
      return { text: `Across his projects the tools that come up most are ${list(top)}.`, suggestions: ["What has he built?"] };
    },
  },
  {
    id: "interests",
    ask: "What are his interests?",
    keys: ["interest", "interested", "passion", "passionate", "field", "like", "love", "enjoy", "focus", "hobby"],
    reply: () => ({
      text: `${about.pillars.map((p) => p.title).join(", ")}. More specifically: ${list(interests.map((i) => i.title.toLowerCase()))}.`,
      links: [{ label: "About him", href: "/#about" }],
    }),
  },
  {
    id: "research",
    ask: "What research has he done?",
    keys: ["research", "paper", "study", "science", "scientific", "experiment", "result", "finding"],
    reply: () => {
      const rs = ["parkinsons-voice-ai", "freezeguard", "biopathway-mapper", "hydrosense", "onconova-ai", "ai-stock-research-lab"].map(bySlug);
      return {
        text: `He is a student researcher at UC Santa Cruz, and his independent research includes:\n${rs.map((p) => `• ${p.name}: ${p.tagline}`).join("\n")}`,
        links: [{ label: "Research Office", href: "/#research" }],
      };
    },
  },
  {
    id: "connor",
    ask: "What did he build with Connor Sawaya?",
    keys: ["connor", "sawaya", "friend", "teammate", "collaborate", "collaboration", "collaborator", "together", "partner"],
    reply: () => {
      const c = teamWork("Connor");
      const v = teamWork("Viraj");
      return {
        text: `With Connor Sawaya: ${list(c.map((p) => p.name))}.\nWith Viraj Rungta: ${list(v.map((p) => p.name))}.`,
        links: c.slice(0, 2).map(projectLink),
      };
    },
  },
  {
    id: "viraj",
    ask: "What did he build with Viraj Rungta?",
    keys: ["viraj", "rungta"],
    reply: () => {
      const v = teamWork("Viraj");
      return { text: `With Viraj Rungta: ${list(v.map((p) => p.name))}.`, links: v.map(projectLink) };
    },
  },
  {
    id: "games",
    ask: "What games has he made?",
    keys: ["game", "games", "gaming", "play", "playable", "videogame"],
    reply: () => {
      const room = departments.find((d) => d.id === "games")!;
      const games = room.projects.map((s) => projects.find((p) => p.slug === s)!);
      return {
        text: `${list(games.map((p) => `${p.name} (${p.tagline.charAt(0).toLowerCase() + p.tagline.slice(1).replace(/\.$/, "")})`))}. You'll find them in ${room.number} · ${room.title}.`,
        links: [...games.map(projectLink), { label: room.title, href: `/#${room.id}` }],
      };
    },
  },
  {
    id: "best",
    ask: "What is his biggest achievement?",
    keys: ["best", "favorite", "favourite", "proudest", "biggest", "top", "impressive", "notable", "highlight"],
    reply: () => ({
      text: "His top recognition so far is 1st place overall at the UCSC AI Hackathon @ SF Tech Week 2026 for SightSense, a smart guide cane that steers its user around obstacles.",
      links: [projectLink(bySlug("sightsense"))],
    }),
  },
];

const projectEntries = projects.map(projectEntry);

const medicalWork: Entry = {
  id: "medical",
  ask: "What medical projects has he done?",
  keys: ["medical", "medicine", "health", "healthcare", "biomedical", "patient"],
  reply: () => {
    const ms = projects.filter((p) => p.domains.includes("medicine"));
    return {
      text: `His work in medicine and health:\n${ms.map((p) => `• ${p.name}: ${p.tagline}`).join("\n")}\n\nAll of it is research and prototypes, not clinical tools.`,
      suggestions: ["Tell me about OncoNova AI", "Tell me about SurgiVision"],
    };
  },
};

const allProjects: Entry = {
  id: "projects",
  ask: "What has he built?",
  keys: ["project", "built", "build", "made", "make", "portfolio", "work", "everything", "list", "all", "app", "created", "create"],
  reply: () => ({
    text: departments
      .map((d) => `${d.title}: ${list(d.projects.map((s) => bySlug(s).name))}`)
      .join("\n"),
    suggestions: ["Tell me about SightSense", "Tell me about OncoNova AI", "Tell me about StockPilot"],
  }),
};

const entries: Entry[] = [...topics, medicalWork, ...projectEntries, allProjects];
/** Keys normalised the same way questions are; the name stays last for exact matches. */
const keysOf = new Map(entries.map((e) => [e, new Set(e.keys.map((k) => stem(k.toLowerCase())))]));
/** Words that point at Anshuman himself count for less than topic words. */
const WEAK = new Set(["anshuman", "kumar", "about"]);

/** Personal health questions: MED BOT declines these. */
const HEALTH =
  /\b(symptoms?|diagnos\w*|my (pain|head|chest|stomach|back|heart|skin)|should i (take|see|go)|dos(e|age)|medication|prescri\w*|am i (sick|ill)|i feel|do i have|i (have|got) (a |an )?\w*\s?(pain|fever|cough|rash|ache|headache)|cure for|treat(ment)? for my)\b/i;

const FALLBACK: BotReply = {
  text: "I only know about Anshuman and the work on this site, so I couldn't find an answer to that. Try one of these:",
  suggestions: ["Who is Anshuman?", "What has he built?", "What is his UCSC research?", "How can I contact him?"],
};

export const starters = ["Who is Anshuman?", "What has he built?", "What is his UCSC research?", "What awards has he won?"];

export function answer(question: string): BotReply {
  const q = question.trim();
  if (!q) return FALLBACK;
  if (HEALTH.test(q)) {
    return {
      text: "I can't help with personal medical questions. I'm a site assistant, not a clinician, and Anshuman is a student, not a doctor. Please ask a doctor or another licensed clinician. In an emergency, call 911 or your local emergency number.",
      suggestions: ["What has he built?", "Is he a doctor?"],
    };
  }

  const words = tokens(q);
  const flat = squash(q);
  let best: { e: Entry; s: number } | null = null;
  const scored: { e: Entry; s: number }[] = [];

  for (const e of entries) {
    let s = 0;
    const keys = keysOf.get(e)!;
    for (const w of words) {
      if (keys.has(w)) s += WEAK.has(w) ? 1 : 3;
      else if (w.length >= 4 && [...keys].some((k) => k.length >= 4 && (k.startsWith(w) || w.startsWith(k)))) s += 1.5;
    }
    // A project named in full ("stock pilot", "OncoNova") wins outright.
    const name = e.keys[e.keys.length - 1];
    if (e.id !== "projects" && projectEntries.includes(e) && name.length >= 5 && flat.includes(name)) s += 10;
    scored.push({ e, s });
    if (!best || s > best.s) best = { e, s };
  }

  if (!best || best.s < 1) return FALLBACK;
  // Only weak words ("tell me about Anshuman"): introduce him.
  if (best.s < 3) return best.e.id === "who" ? best.e.reply() : FALLBACK;
  const reply = best.e.reply();
  if (!reply.suggestions) {
    const next = scored
      .filter((x) => x.e !== best!.e && x.s >= 3)
      .sort((a, b) => b.s - a.s)
      .slice(0, 2)
      .map((x) => x.e.ask);
    if (next.length) reply.suggestions = next;
  }
  return reply;
}
