# Portfolio v1

Objective: Build the Astro static portfolio website described in `prd-portfolio-bau.md` (dark default, bilingual EN/ES, PumpGuard case study, GitHub Pages).
Branch: `feat/portfolio-v1`
Delivery strategy: `single-pr`
Test runner: `npm run check` (`astro check`) and `npm run build` (`astro build`)

## Specs

- S1. Scaffold an Astro static project (`output: 'static'`) at repo root with npm scripts (`dev`, `build`, `preview`, `check`), TypeScript/`astro check` support, `.gitignore`, and pinned Node version (`.nvmrc` + `engines`).
- S2. Implement site structure from the PRD: content collections for `projects` with typed schema; layouts/components (`BaseLayout`, `SeoHead`/SEO head, `CaseStudyLayout`, `ProjectCard`, `MetricBlock`, language switcher, nav/footer); i18n UI strings and locale/path helpers.
- S3. Dark theme default with the PRD palette/tokens (bg `#0B0D10/#111318`, surface `#171A20`, text `#F2F5F7`, muted `#A7B0B8`, accent `#7DD3E0`, border `#2A2F36`), editorial+technical typography, visible focus states, and `prefers-reduced-motion` support.
- S4. English pages at `/`, `/work`, `/work/[slug]`, `/archive`, `/about`, `/contact`, and `404` with the PRD content/sections: hero, featured PumpGuard (A-01), archive preview, capabilities/credibility, case-study template, compact archive, about, contact CTA.
- S5. Spanish pages under `/es/` with equivalent routes/content and bilingual PumpGuard project content (one file per locale, same slug). Language switcher preserves current page when possible.
- S6. SEO/static assets: per-page title/description, canonical, `hreflang` (`en`, `es`, `x-default`), OG/Twitter metadata, sitemap integration, `robots.txt`, favicon/default OG image, and `404`.
- S7. PumpGuard case study published with real PRD metrics/content, real dashboard screenshots under `public/images/projects/pumpguard/`, a gallery section, and public repo/demo links (`https://github.com/Bau-sua/pumpguard`, `https://pumpguard.streamlit.app/`).
- S8. GitHub Actions workflow for GitHub Pages deploy (`checkout`, setup Node, install, `astro check`, `astro build`, upload artifact, deploy). Site config uses `https://bau-sua.github.io`.
- S9. Quality gates: `astro check` and `astro build` pass; keyboard/focus accessibility basics; responsive layout; no broken internal navigation.

## Tasks

- T1 | S1,S2,S3 | route: inline | status: done | commit: pending
  Scaffold Astro project, config, design tokens/global styles, i18n helpers, content schema, base layouts/components.
- T2 | S4,S7 | route: inline | status: done | commit: pending
  Implement English pages, PumpGuard EN content, and placeholder project assets.
- T3 | S5,S6 | route: inline | status: done | commit: pending
  Implement Spanish pages/content, language switcher behavior, SEO files, and 404.
- T4 | S8,S9 | route: inline | status: done | commit: pending
  Add GitHub Pages workflow, run checks/build, fix issues, and record verification.
- T5 | S7 | route: inline | status: done | commit: pending
  Replace PumpGuard placeholder visual with real dashboard screenshots, add a bilingual gallery section (schema + case layout), and wire the public repo/demo links.

## Log

- L1 (2026-12-09) User request (verbatim): "buenas, vamos a crear lo que dice el prd"
- L2 (2026-12-09) Follow-up confirmation (verbatim): "dale para delante querido"
- L3 (2026-12-09) Defaults accepted by user confirmation: mailto CTA (`devbautistasuarez@gmail.com`), no Calendly/CV for v1, PumpGuard visuals as placeholders pending real assets, PumpGuard public repo URL pending, fonts chosen as Space Grotesk (display/body) + IBM Plex Mono (metadata). Existing working-tree deletions (old README/images) left unstaged; only portfolio files will be committed.
- L4 (2026-12-09) Verification: `npm run check` passed (0 errors, 0 warnings, 0 hints, 23 files). `npm run build` passed (13 pages built, sitemap generated). Fixes applied during verification: removed UTF-8 BOM from generated files; fixed extra brace in archive pages; fixed ES page import depth; fixed content collection duplicate-id collision by using locale-prefixed generated IDs; added explicit ES heading id for limits section to match TOC.
- L5 (2026-12-13) User request (verbatim): "Bueno agregue un padding-top de 4px en .nav-actions o sea en @src/layouts/BaseLayout.astro \n\ncreo que tenemos que quitar la seccion de principios de trabajo, no creo que sume nada.\nSobre stack y capacidades saca del general LightGBM, Altair." Applied: `.nav-actions` padding-top 4px; removed Working principles / Principios de trabajo from both About pages; removed LightGBM and Altair from general stack lists (kept in PumpGuard case study).
- L6 (2026-12-13) User request (verbatim): "che tengo en D:\\Bau\\temp\\docs las imagenes que me pediste de de PumpGuard.\nLos links del mismo projecto: \nhttps://github.com/Bau-sua/pumpguard\nhttps://pumpguard.streamlit.app/" Applied: copied the four 2880x1900 dashboard screenshots into `public/images/projects/pumpguard/` (priority, fleet, asset, degradation) and removed the placeholder `cover.svg`; cover now uses `dashboard-priority.png`; added a `gallery` array to the content schema and a bilingual gallery section in `CaseStudyLayout`; wired GitHub and demo links; softened the ProjectCard image filter so real screenshots stay legible. Verification: `npm run check` passed (0 errors/warnings/hints) and `npm run build` passed (13 pages); built ES HTML confirmed both links, all four images, the `Galeria` label, and no pending-links note.
- L7 (2026-12-13) User request (verbatim): "el link de calendly es este https://calendly.com/devbautistasuarez/30min". Applied: added `src/config.ts` with `CONTACT.email` and `CONTACT.calendly` as the single source; hero CTA on both home pages and the contact page primary CTA now open Calendly in a new tab; email stays as the direct mailto option (contact secondary button, email link, home contact button, footer). Removed the "Calendar link coming soon" / "Link de agenda proximamente" notes. Verification: `npm run check` passed (24 files) and `npm run build` passed (13 pages); built HTML confirms the Calendly URL on both homes and both contact pages, and no "coming soon" text remains.
- L8 (2026-12-13) User request (verbatim): "en @src/pages/index.astro esta esta frase con un error tipografico Letâ€™s turn messy data into a clear decision". Applied: replaced the corrupted apostrophe with a plain ASCII apostrophe ("Let's turn messy data into a clear decision."); removed the UTF-8 BOM from `src/pages/index.astro`, `src/content.config.ts`, and `odd/tasks/portfolio-v1.md`. A repo-wide scan found no further mojibake or BOMs in source text files. Verification: `npm run check` 0 errors/warnings/hints and `npm run build` 13 pages.
- L9 (2026-12-13) User confirmed (verbatim): "Bien, ya revise todo el copy, ya deberia estar todo bien, vamos a modificar el readme que va a aparecer para el profile de github, osea qye vaya de la mano con lo que es el portfolio". Applied: rewrote `README.md` for the profile repo (`origin` is `github.com/Bau-sua/Bau-sua`) to match the site: Data Scientist & Backend Developer positioning, portfolio/ES-site/Calendly/email links, PumpGuard A-01 summary with real metrics and code/demo/case-study links, stack, background, socials, and local dev commands. The pre-existing staged deletion of README.md was left untouched in the index; the new file must be `git add`-ed when committing.
