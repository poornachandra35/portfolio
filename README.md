# Poornachandra S K — Portfolio

Personal portfolio for **Poornachandra S K**, Java Developer at Tata Consultancy Services, working with
Spring Boot, microservices and Spring AI.

Live site: <https://poornachandra35.github.io/portfolio/>

## Stack

- **Vite** — build tool only (bundles CSS/JS, applies the GitHub Pages base path)
- **Vanilla JavaScript** — no framework, no runtime dependencies
- **Hand-written CSS** — design tokens, one file per section
- **Static, data-driven sections** — expanded at build time into real HTML (good for SEO and no-JS visitors)

## Commands

```bash
npm install       # install dev dependencies (Vite, sharp)
npm run dev       # local dev server at http://127.0.0.1:5173
npm run build     # production build, published to the repository root
npm run preview   # build, then serve the published site at http://127.0.0.1:4173/portfolio/
npm run assets    # regenerate optimised images in public/assets/img
```

## How publishing works

GitHub Pages serves this repository from the root of `main`, so `npm run build` writes the finished site into
the repository root:

```
index.html                 generated — do not edit (source: site/index.html)
assets/index-*.css, .js    generated bundles
assets/img, resume, …      copied from public/
favicon.ico, favicon.svg, robots.txt, sitemap.xml, google….html
documentation/             auction platform docs (kept at the root, not duplicated)
```

`dist/` is only an intermediate build folder and is git-ignored. **Commit the generated root files whenever
you change content or styles**, otherwise the deployed site will not reflect the change.

## Structure

```
site/                      Vite project root
  index.html               document shell: <head>, SEO metadata, section markers
  build/section-plugin.mjs expands <!-- include:section --> markers at build/dev time
  src/
    data/                  all portfolio content (edit these files)
      profile.js           name, role, contact links, about copy, navigation
      experience.js        TCS, Capgemini, Softmusk
      skills.js            skill groups
      projects.js          projects, filters and highlight metrics
      education.js         degrees and achievements
      certifications.js    certificates with verification links
    sections/              one module per page section; receives data, returns HTML
    components/            shared section heading and icon set
    js/
      main.js              entry point
      modules/             navigation, scroll reveal, typewriter, project filters
    styles/                tokens, base, layout and per-section stylesheets
public/                    copied as-is into the build
  assets/img/              optimised portrait + social preview
  assets/resume/           downloadable résumé PDF
  assets/certificates/     certificate PDFs
  favicon.svg / .ico, robots.txt, sitemap.xml, google…html
assets-src/                original artwork resized by npm run assets
scripts/
  publish-build.mjs        copies dist/ to the repository root
  static-preview.mjs       dependency-free server for checking the published site
  optimize-images.mjs      generates the optimised WebP portrait and social image
```

## Editing content

Everything a visitor reads lives in `site/src/data/`. Change a file, run `npm run build`, and commit both the
source change and the regenerated root files. Section wording (headings and ledes) lives in
`site/src/sections/*.js`.

## Deployment

`main` → **Settings → Pages** is configured for *Deploy from a branch: main / (root)*, which is why the build
output is committed. Pushing to `main` publishes the site.

If you later prefer a build pipeline instead of committed output, switch Pages to **GitHub Actions** and
re-add a workflow that builds `npm ci && npm run build` and uploads `dist/`.

## SEO notes

- The Google Search Console verification meta tag is in `site/index.html` and must not be modified.
- `public/google1560b13323a9ec2a.html` is kept for the HTML-file verification method.
- Canonical URL, Open Graph, Twitter Card and `Person` JSON-LD are in `site/index.html`.
- `public/sitemap.xml` and `public/robots.txt` are served from the site root.
