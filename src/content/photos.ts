import { asset } from "@/lib/base";

/**
 * Scene photography, credited in the footer. Most photos are from Unsplash under the
 * Unsplash License (free for commercial use, no attribution required). The two da Vinci
 * photos are from Wikimedia Commons: one public domain (U.S. Navy), one CC BY-SA 4.0,
 * which requires the credit and licence link shown in the footer.
 * `focus` is the point (0–1) the camera pushes toward.
 */
export type ScenePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  credit: string;
  href: string;
  focus: [number, number];
  /** Where the photo is from and under what licence. */
  source: "unsplash" | "commons";
  license: { name: string; href?: string };
};

const p = (
  file: string,
  alt: string,
  width: number,
  height: number,
  credit: string,
  id: string,
  focus: [number, number] = [0.5, 0.5],
): ScenePhoto => ({
  src: asset(`/images/hospital/${file}`),
  alt,
  width,
  height,
  credit,
  href: `https://unsplash.com/photos/${id}`,
  focus,
  source: "unsplash",
  license: { name: "Unsplash License", href: "https://unsplash.com/license" },
});

export const photos = {
  daVinciArms: {
    src: asset("/images/hospital/da-vinci-arms.jpg"),
    alt: "A da Vinci surgical robot, its arms in sterile drapes, positioned over a draped patient under operating lights",
    width: 2400,
    height: 1600,
    credit: "Hospitalhoms",
    href: "https://commons.wikimedia.org/wiki/File:Quir%C3%B3fano_rob%C3%B3tico.jpg",
    focus: [0.5, 0.62],
    source: "commons",
    license: { name: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  daVinciConsole: {
    src: asset("/images/hospital/da-vinci-console.jpg"),
    alt: "A surgeon operating a da Vinci Xi from the surgeon console during a robot-assisted procedure",
    width: 2400,
    height: 1714,
    credit: "U.S. Navy Medicine",
    href: "https://commons.wikimedia.org/wiki/File:Surgeon_performing_robot-assisted_surgery.jpg",
    focus: [0.3, 0.5],
    source: "commons",
    license: { name: "Public domain" },
  },
  icuRoom: p("icu-room.jpg", "An empty intensive care room with a ceiling-mounted patient monitor", 1462, 2200, "National Cancer Institute", "w7Pby5bDKW4", [0.672, 0.312]),
  imagingSuite: p("imaging-suite.jpg", "An imaging suite with a scanner and patient table", 2200, 1650, "David Trinks", "U9IriDpTcg4", [0.5, 0.55]),
  imagingWorkstation: p("imaging-workstation.jpg", "A reading workstation with two imaging monitors", 2200, 1466, "Accuray", "6pQPFuD7nJY", [0.42, 0.4]),
  operatingRoom: p("operating-room.jpg", "An empty operating room with surgical lights", 1741, 2200, "Khánh Trung Lê", "0cQI0JK8sMs", [0.45, 0.4]),
  labBench: p("lab-bench.jpg", "A bright laboratory bench with a microscope and instruments", 2200, 1466, "Trnava University", "_9xRHrMOjeg", [0.6, 0.6]),
  electronicsBench: p("electronics-bench.jpg", "An oscilloscope and bench power supply", 1237, 2200, "Alex Cioaba", "JJIRxQSN8DA", [0.5, 0.35]),
  hearingAid: p("hearing-aid.jpg", "A behind-the-ear hearing aid", 2200, 1333, "Mark Paton", "QpOxts03rps", [0.5, 0.5]),
  innovationOffice: p("innovation-office.jpg", "A bright loft office with tall windows and long shared desks, seen from a mezzanine", 2200, 1650, "Ilya Chunin", "vublmWH471s", [0.4, 0.42]),
  gameRoom: p("game-room.jpg", "Two people's hands holding game controllers in front of a television showing a football game", 2200, 1467, "JESHOOTS.COM", "eCktzGjC-iU", [0.5, 0.55]),
  researchOffice: p("research-office.jpg", "A quiet research office with a desk in daylight", 2200, 1466, "Point3D Commercial Imaging Ltd.", "wRBotCP7UxU", [0.5, 0.5]),
} satisfies Record<string, ScenePhoto>;

export const photoCredits: ScenePhoto[] = Object.values(photos);

/** Pexels video under the Pexels License (free to use, no attribution required); credited anyway. */
export const walkVideo = {
  large: asset("/video/doctor-walk-720.mp4"),
  small: asset("/video/doctor-walk-540.mp4"),
  poster: asset("/video/doctor-walk-poster.jpg"),
  alt: "A doctor in a white coat walking away from the camera down a hospital corridor",
  credit: "Pavel Danilyuk",
  href: "https://www.pexels.com/video/a-woman-walking-on-a-hallway-8381606/",
};
