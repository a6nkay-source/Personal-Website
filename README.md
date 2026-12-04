# Anshuman Kumar — Medicine, Research & Engineering

A scroll-driven walk through a hospital in daylight: corridor → a doctor walking to the ICU (real footage, scrubbed by scroll) → ICU viewing window → medical imaging → surgical technology lab → biomedical engineering lab → research office. Each project sits on a desk monitor in the department it belongs to.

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
| Name, tagline, links, email | `src/content/site.ts` |
| Projects (workstations and project pages) | `src/content/projects.ts` |
| Which project sits in which department | `src/content/departments.ts` |
| Scene photos, credits and camera focus points | `src/content/photos.ts` |
| About, interests, experience, recognition | `src/content/profile.ts` |
| Opening corridor | `src/components/hospital/Corridor.tsx` |
| Doctor walking (scroll-scrubbed video) | `src/components/hospital/WalkScene.tsx` |
| ICU scene (doctor at the glass → simulated monitor) | `src/components/hospital/IcuScene.tsx` |
| Simulated bedside monitor (canvas) | `src/components/hospital/PatientMonitor.tsx` |
| Department scenes and desk workstations | `src/components/hospital/DepartmentScene.tsx`, `Workstation.tsx` |

## Images

- Scene photos in `public/images/hospital/` are from Unsplash under the Unsplash License; photographers are credited in the footer.
- `public/video/doctor-walk-*.mp4` is a Pexels clip by Pavel Danilyuk (Pexels License), re-encoded with a keyframe every 6 frames so scroll scrubbing stays smooth. 720p for desktop, 540p for phones.
- `doctor-at-glass.png` is the same doctor lifted out of one frame of that clip with macOS on-device subject masking, so the doctor who walks is the one standing at the ICU window.
- Project screenshots are in `public/images/projects/`.

## Placeholders to fill in

- `site.email` in `src/content/site.ts` (hidden until set).
- Recognition entries with `verified: false` in `src/content/profile.ts` (Lead4Change, IEEE, Synopsys, FTC awards). They are not shown until the exact award and year are added and `verified` is set to `true`.
- USCAPES.ai: tech stack, images and milestones in `src/content/projects.ts` (`pending`).

## Notes

- The bedside monitor is generated in code and labelled as simulated. No real patient data appears anywhere.
- Visitors who prefer reduced motion get crossfades without camera push-ins.
