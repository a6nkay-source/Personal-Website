/**
 * Project content. Facts come from the project READMEs and the GitHub profile.
 * Where details are not yet verified, `pending` lists what still needs adding
 * and the detail page says so instead of guessing.
 */

export type Domain = "medicine" | "ai" | "engineering";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  problem: string;
  approach: string[];
  tech: string[];
  role: string;
  contributions: string[];
  domains: Domain[];
  images: ProjectImage[];
  links: { label: string; href: string }[];
  note?: string;
  highlight?: string;
  pending?: string[];
  /** Accent used for the abstract cover when no screenshots exist. */
  accent: string;
};

const shot = (file: string, alt: string, width = 880, height = 560): ProjectImage => ({
  src: `/images/projects/${file}`,
  alt,
  width,
  height,
});

export const projects: Project[] = [
  {
    slug: "surgivision",
    name: "SurgiVision",
    category: "Surgical computer vision",
    tagline: "A surgical-vision research lab for gallbladder surgery.",
    summary:
      "Segments laparoscopic video pixel by pixel, tracks anatomy and instruments from frame to frame, and reads out what the model sees through a simulated smart-glasses voice.",
    problem:
      "During laparoscopic gallbladder surgery, the surgeon works from a video feed where critical anatomy can be hard to tell apart. SurgiVision explores how computer vision could make that view easier to read, while being explicit about what is a real model and what is a demo.",
    approach: [
      "Pixel-level segmentation of laparoscopic video, with anatomy and instruments tracked from frame to frame.",
      "An open-source pre-operative risk model run alongside the video analysis.",
      "A simulated smart-glasses voice that reads out what the model sees.",
      "Every output is labelled as real model, demo, or not evaluated.",
      "A 3D-printed mount holds a Logitech C920 webcam in front of fit-over glasses for a first-person view.",
    ],
    tech: ["Python", "FastAPI", "OpenCV", "React"],
    role: "Co-developer",
    contributions: ["Co-built the research lab with Viraj Rungta."],
    domains: ["medicine", "ai", "engineering"],
    images: [
      shot("surgivision-pov.jpg", "SurgiVision live segmentation of a synthetic laparoscopic clip"),
      shot("surgivision-research.jpg", "The SurgiVision research workspace"),
    ],
    links: [{ label: "Viraj Rungta on GitHub", href: "https://github.com/virajrungta" }],
    note: "A research prototype, not for clinical use. The repository is private.",
    accent: "#6C8CFF",
  },
  {
    slug: "uscapes-ai",
    name: "USCAPES.ai",
    category: "Startup · Accessibility",
    tagline: "Accessible AI-powered hearing assistance and translation.",
    summary:
      "A startup building AI-powered hearing assistance and translation technology, with the goal of making communication and care more accessible.",
    problem:
      "Hearing loss and language barriers make everyday conversations, and healthcare visits in particular, harder than they should be. USCAPES.ai is working on accessible AI tools for hearing assistance and translation.",
    approach: ["AI-powered hearing assistance.", "Real-time translation.", "A focus on accessibility and affordability."],
    tech: [],
    role: "Co-founder & CTO",
    contributions: ["Co-founder and Chief Technology Officer."],
    domains: ["medicine", "ai", "engineering"],
    images: [],
    links: [],
    pending: ["Technical approach and stack", "Product images or demo", "Team, milestones and funding details"],
    accent: "#B49CFF",
  },
  {
    slug: "hydrosense",
    name: "Hydrosense",
    category: "Environmental AI",
    tagline: "Water-quality forecasts for US rivers.",
    summary:
      "A physics-informed neural network that forecasts nitrate risk across 359 USGS stations and tracks its own accuracy in public.",
    problem:
      "Nitrate pollution in rivers affects drinking water and ecosystems, but monitoring is sparse and forecasts rarely say how well they perform. Hydrosense set out to predict water-quality risk from live data and to be transparent about its accuracy.",
    approach: [
      "Started as a physics-informed neural network (PINN) predicting nitrate risk in Alameda Creek, California.",
      "Combines live stream gauges, weather data and satellite imagery.",
      "Expanded to forecast across 359 USGS stations.",
      "Validated on stations and states the model never trained on.",
      "A public dashboard tracks the model's own accuracy over time.",
    ],
    tech: ["Python", "PyTorch", "PINN", "USGS data", "Satellite imagery"],
    role: "Builder",
    contributions: ["Designed and built the forecasting pipeline, model and public dashboard."],
    domains: ["ai", "engineering"],
    images: [
      shot("hydrosense-national.jpg", "Hydrosense national station map"),
      shot("hydrosense-live.jpg", "Hydrosense live Alameda Creek transport model"),
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/a6nkay-source/Hydrosense" }],
    highlight: "359 stations",
    accent: "#4FB3C9",
  },
  {
    slug: "drive-mumbai",
    name: "Drive Mumbai",
    category: "Simulation · 3D",
    tagline: "An open-world driving simulation on real Mumbai streets.",
    summary:
      "Colaba to Bandra rebuilt in 3D from OpenStreetMap, with a voice-controlled autopilot that understands English, Hinglish, Hindi and Marathi.",
    problem:
      "Most driving simulations use invented cities. Drive Mumbai explores what it takes to rebuild a dense, real urban environment in the browser, with traffic, weather and a multilingual autopilot.",
    approach: [
      "Streets from Colaba to Bandra generated from OpenStreetMap data, including the Gateway of India, Marine Drive, CSMT, Haji Ali and the Bandra–Worli Sea Link.",
      "Drivable vehicles: a sports car, an auto-rickshaw, a kaali-peeli taxi and a BEST bus.",
      "A voice autopilot: say “Go to Victoria Terminus” in English, Hinglish, Hindi or Marathi and it drives you there.",
      "Traffic, rain and night conditions.",
    ],
    tech: ["TypeScript", "Three.js", "React", "OpenStreetMap"],
    role: "Builder",
    contributions: ["Designed and built the simulation, city generation and autopilot."],
    domains: ["ai", "engineering"],
    images: [
      shot("drivemumbai-marine-drive-night.jpg", "Drive Mumbai: Marine Drive at night"),
      shot("drivemumbai-rickshaw-monsoon-autopilot.jpg", "Drive Mumbai: an auto-rickshaw on autopilot in the monsoon"),
      shot("drivemumbai-gateway-sunset.jpg", "Drive Mumbai: the Gateway of India at sunset"),
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/a6nkay-source/Driving-SIm" }],
    accent: "#F0A35E",
  },
  {
    slug: "onconova-ai",
    name: "OncoNova AI",
    category: "Medical imaging",
    tagline: "A lung-tumour CT workstation that says what it doesn't know.",
    summary:
      "Outlines lung tumours on CT with a 3-D U-Net, shows where it is unsure, measures change between scans and replays a simulated radiotherapy session.",
    problem:
      "AI tools for tumour imaging often hide their uncertainty. OncoNova AI is built to show it: where the model is unsure, and how well it transfers from synthetic training data to real CT.",
    approach: [
      "Loads DICOM and NIfTI scans with patient geometry tested end to end.",
      "Outlines tumours with a 3-D U-Net and visualises uncertainty.",
      "Measures change between scans and replays a simulated radiotherapy session on a dummy patient.",
      "Demo models were trained on synthetic phantoms. On real CT from a public lung dataset they barely transfer (Dice 0.03), and the app says so while real-CT models are trained and compared.",
    ],
    tech: ["Python", "PyTorch", "MONAI", "FastAPI", "React", "Three.js"],
    role: "Builder",
    contributions: ["Designed and built the imaging pipeline, models and workstation interface."],
    domains: ["medicine", "ai", "engineering"],
    images: [
      shot("onconova-scan.jpg", "OncoNova AI lesion outlines on a synthetic demo CT"),
      shot("onconova-3d.jpg", "OncoNova AI 3-D view"),
      shot("onconova-linac.jpg", "OncoNova AI simulated treatment-room replay on a dummy patient"),
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/a6nkay-source/OncoNova-AI" }],
    note: "A research prototype, not for clinical use, with no connection to any medical device.",
    accent: "#FF8A8A",
  },
  {
    slug: "biopathway-mapper",
    name: "BioPathway Mapper",
    category: "Computational biology",
    tagline: "An evidence-labelled explorer for molecular biology.",
    summary:
      "Maps genes, proteins, mutations and signalling pathways from live biological databases, where every arrow links back to the record that states it.",
    problem:
      "Pathway diagrams often mix documented biology with guesses and give no way to check which is which. BioPathway Mapper only draws a relationship when a database record states it, and labels how strong the evidence is.",
    approach: [
      "Live records from NCBI, UniProt, Reactome, STRING, KEGG, ClinVar, PubMed, AlphaFold, RCSB PDB, GTEx, the Human Protein Atlas and GEO.",
      "Every relationship carries an evidence class: experimentally validated, curated, predicted, literature-supported or hypothetical.",
      "Signal playback along KEGG relations, side-by-side normal vs mutant views (e.g. KRAS vs KRAS G12D), and a perturbation simulator.",
      "AlphaFold and experimental 3D structures mapped to UniProt numbering.",
      "Available as a Claude Skill, an MCP server and an interactive web explorer.",
    ],
    tech: ["Python", "TypeScript", "Cytoscape.js", "Three.js", "MCP"],
    role: "Builder",
    contributions: ["Designed and built the data layer, evidence model and interactive explorer."],
    domains: ["medicine", "ai"],
    images: [
      shot("biopathway-pathway-egfr-playback.jpg", "BioPathway Explorer: signal playback through the MAPK pathway", 1440, 900),
      shot("biopathway-mutation-kras-g12d.jpg", "BioPathway Explorer: normal KRAS vs KRAS G12D", 1440, 900),
      shot("biopathway-structure-tp53-domains.jpg", "BioPathway Explorer: TP53 3D structure coloured by domain", 1440, 900),
      shot("biopathway-node-panel-akt1.jpg", "BioPathway Explorer: AKT1 protein panel", 1440, 900),
    ],
    links: [{ label: "Source on GitHub", href: "https://github.com/a6nkay-source/Biopathway" }],
    highlight: "12 live databases",
    accent: "#7FD1A8",
  },
  {
    slug: "sightsense",
    name: "SightSense",
    category: "Assistive hardware",
    tagline: "A smart guide cane for people who are blind or have low vision.",
    summary:
      "Say where you want to go and a motorised wheel at the tip steers you there around obstacles. 1st place overall at the UCSC AI Hackathon @ SF Tech Week 2026.",
    problem:
      "A traditional white cane detects obstacles but can't guide someone to a destination. SightSense adds navigation: the cane steers its user around obstacles toward where they asked to go.",
    approach: [
      "An iPhone's camera and LiDAR stream to an ASUS GX10 running the AI locally.",
      "The GX10 tells a Raspberry Pi on the cane which way to turn a motorised wheel at the tip.",
      "Custom 3D-printed handle, phone mount, wheel adapter, electronics and motor mounts.",
    ],
    tech: ["iPhone LiDAR", "Local AI", "Raspberry Pi", "3D printing"],
    role: "Hardware design",
    contributions: [
      "Designed the 3D-printed hardware: handle, phone mount, wheel adapter, electronics and motor mounts.",
      "Built the interactive 3D model of the cane.",
      "Team: Connor Sawaya, Viraj Rungta and Aryan Kulkarni.",
    ],
    domains: ["medicine", "ai", "engineering"],
    images: [
      shot("sightsense-photos.jpg", "The SightSense guide cane at the hackathon", 1453, 560),
      shot("sightsense-wheel.jpg", "The motorised wheel at the tip of the cane"),
      shot("sightsense-pi.jpg", "The Raspberry Pi mounted on the cane"),
    ],
    links: [
      { label: "Interactive 3D model", href: "https://connorsawaya.github.io/SightSense/" },
      { label: "Source on GitHub", href: "https://github.com/ConnorSawaya/SightSense" },
    ],
    highlight: "1st place overall",
    accent: "#F3C66B",
  },
  {
    slug: "parkinsons-voice-ai",
    name: "Parkinson's Voice AI",
    category: "Neuroscience · Biomarkers",
    tagline: "Does a voice-based Parkinson's classifier survive new patients?",
    summary:
      "Trained on one public cohort and tested on independent ones: 0.88 AUC on one, 0.67 on another, lifted to 0.75 with label-free adaptation.",
    problem:
      "Many published voice-based Parkinson's classifiers report high accuracy, but often on the same patients they trained on. This project asks whether such a model holds up on completely new patient cohorts.",
    approach: [
      "Train on one public cohort, then test on completely independent cohorts.",
      "Measure calibration and domain shift, and apply label-free adaptation.",
      "Explain predictions with SHAP and quantify uncertainty with conformal prediction.",
      "Reproduce two popular repositories to show where their accuracy comes from data leakage.",
    ],
    tech: ["Python", "LightGBM", "SHAP", "Conformal prediction"],
    role: "Researcher",
    contributions: ["Designed and ran the cross-cohort study and leakage analysis."],
    domains: ["medicine", "ai"],
    images: [shot("parkinson-figure.jpg", "Cross-cohort ROC-AUC, reliability and biomarker stability figure")],
    links: [{ label: "Source on GitHub", href: "https://github.com/a6nkay-source/Parkinson-Model-Detection" }],
    highlight: "0.88 AUC",
    accent: "#8FB4FF",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const moreWork = [
  { name: "AI Stock Research Lab", href: "https://github.com/a6nkay-source/Stock-Prediction-Model" },
  { name: "Anchor", href: "https://github.com/a6nkay-source/Anchor" },
  { name: "Neon Escape", href: "https://github.com/a6nkay-source/Neon-Escape" },
];
