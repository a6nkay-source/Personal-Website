/**
 * The guided tour: an ordered list of stops along the hallway.
 *
 * Each HTML section marked with `data-tour` is one stop. Scrolling between
 * two sections moves the doctor between their stops; while a section is
 * centred on screen the doctor stands still at its stop.
 */
import { projects } from "@/content/projects";

type V3 = [number, number, number];

export type Stop = {
  id: string;
  kind: "hero" | "station" | "lab" | "about" | "interests" | "timeline" | "finale";
  /** Doctor position on the hallway floor. */
  x: number;
  z: number;
  /** Doctor heading (radians). 0 faces the camera, PI faces down the hallway. */
  face: number;
  /** Camera position and look-at target, relative to the doctor. */
  cam: V3;
  look: V3;
  /** For stations: which wall the display stands against (+1 right, -1 left). */
  side: 1 | -1 | 0;
};

export const STATION_SPACING = 9;
export const WALK_CAM: V3 = [0, 2.1, 6.2];
export const WALK_LOOK: V3 = [0, 1.3, -4];

const stationStops: Stop[] = projects.map((p, k) => {
  const side: 1 | -1 = k % 2 === 0 ? 1 : -1;
  return {
    id: p.slug,
    kind: "station",
    x: side * 0.95,
    z: -STATION_SPACING * (k + 1),
    face: Math.PI - side * (Math.PI / 2),
    cam: [-side * 0.95, 1.75, 5.3],
    look: [-side * 0.95, 1.4, -2.2],
    side,
  };
});

const after = -STATION_SPACING * (projects.length + 1);

export const stops: Stop[] = [
  { id: "hero", kind: "hero", x: 0, z: 0, face: 0, cam: [-2.0, 1.45, 6.3], look: [-1.85, 1.15, 0], side: 0 },
  ...stationStops,
  { id: "lab", kind: "lab", x: 0, z: after, face: Math.PI, cam: [0, 3.0, 6.4], look: [0, 0.9, -3], side: 0 },
  { id: "about", kind: "about", x: 0, z: after - 10, face: 2 * Math.PI, cam: [2.0, 1.45, 6.3], look: [1.85, 1.15, 0], side: 0 },
  { id: "interests", kind: "interests", x: 0, z: after - 20, face: Math.PI, cam: [0, 2.3, 6.2], look: [0, 1.7, -4], side: 0 },
  { id: "timeline", kind: "timeline", x: 0, z: after - 30, face: Math.PI, cam: [0, 2.0, 6.4], look: [0, 1.4, -5], side: 0 },
  { id: "finale", kind: "finale", x: 0, z: after - 42, face: 2 * Math.PI, cam: [0, 1.5, 8.2], look: [0, 0.55, 0], side: 0 },
];

export const HALL_END = stops[stops.length - 1].z - 10;

/** Live tour state written by the scroll controller and read by the 3D scene each frame. */
export const tour = {
  /** Continuous stop index: 2.5 means halfway between stop 2 and stop 3. */
  t: 0,
  /** 0 → 1 while the opening entrance plays. */
  intro: 0,
  reducedMotion: false,
};

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ease = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * x);

/** Fraction of each segment spent standing at a stop. */
const DWELL = 0.2;

export type Pose = {
  x: number;
  z: number;
  face: number;
  cam: V3;
  look: V3;
  /** 0 while standing at a stop, 1 mid-walk. */
  walking: number;
};

export function poseAt(t: number): Pose {
  const n = stops.length - 1;
  const tc = clamp(t, 0, n);
  const i = Math.min(Math.floor(tc), n - 1);
  const f = tc - i;
  const s = ease(clamp((f - DWELL) / (1 - 2 * DWELL)));
  const a = stops[i];
  const b = stops[i + 1];
  const w = Math.sin(Math.PI * s);

  const mix = (p: V3, q: V3, walk: V3): V3 => [
    lerp(lerp(p[0], q[0], s), walk[0], w * 0.85),
    lerp(lerp(p[1], q[1], s), walk[1], w * 0.85),
    lerp(lerp(p[2], q[2], s), walk[2], w * 0.85),
  ];

  // While walking, face down the hallway; turn toward each stop's heading on arrival.
  const heading = lerp(a.face, b.face, s);
  return {
    x: lerp(a.x, b.x, s),
    z: lerp(a.z, b.z, s),
    face: lerp(heading, Math.PI, w),
    cam: mix(a.cam, b.cam, WALK_CAM),
    look: mix(a.look, b.look, WALK_LOOK),
    walking: w,
  };
}
