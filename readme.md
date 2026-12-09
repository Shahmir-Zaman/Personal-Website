<div id="top">

<div align="center">
<img src="public/favicon.png" width="150px">

# Personal Website — Shahmir Zaman

<em>Built with the tools and technologies:</em>

<img src="https://img.shields.io/badge/React_19-61DAFB.svg?style=flat-square&logo=React&logoColor=black" alt="React 19">
<img src="https://img.shields.io/badge/Vite_7-646CFF.svg?style=flat-square&logo=Vite&logoColor=white" alt="Vite 7">
<img src="https://img.shields.io/badge/Three.js-000000.svg?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js">
<img src="https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4.svg?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
<img src="https://img.shields.io/badge/GSAP-88CE02.svg?style=flat-square&logo=greensock&logoColor=black" alt="GSAP">
<img src="https://img.shields.io/badge/Vercel_Functions-000000.svg?style=flat-square&logo=vercel&logoColor=white" alt="Vercel">
<img src="https://img.shields.io/badge/Google_Gemini-8E75B2.svg?style=flat-square&logo=googlegemini&logoColor=white" alt="Google Gemini">
<img src="https://img.shields.io/badge/ESLint-4B32C3.svg?style=flat-square&logo=ESLint&logoColor=white" alt="ESLint">

</div>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [License](#license)

---

## Overview

An interactive 3D personal portfolio built as a React 19 single-page application. Features real-time WebGL scenes powered by Three.js and React Three Fiber, scroll-choreographed GSAP animations, a domain-grounded AI portfolio assistant backed by Google Gemini on Vercel Functions, an interactive 3D corner avatar with head tracking and Easter-egg chase mode, full-stack project showcases, an interactive data science case study slide deck, and an EmailJS contact workflow.

---

## Features

| | Component | Details |
| :--- | :--- | :--- |
| ⚙️ | **Architecture** | <ul><li>React 19 + Vite 7 ES-module SPA</li><li>Dual-Canvas WebGL architecture (`@react-three/fiber` + `@react-three/drei` `<View.Port />`) to share GPU contexts across sections</li><li>Tailwind CSS v4 (`@tailwindcss/vite`) with a custom dark-surface design system</li></ul> |
| 🤖 | **3D Avatar & AI Assistant** | <ul><li>Rigged 3D avatar (`avatar-new.glb`) with cursor head-tracking, contextual section speech hints, draggable corner docking, and a "Desktop Goose" chase Easter egg</li><li>Glassmorphic AI chat drawer (`ChatPanel.jsx`) rendering Markdown and interactive `[BUTTON: ...]` navigation triggers</li><li>Serverless Gemini proxy (`api/chat.js`) supporting Vercel Connect OIDC with `GEMINI_API_KEY` fallback, rate limiting, and prompt-injection guardrails</li></ul> |
| 📊 | **Sections & Case Studies** | <ul><li>Work experience, tabbed Project Quickview (Web Dev vs. AI & ML), and 16:9 Featured Projects (**Notery**, **SumAI**, **RoamAura**)</li><li>Interactive **SmartBuild** ML case study presentation viewer with inline slide references and fullscreen lightbox</li></ul> |
| 🔌 | **Integrations & Quality** | <ul><li>`@emailjs/browser` — contact form integration with accessible fallback states</li><li>`gsap` / `@gsap/react` (`ScrollTrigger`) — scroll-driven section and timeline animations</li><li>ESLint 9 flat config covering browser React source and Node serverless endpoints</li></ul> |

---

## Project Structure

```sh
└── Personal-Website/
    ├── api/
    │   └── chat.js                 # Vercel serverless function (Gemini LLM proxy + rate limiting)
    ├── public/
    │   ├── cv/                     # Downloadable PDF resume
    │   ├── files/                  # Case study PDF deck
    │   ├── images/                 # WebP screenshots, logos, icons, and slide deck
    │   └── models/                 # Optimized GLB 3D models (avatar, room, computer, tech icons)
    ├── src/
    │   ├── app.jsx                 # Root layout & Dual-Canvas WebGL viewport composition
    │   ├── main.jsx                # React 19 entry point
    │   ├── index.css               # Tailwind v4 theme tokens, components, and animations
    │   ├── components/
    │   │   ├── AvatarWidget.jsx    # Draggable floating 3D avatar widget & chase controller
    │   │   ├── Button.jsx          # Hero CTA scroll button
    │   │   ├── CanvasLoader.jsx    # 3D Suspense progress loader
    │   │   ├── ChatPanel.jsx       # AI assistant drawer with Markdown & quick-action buttons
    │   │   ├── NavBar.jsx          # Responsive fixed navigation bar
    │   │   ├── TimelineCard.jsx    # Project quickview timeline card
    │   │   ├── TitleHeader.jsx     # Section heading component
    │   │   └── Models/
    │   │       ├── HeroModels/     # Avatar, Room, HeroExperience, HeroLights, Particles
    │   │       ├── TechLogos/      # Shared-canvas <View> 3D tech icons
    │   │       └── contact/        # 3D retro computer scene
    │   ├── constants/
    │   │   └── index.js            # Single source of truth for skills, experience, and projects
    │   ├── lib/
    │   │   ├── avatarHints.js      # IntersectionObserver section hints for the avatar
    │   │   ├── geminiService.js    # Client fetch wrapper for /api/chat with bounded history
    │   │   ├── scrollToProject.js  # Smooth scroll helper with target highlight flash
    │   │   └── shahmirProfile.js   # Knowledge-base builder reading from constants/index.js
    │   └── sections/
    │       ├── Hero.jsx
    │       ├── TechStack.jsx
    │       ├── WorkExperience.jsx
    │       ├── ProjectQuickview.jsx
    │       ├── ShowcaseSection.jsx
    │       ├── MLCaseStudy.jsx
    │       ├── FeatureCards.jsx
    │       ├── Contact.jsx
    │       └── Footer.jsx
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── readme.md
```

---

## Getting Started

**Prerequisites:** Node.js 22+ and npm.

```sh
# Clone the repository
git clone https://github.com/Shahmir-Zaman/Personal-Website.git

# Navigate to the project directory
cd Personal-Website

# Install dependencies
npm install

# Start the Vite dev server (includes local /api/chat middleware)
npm run dev
```

Other scripts:

```sh
npm run build     # Production build to dist/ (Terser-minified with manual chunk splitting)
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint across src/, api/, and config files
vercel dev        # Optional: run under the local Vercel runtime
```

---

## Environment Variables

Create a `.env` file in the project root (gitignored):

```env
# Server-only secret (never prefix with VITE_)
GEMINI_API_KEY=your_gemini_api_key

# Client-side EmailJS configuration
VITE_APP_EMAILJS_SERVICE_ID=your_service_id
VITE_APP_EMAILJS_TEMPLATE_ID=your_template_id
VITE_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

---

## License

Personal Website is released under the [LICENSE](https://choosealicense.com/licenses/) file in this repository.

<div align="right">

[![][back-to-top]](#top)

</div>

[back-to-top]: https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square
