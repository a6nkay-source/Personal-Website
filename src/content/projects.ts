import { asset } from "@/lib/base";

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
  /** A recorded demo, played muted on the desk monitor and with controls on the project page. */
  video?: { src: string; poster: string; label: string };
  /** Accent used for the abstract cover when no screenshots exist. */
  accent: string;
};

const shot = (file: string, alt: string, width = 880, height = 560): ProjectImage => ({
  src: asset(`/images/projects/${file}`),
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
    category: "Game · 3D",
    tagline: "An open-world driving game on real Mumbai streets.",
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
  {
    slug: "freezeguard",
    name: "FreezeGuard",
    category: "Neurology · Wearables",
    tagline: "Predicting Parkinson's freezing of gait seconds before it starts.",
    summary:
      "A model meant to warn 2–5 seconds before a freezing-of-gait episode, from a single lower-back accelerometer on a belt, and small enough to run on the belt's microcontroller. Built entirely from public datasets; no human testing.",
    problem:
      "Freezing of gait, a sudden inability to step forward, is a common cause of falls in Parkinson's disease. A wearable that predicts it a few seconds early could give time for a cue that helps the person keep walking.",
    approach: [
      "Convert several public datasets to one common format: 64 Hz, units of g, sensor on the lower back.",
      "Train and validate on the MJFF contest data (128 people with Parkinson's), split by person so no one appears in both training and test sets.",
      "Test on datasets the model never saw: FoG-STAR (22 people) and Daphnet (10 people).",
      "Compare a classic freeze-index baseline with a CNN of about 27,000 parameters, scored the way a device would be: sensitivity and false alarms per hour.",
    ],
    tech: ["Python", "Kaggle notebooks", "CNN"],
    role: "Research partner · with Viraj Rungta",
    contributions: ["Research project with Viraj Rungta; the code is in Viraj's FreezeGuard repository."],
    domains: ["medicine", "ai", "engineering"],
    images: [],
    links: [{ label: "Source on GitHub", href: "https://github.com/virajrungta/FreezeGuard" }],
    pending: ["Results"],
    accent: "#8FB4FF",
  },
  {
    slug: "stockpilot",
    name: "StockPilot",
    category: "Financial literacy · Web app",
    tagline: "A gamified stock-trading tutor for kids.",
    summary:
      "Short lessons come first: pass a quiz to earn XP and practice cash and unlock the next module. Then students try simulated trades, read simple market news and watch their practice portfolio.",
    problem:
      "Kids can learn how the stock market works long before they ever invest real money. StockPilot teaches the vocabulary step by step, then lets them practise with simulated money.",
    approach: [
      "A curriculum of 5 modules and 17 lessons, with 15 badges to earn.",
      "Each lesson ends in a quiz; passing it adds practice cash and unlocks what comes next.",
      "A practice market with 10 stocks: price charts, a buy-and-sell ticket and a portfolio that tracks value over time. All prices are simulated.",
      "A browser demo with no account: progress stays in the browser.",
    ],
    tech: ["React", "Vite", "Tailwind", "Express", "SQLite"],
    role: "Team member · with Connor Sawaya",
    contributions: ["Team project with Connor Sawaya; the code is in Connor's Synthesis-hacks repository."],
    domains: ["ai"],
    images: [shot("stockpilot-demo.jpg", "StockPilot's practice market: a price chart and a buy-or-sell ticket", 1280, 720)],
    video: { src: asset("/video/stockpilot-demo.mp4"), poster: asset("/video/stockpilot-demo-poster.jpg"), label: "Recorded demo · simulated market" },
    links: [
      { label: "Live demo", href: "https://connorsawaya.github.io/Synthesis-hacks/" },
      { label: "Source on GitHub", href: "https://github.com/ConnorSawaya/Synthesis-hacks" },
    ],
    accent: "#5BC79A",
  },
  {
    slug: "stockquest",
    name: "StockQuest",
    category: "Financial literacy · Web app",
    tagline: "Learn stocks, then practise with pretend money.",
    summary:
      "The first version of the stock-learning idea that became StockPilot: short interactive lessons, quizzes with hearts and XP, and a practice trading simulator with sample stocks and simulated market events.",
    problem:
      "Learning about investing shouldn't require real money or a brokerage account. StockQuest is a kid-friendly place to try it with no account and nothing at stake.",
    approach: [
      "5 learning modules with 17 lessons, from stock basics to advanced trading.",
      "Interactive quizzes with instant feedback, hearts, XP, levels, streaks and 15 badges.",
      "A trading simulator with 10 sample stocks, generated prices and sample market events.",
      "A parent dashboard preview with progress export.",
    ],
    tech: ["React", "Vite", "Tailwind", "Zustand", "Recharts", "Express"],
    role: "Team member · with Connor Sawaya",
    contributions: ["Team project with Connor Sawaya; the code is in Connor's StockQuest repository."],
    domains: ["ai"],
    images: [shot("stockquest-home.jpg", "StockQuest's start screen: Learn stocks. Practice with pretend money.", 1440, 900)],
    links: [
      { label: "Live demo", href: "https://connorsawaya.github.io/StockQuest/" },
      { label: "Source on GitHub", href: "https://github.com/ConnorSawaya/StockQuest" },
    ],
    note: "A learning demo, not a brokerage: prices are generated and nothing is real money. Not financial advice.",
    accent: "#F08A3C",
  },
  {
    slug: "ai-stock-research-lab",
    name: "AI Stock Research Lab",
    category: "Finance · Machine learning",
    tagline: "An honest test of whether AI can pick stocks.",
    summary:
      "Built for a Wharton Global Youth investment project. Models scored 74 large-cap U.S. stocks over 1 to 12 months, and the app reports what they actually did: no skill at calling up or down, weak skill at ranking stocks against each other.",
    problem:
      "Stock-prediction projects can report impressive numbers that come from accidentally using future data. This project's rule: report what the models actually did, not what we hoped they would do.",
    approach: [
      "31 features from daily prices and SEC filings, using each filing only from the date it was filed so the model never sees the future.",
      "Logistic regression, random forest and XGBoost, retrained every 12 months on earlier data only (walk-forward validation).",
      "Predicted return ranges from quantile regression with a conformal correction: the 80% ranges contained the outcome 79% of the time.",
      "A backtest with trading costs against the S&P 500 and an equal-weight portfolio. The model portfolio beat the S&P 500, but not simply holding every stock equally.",
      "Automated tests check that no future price or filing leaks into a past prediction.",
    ],
    tech: ["Python", "XGBoost", "FastAPI", "React", "TypeScript"],
    role: "Creator",
    contributions: ["Built the data pipeline, models, backtest and web app."],
    domains: ["ai"],
    images: [],
    links: [{ label: "Source on GitHub", href: "https://github.com/a6nkay-source/Stock-Prediction-Model" }],
    note: "Not financial advice. A simulation for learning; past performance does not guarantee future results.",
    highlight: "Wharton Global Youth project",
    accent: "#7FB0D9",
  },
  {
    slug: "dynasty-ai",
    name: "Dynasty AI",
    category: "AI · Family history",
    tagline: "A family tree you build by talking to it.",
    summary:
      "Say who is related to whom and Dynasty AI places them on a live graph, works out cousins, in-laws and grandparents exactly, and remembers family stories. The graph starts empty and only ever holds people you add.",
    problem:
      "Family trees are usually built by filling in forms and dragging boxes. Dynasty AI lets you build and question one by speaking, while keeping the relationships exact rather than guessed.",
    approach: [
      "A deterministic relationship engine (lowest common ancestor) computes every relationship exactly; the language model never guesses one.",
      "A voice assistant adds and edits people, records stories and answers questions like \"How am I related to Kavya?\".",
      "A pan-and-zoom graph, a timeline, a family map, tasks and AI branch summaries.",
      "Imports real trees from Geni or GEDCOM files.",
    ],
    tech: ["Next.js", "TypeScript", "Web Speech API", "NVIDIA-hosted Gemma"],
    role: "Creator",
    contributions: ["Designed and built the app, the relationship engine and the voice assistant."],
    domains: ["ai"],
    images: [
      shot("dynasty-home.jpg", "Dynasty AI's landing page", 1440, 900),
      shot("dynasty-graph.jpg", "A sample family graph across three generations", 1440, 900),
    ],
    links: [],
    note: "The repository is private. The graph screenshot uses sample family data.",
    accent: "#6E8BFF",
  },
  {
    slug: "anchor",
    name: "Anchor",
    category: "Education · AI",
    tagline: "A calm study workspace that notices when you are struggling.",
    summary:
      "Courses, assignments, notes, flashcards and a Socratic AI tutor in one place, plus opt-in wellness signals from posture, typing rhythm and a short voice check-in.",
    problem:
      "Students often keep studying long after focus and posture have slipped. Anchor combines a study workspace with gentle signals that suggest a break, while keeping the camera processing private.",
    approach: [
      "Posture, gaze and blink rate from the webcam with MediaPipe, processed in the browser: frames never leave the device.",
      "Typing rhythm and a 30-second voice check-in feed a wellness score.",
      "A study workspace: courses, a Kanban board for assignments, calendar, Markdown notes, flashcards and a Socratic AI tutor.",
      "Camera and microphone are off by default, and every capability has its own privacy toggle.",
    ],
    tech: ["Next.js", "TypeScript", "MediaPipe", "Web Speech API", "NVIDIA-hosted Gemma"],
    role: "Creator",
    contributions: ["Designed and built the app."],
    domains: ["ai"],
    images: [],
    links: [{ label: "Source on GitHub", href: "https://github.com/a6nkay-source/Anchor" }],
    note: "A demo: courses, assignments, messages and the parent view use mock data.",
    accent: "#9BB8C9",
  },
  {
    slug: "questar",
    name: "QuestAR",
    category: "Education · Augmented reality",
    tagline: "Trivia turned into an augmented-reality scavenger hunt.",
    summary:
      "Pick a topic and QuestAR generates trivia orbs, hides them around the room in AR, and guides you to each one with a radar. Walk up to an orb to answer its question.",
    problem: "Studying is usually done sitting still. QuestAR makes review physical: you have to move through the room to find each question.",
    approach: [
      "WebXR immersive AR with floor detection and 3D objects anchored in the room.",
      "AI topic generation, with built-in question banks when the AI is unavailable.",
      "XP, streaks, levels, collections and a leaderboard, stored in PostgreSQL.",
      "Mobile-first; AR needs an ARCore-capable Android phone, and the quiz still works without it.",
    ],
    tech: ["WebXR", "Three.js", "Vite", "Node.js", "PostgreSQL"],
    role: "Team member · with Connor Sawaya",
    contributions: ["Team project with Connor Sawaya; the code is in Connor's QuestAR repository."],
    domains: ["ai", "engineering"],
    images: [shot("questar-home.jpg", "QuestAR's start screen: build a study route from a topic", 1440, 900)],
    links: [
      { label: "Live demo", href: "https://connorsawaya.github.io/QuestAR/" },
      { label: "Source on GitHub", href: "https://github.com/ConnorSawaya/QuestAR" },
    ],
    accent: "#B8D47A",
  },
  {
    slug: "ride2rider",
    name: "Ride2Rider",
    category: "Community · Web app",
    tagline: "Carpooling for trusted family groups.",
    summary:
      "An invite-only carpool coordinator for school families, sports teams and clubs. Parents approve passengers and drivers, and every ride has a timeline, a pickup checklist and a confirmation code.",
    problem:
      "Families arranging rides for school and practice juggle group chats and last-minute changes. Ride2Rider keeps coordination inside approved groups rather than anonymous ride hailing.",
    approach: [
      "A live map of rides, pickups and destinations (Leaflet and OpenStreetMap).",
      "Create-a-ride flow, ride detail with timeline, trust card and confirmation code.",
      "Groups, parent and driver approvals, notifications and settings.",
      "Light and dark mode from one design system.",
    ],
    tech: ["React", "TypeScript", "Vite", "Leaflet"],
    role: "Team member · with Connor Sawaya",
    contributions: ["Team project with Connor Sawaya; the code is in Connor's Ride2Rider repository."],
    domains: ["engineering"],
    images: [
      shot("ride2rider-home.jpg", "Ride2Rider's landing page with a ride board and map", 1440, 900),
      shot("ride2rider-dashboard.jpg", "Ride2Rider's dashboard: today's rides, open seats and approvals", 1440, 900),
    ],
    links: [
      { label: "Live demo", href: "https://connorsawaya.github.io/Ride2Rider/" },
      { label: "Source on GitHub", href: "https://github.com/ConnorSawaya/Ride2Rider" },
    ],
    note: "A demo with mock data: families, rides and driver positions are simulated.",
    accent: "#C9B9F0",
  },
  {
    slug: "neon-escape",
    name: "Neon Escape",
    category: "Game · Python",
    tagline: "A neon maze escape: outrun the enemies and collect coins to clear each level.",
    summary:
      "A top-down maze game in Pygame. Enemies hunt the player with A* pathfinding while the player collects coins to unlock the way through three levels.",
    problem: "A first full game project: maze levels, enemies that chase intelligently, and enough polish to feel good to play.",
    approach: [
      "Levels drawn from text-file maps.",
      "Enemies that chase the player using A* pathfinding.",
      "Coins, collision detection, sound and a screen shake when a level starts.",
      "Sprites from OpenGameArt and sounds from Pixabay, credited in the code.",
    ],
    tech: ["Python", "Pygame"],
    role: "Creator",
    contributions: ["Designed and programmed the game."],
    domains: ["engineering"],
    images: [],
    links: [{ label: "Source on GitHub", href: "https://github.com/a6nkay-source/Neon-Escape" }],
    accent: "#E58AC9",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const moreWork = [{ name: "Pixel art in Python", href: "https://github.com/a6nkay-source/pixel_art" }];
