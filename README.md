<div align="center">

# OLADEVVX — Engineering Studio & Portfolio

**Custom SaaS Platforms · Offline-First Mobile Apps · AI/MCP Systems · Double-Entry Fintech**

[![Deploy to Firebase Hosting](https://github.com/Oladevx/oladevx-portfolio/actions/workflows/firebase-hosting.yml/badge.svg)](https://github.com/Oladevx/oladevx-portfolio/actions/workflows/firebase-hosting.yml)
![Next.js](https://img.shields.io/badge/Next.js-14-0A0A0A?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-0A0A0A?style=flat-square&logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-0A0A0A?style=flat-square&logo=threedotjs)
![Paystack](https://img.shields.io/badge/Paystack-Inline_Checkout-0A0A0A?style=flat-square)

[**Live Studio**](https://oladevvx.web.app) · [**Services & Store**](https://oladevvx.web.app/shop) · [**X (@oladevvx)**](https://x.com/oladevvx) · [**Book a Build**](mailto:Techegnr@gmail.com)

</div>

---

## Overview

**OLADEVVX** is the engineering studio and commercial storefront of **Olamide Stephen** (under **Thoram Group**). Built as a high-contrast, static-exported Next.js application with interactive WebGL graphics, smooth scroll choreography, deep technical case studies, and an integrated Paystack checkout for build deposits and commercial source licenses.

### Selected Shipped Systems Showcased

| System | Category | Core Stack | Live / Status |
| :--- | :--- | :--- | :--- |
| **Vibe Coding Codex** | In-Browser IDE & Workspace | Next.js · Monaco Editor · WebContainers · Dexie · Flutter | [vibecodingcodex.com](https://vibecodingcodex.com) |
| **EduThoram OS** | Multi-Role School Operating System | Next.js 16 · React 19 · Flutter · Riverpod · Supabase · Paystack | [eduthoramos.web.app](https://eduthoramos.web.app) |
| **DGN CRM** | Admissions & Visa Pipeline CRM | Next.js · Supabase · Claude API · Capacitor | [dgncrm.com](https://dgncrm.com) |
| **Thoram Group** | Enterprise Agency & Digital Platform | Next.js · TypeScript · Framer Motion · Recharts · Supabase | [thoramgroup.com](https://thoramgroup.com) |
| **ScaleWealth & Nissie** | Real Estate Pipeline & Commissions | Flutter (Web/iOS/Android) · Supabase RLS · WhatsApp API | Production |
| **Manna Bible** | Offline-First Scripture & Devotional App | Flutter · Dart · Firebase Cloud Functions · Firestore | `.aab` Release |
| **QYENOS & HealthBase** | AgTech & Personal Health Records | Flutter · Drift SQLite · Cloud Run · Supabase | Production |

---

## Visual Preview

<table>
  <tr>
    <td width="50%">
      <img src="./public/work/vcc-home.png" alt="Vibe Coding Codex" />
      <p align="center"><sub><b>01 · Vibe Coding Codex</b> — Browser IDE powered by Monaco & WebContainers</sub></p>
    </td>
    <td width="50%">
      <img src="./public/work/eduthoram-dashboard.png" alt="EduThoram OS" />
      <p align="center"><sub><b>02 · EduThoram OS</b> — Role-based school ops & Paystack tuition portal</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="./public/work/scalewealth-pipeline.png" alt="ScaleWealth & Nissie" />
      <p align="center"><sub><b>03 · ScaleWealth & Nissie</b> — Property pipeline & agent commission tracking</sub></p>
    </td>
    <td width="50%">
      <img src="./public/work/manna-home.png" alt="Manna Bible" />
      <p align="center"><sub><b>04 · Manna Bible</b> — Offline-first mobile app with 66-book study heatmap</sub></p>
    </td>
  </tr>
</table>

---

## Architecture & Engineering Highlights

```mermaid
flowchart LR
    U[Visitor / Client] --> N[Next.js 14 Static Export]
    N --> W[Three.js WebGL HeroCanvas + GSAP + Lenis]
    N --> C["/work/[slug] Case Studies"]
    N --> S["/shop Services & License Store"]
    S --> P[Paystack Inline Checkout]
    G[Push to main] --> GA[GitHub Actions CI/CD]
    GA --> FH[Firebase Hosting Edge CDN]
```

- **Zero-Runtime Static Edge Delivery (`output: 'export'`):** Compiles to pure static HTML/CSS/JS bundles (`out/`) deployed automatically to Firebase Hosting via GitHub Actions on every push to `main`.
- **Interactive WebGL Hero (`HeroCanvas.tsx`):** Dynamically imported (`ssr: false`) Three.js canvas paired with GSAP timeline choreography and Lenis smooth scrolling.
- **Commercial Storefront (`/shop`):** Interactive service & source-license catalog with live Paystack Inline payment triggers for kickoff deposits and commercial code licenses.
- **Structured Case-Study Engine (`src/data/projects.ts`):** Type-safe project schema mapping problem statements, architectural decisions, deliverables, and visual layouts across `/work/[slug]`.

---

## Project Structure

```text
├── .github/workflows/
│   └── firebase-hosting.yml   # Automated Next.js build & Firebase deploy
├── public/work/               # Case-study UI captures & studio assets
├── src/
│   ├── app/
│   │   ├── page.tsx           # Landing experience (Hero, Work, Capabilities)
│   │   ├── shop/page.tsx      # Services & commercial license store (Paystack)
│   │   └── work/[slug]/       # Dynamic technical case-study pages
│   ├── components/            # HeroCanvas (Three.js), SelectedWork, CapabilitiesAndFounder
│   ├── data/projects.ts       # Typed catalog of flagship work, services & licenses
│   └── types/paystack.d.ts    # Paystack Inline JS type declarations
├── firebase.json              # Clean-URL static hosting configuration
└── next.config.mjs            # Static export configuration
```

---

## Local Development

```bash
# 1. Install dependencies
npm ci

# 2. Start local dev server
npm run dev

# 3. Build static production bundle (outputs to ./out)
npm run build
```

---

## Contact

- **Engineer:** Olamide Stephen
- **Email:** [Techegnr@gmail.com](mailto:Techegnr@gmail.com)
- **X / Twitter:** [@oladevvx](https://x.com/oladevvx)
- **WhatsApp:** [Message Directly](https://wa.me/2349067914511?text=Hello%20Oladevvx,%20I'm%20interested%20in%20working%20with%20you!)
