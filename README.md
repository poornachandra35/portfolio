# Poornachandra S K — Portfolio

Personal portfolio for **Poornachandra S K**, Java Developer at Tata Consultancy Services, working with
Spring Boot, microservices and Spring AI.

Live site: <https://poornachandra35.github.io/portfolio/>

## Stack

- **Vite** — build tool only (bundles CSS/JS, configures the GitHub Pages base path)
- **Vanilla JavaScript** — no framework, no runtime dependencies
- **Hand-written CSS** — design tokens, one file per section
- **Static, data-driven sections** — expanded at build time into real HTML (good for SEO and no-JS visitors)

## Commands

```bash
npm install       # install dev dependencies (Vite, sharp)
npm run dev       # local dev server at http://127.0.0.1:5173
npm run build     # production build into dist/
npm run preview   # build, then serve dist/ at http://127.0.0.1:4173/portfolio/
npm run assets    # regenerate optimised images in public/assets/img
```

## Structure

```
index.html               document shell: <head>, SEO metadata, section markers
build/
  section-plugin.mjs     expands <!-- include:section --> markers at build/dev time
src/
  data/                  all portfolio content (edit these files)
    profile.js           name, role, contact links, about copy, navigation
    experience.js        TCS, Capgemini, Softmusk
    skills.js            skill groups
    projects.js          projects, filters and highlight metrics
    education.js         degrees and achievements
    certifications.js    certificates with verification links
  sections/              one module per page section; receives data, returns HTML
  components/            reusable section heading and icon set
  js/
    main.js              entry point
    modules/             navigation, scroll reveal, typewriter, project filters
  styles/                tokens, base, layout and per-section stylesheets
public/                  copied as-is into dist/
  assets/img/            optimised portrait + social preview
  assets/resume/         downloadable résumé PDF
  assets/certificates/   certificate PDFs
  documentation/         auction platform technical documentation
  favicon.svg / .ico, robots.txt, sitemap.xml, google…html
assets-src/              original artwork resized by npm run assets
scripts/
  optimize-images.mjs    generates the optimised WebP portrait and social image
  static-preview.mjs     dependency-free server for checking dist/ locally
```

## Editing content

Everything a visitor reads lives in `src/data/`. Change a file, and the page rebuilds with it — no markup
editing required. Section wording (headings and ledes) lives in `src/sections/*.js`.

## Deployment

The site is built for a GitHub Pages project site, so Vite uses `base: '/portfolio/'`.

`.github/workflows/deploy.yml` builds on every push to `main` and publishes `dist/` with GitHub's official
Pages actions. One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

If you prefer deploying a branch folder instead, run `npm run build` and publish `dist/` (for example from a
`gh-pages` branch); the asset paths already include `/portfolio/`.

## SEO notes

- The Google Search Console verification meta tag is in `index.html` and must not be modified.
- `public/google1560b13323a9ec2a.html` is kept for the HTML-file verification method.
- Canonical URL, Open Graph, Twitter Card and `Person` JSON-LD are in `index.html`.
- `public/sitemap.xml` and `public/robots.txt` are served from the site root.

