# Anshuman Kumar — Medicine, Research & Engineering

Opens with a short self-playing film on a da Vinci robot-assisted surgery (arms over the table → surgeon at the console) that ends on an **Enter website** button. The site itself is a book: one full-screen page at a time, with a 3D page turn between them (arrows, ←/→ keys, a swipe, or the wheel past the end of a page)). It reads itself: pages turn automatically (tall pages scroll first) and it loops back to the cover, until the visitor presses **Stop**; **Play** starts it again. It walks through a hospital in daylight: the name screen → a doctor walking to the ICU (real footage, played when the page opens) → ICU viewing window → medical imaging → surgical technology lab → biomedical engineering lab → research office → innovation center (apps, several built with Connor Sawaya) → game room (Drive Mumbai, Neon Escape). Each department opens on its own page, then each of its projects gets a page of its own, on a desk monitor.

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
| Opening film and Enter button | `src/components/hospital/Intro.tsx` (plays once per browser tab; `introState.ts`, `introBoot.ts`) |
| Name screen (UCSC hackathon badge) | `src/components/hospital/Hero.tsx` |
| Doctor walking (scroll-scrubbed video) | `src/components/hospital/WalkScene.tsx` |
| ICU scene (doctor at the glass → simulated monitor) | `src/components/hospital/IcuScene.tsx` |
| Simulated bedside monitor (canvas) | `src/components/hospital/PatientMonitor.tsx` |
| MED BOT chat assistant (answers and matching) | `src/content/medbot.ts` |
| MED BOT chat window | `src/components/MedBot.tsx` |
| Department scenes and desk workstations | `src/components/hospital/DepartmentScene.tsx`, `Workstation.tsx` |

## Images

- Most scene photos in `public/images/hospital/` are from Unsplash under the Unsplash License; photographers are credited in the footer.
- The two da Vinci photos are from Wikimedia Commons: `da-vinci-arms.jpg` by Hospitalhoms (CC BY-SA 4.0, credit and licence link required, shown in the hero and footer) and `da-vinci-console.jpg` by U.S. Navy Medicine (public domain). da Vinci is a trademark of Intuitive Surgical; the site is not affiliated with Intuitive.
- `public/video/doctor-walk-*.mp4` is a Pexels clip by Pavel Danilyuk (Pexels License), re-encoded with a keyframe every 6 frames so scroll scrubbing stays smooth. 720p for desktop, 540p for phones.
- `doctor-at-glass.png` is the same doctor lifted out of one frame of that clip with macOS on-device subject masking, so the doctor who walks is the one standing at the ICU window.
- Project screenshots are in `public/images/projects/`. QuestAR and Ride2Rider were captured from their live demos; the Dynasty AI images come from its own repository (sample family data only).
- `public/video/stockpilot-demo.mp4` is the StockPilot screen recording, cropped to remove the recorder's controls and re-encoded at 1280×720. Projects without screenshots show a plain title screen on their monitor.

## Placeholders to fill in

- `site.email` in `src/content/site.ts` (hidden until set).
- Recognition entries with `verified: false` in `src/content/profile.ts` (Lead4Change, IEEE, Synopsys, FTC awards). They are not shown until the exact award and year are added and `verified` is set to `true`.
- USCAPES.ai: tech stack, images and milestones in `src/content/projects.ts` (`pending`).

## Notes

- MED BOT answers in the browser from the site's own content: no AI model, no API key, nothing sent anywhere. Add a topic by adding an entry to `topics` in `src/content/medbot.ts`; projects are picked up automatically. It declines personal health questions.

- The intro plays once per browser tab. To see it again, open the site in a new tab, or run `sessionStorage.clear()` in the console and reload. Links straight to a section (`/#about`) and project pages skip it; Skip intro and Escape leave at any time.

- The bedside monitor is generated in code and labelled as simulated. No real patient data appears anywhere.
- Visitors who prefer reduced motion get crossfades without camera push-ins.

## Deploying

The site is a static export (`output: "export"` in `next.config.ts`). Every push to `main` runs
`.github/workflows/deploy.yml`, which builds it with `NEXT_PUBLIC_BASE_PATH=/Personal-Website` and
pushes `out/` to the `gh-pages` branch. GitHub Pages serves that branch (Settings → Pages → Deploy from a
branch → `gh-pages`, `/ (root)`) at https://a6nkay-source.github.io/Personal-Website/.
Paths to files in `public/` go through `asset()` in `src/lib/base.ts` so they pick up that prefix;
`<Link>` adds it by itself.

To build the Pages version locally:

```bash
NEXT_PUBLIC_BASE_PATH=/Personal-Website npm run build
```
