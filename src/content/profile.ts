/**
 * Research interests, experience and recognition.
 *
 * Only include verified facts. Items marked `verified: false` are kept here
 * as reminders but are NOT rendered until confirmed and filled in.
 */

export const about = {
  lead: "I'm a student at Bellarmine College Preparatory in California and a student researcher at UC Santa Cruz, and I want to become a physician and researcher.",
  paragraphs: [
    "What draws me in is the space where medicine meets technology: models that read medical images, wearables that track movement, tools that make care easier to reach. I'm interested in cancer research, neuroscience, robotics and engineering, and in how artificial intelligence can be built carefully enough to be trusted in a clinic.",
    "Most of my projects end up asking the same question: does this still work on the next patient, the next river, the next market? I'd rather report an honest result than an impressive one.",
  ],
  pillars: [
    { title: "Medicine & healthcare", body: "Oncology, medical imaging, neuroscience and the clinical workflows they live in." },
    { title: "Artificial intelligence", body: "Models validated on data they've never seen, with uncertainty shown, not hidden." },
    { title: "Scientific research", body: "Cross-cohort validation, leakage audits and evidence-labelled biology." },
    { title: "Engineering & ventures", body: "From 3D-printed hardware to a startup, and robotics leadership at school." },
  ],
};

export type Interest = {
  id: string;
  title: string;
  short: string;
  body: string;
  related: { label: string; slug: string }[];
};

export const interests: Interest[] = [
  {
    id: "cancer",
    title: "Cancer research & medical imaging",
    short: "Oncology, CT and radiotherapy",
    body: "Clinical observation at Sri Shankara Cancer Hospital and Research Centre in India introduced me to radiation oncology, imaging and cancer treatment technologies. OncoNova AI is my attempt to build imaging tools that are honest about what they don't know.",
    related: [{ label: "OncoNova AI", slug: "onconova-ai" }],
  },
  {
    id: "ai-health",
    title: "AI in healthcare",
    short: "Models that hold up on new patients",
    body: "A model's real score is the one it gets on data it has never seen. I focus on external validation, calibration and uncertainty, and on saying plainly when a result doesn't transfer.",
    related: [
      { label: "Parkinson's Voice AI", slug: "parkinsons-voice-ai" },
      { label: "OncoNova AI", slug: "onconova-ai" },
    ],
  },
  {
    id: "vision",
    title: "Computer vision",
    short: "Segmentation, tracking and depth",
    body: "From segmenting laparoscopic video frame by frame to steering a guide cane with iPhone LiDAR, I'm interested in vision systems that work in real, messy scenes.",
    related: [
      { label: "SurgiVision", slug: "surgivision" },
      { label: "SightSense", slug: "sightsense" },
    ],
  },
  {
    id: "bme",
    title: "Biomedical engineering",
    short: "Devices people can actually use",
    body: "Turning research into tools: 3D-printed assistive hardware, a camera mount for surgical-view glasses, and accessible hearing assistance through USCAPES.ai.",
    related: [
      { label: "USCAPES.ai", slug: "uscapes-ai" },
      { label: "SightSense", slug: "sightsense" },
    ],
  },
  {
    id: "neuro",
    title: "Neuroscience",
    short: "Parkinson's, voice and movement",
    body: "I study whether voice biomarkers for Parkinson's disease generalise across patient cohorts, and I'm increasingly interested in wearable sensors and movement analysis.",
    related: [{ label: "Parkinson's Voice AI", slug: "parkinsons-voice-ai" }],
  },
  {
    id: "robotics",
    title: "Robotics & intelligent systems",
    short: "FTC robotics and autonomous systems",
    body: "On Bellarmine's FTC Robotics program I'm Business Director and I do CAD: Team 23230's robot for 2026–2027 and Team 23229 in 2025–2026. I also build autonomous systems of my own, from a motorised guide cane to a voice-driven autopilot.",
    related: [
      { label: "SightSense", slug: "sightsense" },
      { label: "Drive Mumbai", slug: "drive-mumbai" },
    ],
  },
  {
    id: "environment",
    title: "Environmental science",
    short: "Water quality and public health",
    body: "Clean water is a health issue. Hydrosense forecasts river water quality across hundreds of USGS stations and tracks its own accuracy in public.",
    related: [{ label: "Hydrosense", slug: "hydrosense" }],
  },
];

