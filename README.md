# Mohammad Yasin — Personal Portfolio

A responsive personal portfolio for introducing Mohammad Yasin, showcasing selected projects and experience, and making it easy to start a conversation. The site combines a dark visual identity with motion, smooth scrolling, and an interactive terminal-style profile.

## What’s inside

- **Introduction:** animated hero, availability note, and links into the portfolio.
- **About:** background, interests, and an interactive terminal.
- **Selected work:** ResumeCraft, EliteGadgets, and NEXTit-BD project highlights.
- **Journey:** development and education timeline.
- **Contact:** social and project links, with email links to configure before launch.
- **Motion and accessibility:** GSAP-powered transitions, Lenis scrolling, responsive layouts, and reduced-motion support.
- **Metadata:** page title, description, keywords, and Open Graph metadata.

The terminal accepts `help`, `about`, `skills`, `projects`, `ventures`, `fun-facts`, `contact`, and `clear`.

## Tech stack

- Next.js 15 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4 and project-specific CSS
- GSAP with ScrollTrigger, and Lenis
- Lucide React icons

## Requirements

- Node.js 20 or later
- npm

## Run locally

```bash
git clone https://github.com/mdyasin-mollah/mohammad-yasin.git
cd mohammad-yasin
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The development server reloads when you edit the source.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build locally |

To check a production build locally:

```bash
npm run build
npm run start
```

## Project structure

```text
app/
  globals.css       Global styles, responsive layout, and motion preferences
  layout.tsx        Root layout and SEO metadata
  page.tsx          Portfolio sections and project content
components/
  interactive-terminal.tsx
  motion-experience.tsx
  smooth-scroll.tsx
public/
  assets/images/    Static image assets
```

## Updating the portfolio

- **Personal details, sections, timeline, and project cards:** edit `app/page.tsx`.
- **Page title, description, and social-sharing metadata:** edit `app/layout.tsx`.
- **Colors, layout, and responsive styles:** edit `app/globals.css`.
- **Terminal commands and responses:** edit the `commands` object in `components/interactive-terminal.tsx`.
- **Images:** add files under `public/assets/images/` and reference them in the app as `/assets/images/<filename>`.

Before publishing, replace the empty `mailto:` links in `app/page.tsx` with a public email address, and verify project links, descriptions, and availability details. The image directory contains guidance; add your own images if you want to show a portrait.

## Deployment

This is a standard Next.js application and can be deployed to a Next.js-compatible host such as [Vercel](https://vercel.com/). Connect the repository, use the default Next.js build settings, and deploy. No environment variables are currently required by the application.
