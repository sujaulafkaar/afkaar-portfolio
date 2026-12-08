# Afkaar Kifayathulla — Full Stack Developer Portfolio

A production-ready personal portfolio web application built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, designed in a **Luxury Violet + Butter Yellow** palette with full light and dark theme support.

## Features

- **Responsive Sticky Navigation**: Smooth scrolling across all sections (`Home`, `About`, `Skills`, `Experience`, `Education`, `Projects`, `Certifications`, `Contact`) with active section highlighting and a mobile drawer.
- **Light & Dark Mode**: Persistent theme switching (`#130C1B` dark obsidian violet & `#FAF7FC` soft lavender-white light mode).
- **Interactive Hero Showcase**: Tabbed developer specification card (`Stack`, `Status`, `Systems`) paired with direct links to Projects, downloadable PDF CV, Contact, GitHub, and LinkedIn.
- **Skill & Project Filtering**: Interactive category filtering for technical skills and full-stack/academic projects, plus an accessible Project Details modal.
- **Downloadable PDF CV**: Clean, printable CV served from `public/Afkaar-Kifayathulla-CV.pdf`.
- **Validated Contact Form**: Client-side validation with honest email-client (`mailto:`) and copy-to-clipboard handoff.
- **SEO & Accessibility**: Metadata, Open Graph tags, custom SVG favicon (`public/favicon.svg`), skip-to-content link, keyboard navigation, and `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

On Windows PowerShell if script execution policy blocks `npm`:

```powershell
npm.cmd install
npm.cmd run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

This project includes `vercel.json` preconfigured for Vite (`npm run build`, output `dist`).

1. Push the repository to GitHub (`https://github.com/sujaulafkaar`).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Click **Deploy** (Vercel auto-detects Vite and reads `vercel.json`).
