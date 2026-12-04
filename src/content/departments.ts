import { photos, type ScenePhoto } from "./photos";

export type Department = {
  id: string;
  number: string;
  title: string;
  /** Small line under the title on the wall sign. */
  wing: string;
  photos: ScenePhoto[];
  intro: string;
  projects: string[];
};

export const departments: Department[] = [
  {
    id: "imaging",
    number: "03",
    title: "Medical Imaging",
    wing: "CT · MRI · Reading room",
    photos: [photos.imagingSuite, photos.imagingWorkstation],
    intro:
      "Scans become decisions in rooms like this. My imaging work asks whether a model can say where it is unsure, and whether it still works on real CT rather than the synthetic data it trained on.",
    projects: ["onconova-ai"],
  },
  {
    id: "surgical",
    number: "04",
    title: "Surgical Technology Lab",
    wing: "Computer vision for the operating room",
    photos: [photos.operatingRoom],
    intro:
      "In laparoscopic surgery the surgeon works from a video feed. SurgiVision explores how computer vision could make that view easier to read, and labels every output as a real model, a demo or not yet evaluated.",
    projects: ["surgivision"],
  },
  {
    id: "engineering",
    number: "05",
    title: "Biomedical Engineering Lab",
    wing: "Hearing · Assistive hardware · Prototyping",
    photos: [photos.labBench, photos.electronicsBench, photos.hearingAid],
    intro:
      "Hardware people can actually use: accessible hearing assistance and translation through USCAPES.ai, and a 3D-printed guide cane that steers its user around obstacles.",
    projects: ["uscapes-ai", "sightsense"],
  },
  {
    id: "research",
    number: "06",
    title: "Research Office",
    wing: "Papers · Data · Dashboards",
    photos: [photos.researchOffice],
    intro:
      "Where results get checked. Most of my research ends up asking the same question: does this still hold on the next patient cohort, the next river, the next dataset? I'd rather report an honest result than an impressive one.",
    projects: ["parkinsons-voice-ai", "freezeguard", "biopathway-mapper", "hydrosense", "drive-mumbai"],
  },
  {
    id: "innovation",
    number: "07",
    title: "Innovation Center",
    wing: "Apps · Games · Built with friends",
    photos: [photos.innovationOffice],
    intro:
      "Not everything here is medical. These are apps and games built for competitions, for fun and with friends: some on my own, several with Connor Sawaya.",
    projects: ["stockpilot", "stockquest", "ai-stock-research-lab", "dynasty-ai", "anchor", "questar", "ride2rider", "neon-escape"],
  },
];
