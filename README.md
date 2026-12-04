# Anshuman Kumar — research institute portfolio

A scroll-driven 3D portfolio: a researcher walks down a medical research hallway and stops at a station for each project.

## Run locally

```bash
cd site
npm install
npm run dev        # http://localhost:3000
```

Production build: `npm run build && npm start`.

## Where things live

| What | File |
| --- | --- |
| Name, links, email, contact endpoint | `src/content/site.ts` |
| Projects (stations and project pages) | `src/content/projects.ts` |
| About, interests, experience, recognition | `src/content/profile.ts` |
| Portrait | `public/images/portrait.jpg` |
| Project screenshots | `public/images/projects/` |
| 3D hallway, stations, camera | `src/components/lab/LabScene.tsx` |
| The researcher character | `src/components/lab/Doctor.tsx` |
| Tour stops and camera framing | `src/components/lab/tour.ts` |

## Placeholders to fill in

- `site.email` in `src/content/site.ts` (hidden until set).
- Recognition entries with `verified: false` in `src/content/profile.ts` (Lead4Change, IEEE, Synopsys, FTC awards). They show as dashed placeholders only while running `npm run dev`; add the exact award and year, then set `verified: true`.
- USCAPES.ai: tech stack, images and milestones in `src/content/projects.ts` (`pending`).

## Notes

- Every medical image on the site is simulated or a screenshot of a synthetic demo, and is labelled as such.
- Phones and low-core devices get a lighter 3D scene; browsers without WebGL get a static background; reduced-motion users get no walking or ambient animation.
