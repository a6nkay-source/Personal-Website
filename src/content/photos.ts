/**
 * Scene photography. All photos are from Unsplash under the Unsplash License
 * (free for commercial use, no attribution required); credited in the footer anyway.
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
};

const p = (
  file: string,
  alt: string,
  width: number,
  height: number,
  credit: string,
  id: string,
  focus: [number, number] = [0.5, 0.5],
): ScenePhoto => ({ src: `/images/hospital/${file}`, alt, width, height, credit, href: `https://unsplash.com/photos/${id}`, focus });

export const photos = {
  corridor: p("corridor.jpg", "A hospital corridor in afternoon daylight", 2200, 1720, "chris wang", "_f7aNucnTuU", [0.52, 0.42]),
  icuRoom: p("icu-room.jpg", "An empty intensive care room with a ceiling-mounted patient monitor", 1462, 2200, "National Cancer Institute", "w7Pby5bDKW4", [0.672, 0.312]),
  imagingSuite: p("imaging-suite.jpg", "An imaging suite with a scanner and patient table", 2200, 1650, "David Trinks", "U9IriDpTcg4", [0.5, 0.55]),
  imagingWorkstation: p("imaging-workstation.jpg", "A reading workstation with two imaging monitors", 2200, 1466, "Accuray", "6pQPFuD7nJY", [0.42, 0.4]),
  operatingRoom: p("operating-room.jpg", "An empty operating room with surgical lights", 1741, 2200, "Khánh Trung Lê", "0cQI0JK8sMs", [0.45, 0.4]),
  labBench: p("lab-bench.jpg", "A bright laboratory bench with a microscope and instruments", 2200, 1466, "Trnava University", "_9xRHrMOjeg", [0.6, 0.6]),
  electronicsBench: p("electronics-bench.jpg", "An oscilloscope and bench power supply", 1237, 2200, "Alex Cioaba", "JJIRxQSN8DA", [0.5, 0.35]),
  hearingAid: p("hearing-aid.jpg", "A behind-the-ear hearing aid", 2200, 1333, "Mark Paton", "QpOxts03rps", [0.5, 0.5]),
  researchOffice: p("research-office.jpg", "A quiet research office with a desk in daylight", 2200, 1466, "Point3D Commercial Imaging Ltd.", "wRBotCP7UxU", [0.5, 0.5]),
} as const;

export const photoCredits = Object.values(photos);

/** Pexels video under the Pexels License (free to use, no attribution required); credited anyway. */
export const walkVideo = {
  large: "/video/doctor-walk-720.mp4",
  small: "/video/doctor-walk-540.mp4",
  poster: "/video/doctor-walk-poster.jpg",
  alt: "A doctor in a white coat walking away from the camera down a hospital corridor",
  credit: "Pavel Danilyuk",
  href: "https://www.pexels.com/video/a-woman-walking-on-a-hallway-8381606/",
};
