<div align="center">
  <img src="public/favicon.svg" alt="Suhail Subair logo" width="96" height="96" />

  <h1>Suhail Subair: Portfolio</h1>

  <p>Personal portfolio and writing for Suhail Subair, Full Stack Developer.<br />
  A statically prerendered Nuxt 4 site, deployed on Vercel.</p>

  <p>
    <a href="https://www.suhailsubair.online"><strong>www.suhailsubair.online</strong></a>
  </p>

  <p>
    <img alt="Nuxt 4" src="https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt&logoColor=white" />
    <img alt="Vue 3" src="https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&logoColor=white" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white" />
    <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" />
    <img alt="Deployed on Vercel" src="https://img.shields.io/badge/Vercel-static-000000?logo=vercel&logoColor=white" />
  </p>
</div>

<p align="center">
  <img src="public/og-2.jpg" alt="Preview of the portfolio home page" width="720" />
</p>

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Updating content](#updating-content)
- [Design and motion](#design-and-motion)
- [Deployment](#deployment)

## Features

- **Fully static.** Every route is prerendered at build time; there is no server at runtime.
- **One content source.** All copy lives in typed TypeScript files under `shared/content/`.
- **Case studies** at `/work/[slug]`, generated from the experience and project data.
- **Writing** at `/writing`: Markdown posts compiled to HTML at build time, so no parser ships to the browser.
- **Generated feeds:** `sitemap.xml`, `feed.xml` (RSS) and `llms.txt`, all prerendered.
- **SEO:** canonical URLs, Open Graph and JSON-LD structured data on every page.
- **Accessible motion:** scroll effects fall back to a static layout under `prefers-reduced-motion`.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | [Nuxt 4](https://nuxt.com), Vue 3, Vue Router |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 with design tokens in `@theme` |
| Motion | GSAP + ScrollTrigger, Lenis smooth scroll |
| Content | TypeScript data files, Markdown via `marked` |
| Fonts | `@nuxt/fonts`: Archivo, Instrument Sans, Geist Mono |
| Quality | ESLint (`@nuxt/eslint`), `vue-tsc` |
| Hosting | Vercel (static output) |

## Getting started

**Requirements:** Node.js `^22.19`, `^24.11` or `>=26`.

```bash
git clone https://github.com/Suhailsubair007/suhail-webfolio.git
cd suhail-webfolio
cp .env.example .env   # optional: set the canonical site URL
npm install            # also runs `nuxt prepare`
npm run dev            # http://localhost:3000
```

### Environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `NUXT_PUBLIC_SITE_URL` | `https://www.suhailsubair.online` | Canonical origin for canonical links, `og:url`, JSON-LD, the sitemap and the feed. Set it per environment so preview deploys don't claim the production URL. |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server with hot reload |
| `npm run generate` | Prerender the static site to `.output/public` |
| `npm run preview` | Serve the built output locally |
| `npm run build` | Nuxt production build (not used for deployment) |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint and fix what it can |
| `npm run typecheck` | Type-check the whole project with `vue-tsc` |

## Project structure

```text
.
├── app/
│   ├── assets/css/        main.css (design tokens), motion.css (reveal and reduced motion)
│   ├── components/
│   │   ├── case/          Case-study layout
│   │   ├── layout/        Site header and footer
│   │   ├── sections/      One component per home-page section
│   │   └── ui/            Small shared components
│   ├── composables/       useGsap, useStackedSheets, useScrollSpy, usePageSeo
│   ├── pages/             index, work/[slug], writing/index, writing/[slug]
│   ├── plugins/           Reveal directive, Lenis smooth scroll
│   └── utils/             JSON-LD schema and scroll helpers
├── content/posts/         Blog posts as Markdown
├── public/                Icons, images, résumé, OG image, robots.txt
├── server/routes/         sitemap.xml, feed.xml, llms.txt
├── shared/
│   ├── content/           All site content: the single source of truth
│   └── types/             Domain types (auto-imported)
├── nuxt.config.ts         Rendering, prerender routes, fonts, Markdown plugin
└── vercel.json            Build settings, security and cache headers
```

Content lives in `shared/` rather than `app/` because both the Vue app and the
Nitro server routes import it, and server code cannot resolve the `~/` app alias.

## Updating content

Everything on the site comes from `shared/content/`. Edit a file and the UI
follows; no component changes are needed.

| File | Holds |
| --- | --- |
| `profile.ts` | Name, role, tagline, about copy, socials, contact |
| `experience.ts` | Roles, highlights and tech |
| `work.ts` | Products built within a role |
| `case-stories.ts`, `case-study-detail.ts` | Case-study narrative and SEO copy |
| `skills.ts` | Toolkit and top skills |
| `credentials.ts` | Education and achievements |
| `posts.ts` | Writing index (metadata for each post) |
| `site.ts` | Site title, language and navigation |

`shared/content/index.ts` derives the case studies from the experience data, so
the pages, nav links and sitemap always stay in sync.

### Adding a post

1. Write the post as `content/posts/<slug>.md`.
2. Add an entry with the same `slug` to `shared/content/posts.ts`.

The post then appears on `/writing` and in the sitemap, the RSS feed and `llms.txt`.

> **Content rule:** every claim on the site must trace back to the résumé.
> Don't add a metric, link or technology that isn't real.

## Design and motion

**Tokens.** Colours, type and spacing are defined once in
`app/assets/css/main.css` under `@theme`. Tailwind 4 emits them as CSS custom
properties and generates matching utilities, such as `bg-surface`, `text-fg`,
`text-fg-muted`, `border-line` and `text-accent`. Type sizes are fluid via `clamp()`.

**Motion.** Section reveals use one shared `IntersectionObserver`, bootstrapped
inline in the HTML so content shows even before the app bundle loads. Scroll
effects use GSAP ScrollTrigger, and Lenis smooths wheel scrolling on pointer
devices only; touch screens keep native scrolling.

Content can never be left hidden:

1. The hidden state only applies when scripting is enabled and the visitor
   has not asked for reduced motion.
2. A failsafe timer in the reveal plugin shows anything still hidden.
3. A `prefers-reduced-motion: reduce` block forces everything visible, and
   GSAP setup is skipped entirely.

## Deployment

The site deploys to Vercel as static files. Settings come from `vercel.json`:

| Setting | Value |
| --- | --- |
| Framework | `nuxtjs` |
| Install command | `npm ci` |
| Build command | `npm run generate` |
| Output directory | `.output/public` (auto-detected) |
| Environment | `NUXT_PUBLIC_SITE_URL` |

Notes:

- `nitro.preset` is intentionally not set. Vercel picks `vercel-static` itself,
  and pinning a preset breaks local `nuxt generate`.
- Security and cache headers are set in `vercel.json`. With static output there
  is no server, so Nuxt `routeRules.headers` would never apply.
- `public/sw.js` is a self-unregistering service worker that clears a stale
  registration left by an earlier site on this domain. It can be removed once
  no visitors still hold that registration.

## License

© Suhail Subair. All rights reserved. The code is public for reference; the
content, résumé and images may not be reused without permission.
