# Oladevx City — Playable Portfolio

A cinematic, game-inspired portfolio for **Olamide Emmanuel Stephen (Oladevx)**.
Full-screen landing site + a playable top-down driving mini-game where visitors
complete six missions, each one a real product from the portfolio.

Original artwork and branding only — no third-party game assets or logos.

---

## Project structure

```
.
├── index.html                 # page shell + Google Fonts (Barlow Condensed, DM Sans, Space Mono)
├── public/
│   └── images/                # cinematic backdrops, portrait, and luxe/ storefront shots (copied to dist/images at build)
├── src/
│   ├── main.tsx               # React entry (StrictMode)
│   ├── index.css              # Tailwind v4 import + design tokens, HUD/panel/button styles
│   ├── App.tsx                # landing page: nav, hero, world, missions, creator, playbook, contact
│   ├── Game.tsx               # playable game: canvas city, traffic AI, collisions, HUD, briefings
│   ├── sound.ts               # Web Audio engine, radio synth, and sound effects
│   └── data.ts                # PRODUCTS, PROCESS_STEPS — single source of truth
├── firebase.json              # Firebase Hosting config (publishes dist/)
├── .firebaserc                # Firebase project: oladevvx
├── .github/workflows/         # Auto-deploy to Firebase Hosting on push to main
├── package.json
├── tsconfig.json
└── vite.config.ts             # React + Tailwind v4 + single-file inlining
```

## Run locally

```bash
npm install
npm run dev        # dev server
npm run build      # production build -> dist/
npm run preview    # serve the production build locally
```

Type check: `npx tsc --noEmit`

---

## Deploy (go live)

Pushing to `main` triggers `.github/workflows/firebase-hosting.yml`, which builds
the app and deploys `dist/` to Firebase Hosting (project `oladevvx`,
https://oladevvx.web.app) using the `FIREBASE_SERVICE_ACCOUNT_OLADEVVX` secret.

The build produces **one HTML file** (JS + CSS inlined) plus an `images/`
folder, so upload/deploy the whole `dist/` directory.

```bash
npm run build
# dist/index.html
# dist/images/*.jpg
```

### Manual deploy (optional)

```bash
npm i -g firebase-tools
firebase login
firebase deploy --only hosting
```

---

## Controls

| Input | Action |
|---|---|
| `W A S D` / arrow keys | drive |
| `E` | enter a mission when near a waypoint |
| `Esc` | exit the game |
| touch | on-screen steer + accelerate/brake buttons |
| Audio / Radio buttons | engine sound, crash thuds, and synth radio |

## Game notes

- Traffic drives in right-hand lanes, follows the car ahead, and yields at junctions.
- Vehicles collide using oriented bounding boxes: the player is pushed out and bounced,
  traffic is shunted/stunned, with sparks, shockwaves, screen shake, a red impact flash,
  and an on-screen `IMPACT!` / `CRASH!` label.
- Sound is generated with the Web Audio API (no audio files) and only starts after a
  user click, as browsers require.

## Accessibility

- `prefers-reduced-motion` disables animations
- Full keyboard navigation; every game action has a button equivalent
- The game is optional — the whole portfolio reads normally without playing