export type Experience = {
  org: string;
  role: string;
  when: string;
  body: string;
  points?: string[];
  kind: "Venture" | "Leadership" | "Clinical" | "Competition" | "Education" | "Research";
};

export const experience: Experience[] = [
  {
    org: "UC Santa Cruz",
    role: "Student researcher",
    when: "Santa Cruz, CA",
    kind: "Research",
    body: "Student researcher at the University of California, Santa Cruz.",
  },
  {
    org: "USCAPES.ai",
    role: "Co-founder & CTO",
    when: "Current",
    kind: "Venture",
    body: "Building accessible AI-powered hearing assistance and translation technology.",
    points: ["Leads technology as Chief Technology Officer", "Focus on making care and communication more accessible"],
  },
  {
    org: "Bellarmine FTC Robotics",
    role: "Business Director & CAD",
    when: "2025–present",
    kind: "Leadership",
    body: "Runs the business side of Bellarmine's FIRST Tech Challenge program and does CAD for its robots.",
    points: [
      "CAD for Team 23230's robot, 2026–2027 season",
      "CAD for Team 23229, 2025–2026 season",
      "Sponsorship outreach and fundraising",
      "Competition preparation",
    ],
  },
  {
    org: "Sri Shankara Cancer Hospital and Research Centre",
    role: "Clinical observation",
    when: "India",
    kind: "Clinical",
    body: "Observed clinical environments in a cancer hospital.",
    points: ["Radiation oncology", "Medical imaging", "Cancer treatment technologies", "Clinical workflows"],
  },
  {
    org: "UCSC AI Hackathon @ SF Tech Week",
    role: "1st place overall · SightSense",
    when: "2026",
    kind: "Competition",
    body: "Designed the 3D-printed hardware for a smart guide cane, built with Connor Sawaya, Viraj Rungta and Aryan Kulkarni.",
  },
  {
    org: "Wharton Global Youth Investment Competition",
    role: "Portfolio research",
    when: "Competition",
    kind: "Competition",
    body: "Built an AI stock research lab: walk-forward models on 74 large-cap stocks, backtested from 2006 to 2026 after costs.",
  },
  {
    org: "Independent research",
    role: "Medical AI projects",
    when: "Ongoing",
    kind: "Research",
    body: "Open-source research on medical imaging, voice biomarkers, environmental forecasting and computational biology.",
  },
  {
    org: "Bellarmine College Preparatory",
    role: "Student",
    when: "San Jose, CA",
    kind: "Education",
    body: "Interested in medicine, cancer research, AI, robotics, neuroscience and engineering.",
  },
];

export type Recognition = {
  title: string;
  org: string;
  detail: string;
  year?: string;
  verified: boolean;
  href?: string;
};

export const recognition: Recognition[] = [
  {
    title: "1st place overall",
    org: "UCSC AI Hackathon @ SF Tech Week",
    detail: "For SightSense, a smart guide cane for people who are blind or have low vision.",
    year: "2026",
    verified: true,
    href: "/projects/sightsense",
  },
  {
    title: "Competitor",
    org: "Wharton Global Youth Program Investment Competition",
    detail: "Built an AI research lab that backtests portfolios over 20 years after costs.",
    verified: true,
    href: "https://github.com/a6nkay-source/Stock-Prediction-Model",
  },
  {
    title: "Business Director & CAD",
    org: "Bellarmine FTC Robotics · FIRST Tech Challenge",
    detail: "CAD for Team 23230 (2026–2027) and Team 23229 (2025–2026); sponsorship, fundraising and competition preparation.",
    verified: true,
  },
  // Not yet verified. Fill in the exact award and year, then set verified: true.
  { title: "Lead4Change", org: "Lead4Change", detail: "Recognition and funding for USCAPES.ai.", verified: false },
  { title: "IEEE recognition", org: "IEEE", detail: "", verified: false },
  { title: "Synopsys Science Fair", org: "Synopsys Championship", detail: "", verified: false },
  { title: "FTC competition awards", org: "FIRST Tech Challenge", detail: "", verified: false },
];
