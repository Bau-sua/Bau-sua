---
title: PRD - Bau Suarez Data Science Portfolio
date: '2026-12-09'
status: draft
tags:
  - portfolio
  - prd
  - data-science
  - web
  - pumpguard
  - i18n
  - astro
source_reference: 'https://signal-a.studio/'
---

# PRD - Data Science Portfolio (Signal-A inspired)

## 1. Summary

Build a personal portfolio website for **Bautista Suarez** oriented to **Data Science / AI Engineering**, inspired by the structure and feel of `signal-a.studio`, with a **dark theme as default** (inverted vs. the reference's light feel).

The site should feel like a small, high-craft portfolio: editorial typography, strong hierarchy, minimal navigation, project-first storytelling, and a clear contact CTA.

v1 launches with **1 published case study** (PumpGuard) and a structure that scales as more projects are added.

## 2. Reference analysis (Signal-A)

Observed on 2026-12-09 (home, archive, about, contact):

- **Positioning:** "Award-winning interface & experience Design studio..." clear niche + credibility.
- **Navigation:** minimal: Home, Case Studies, Archive, About, Contact. Social links (Instagram/Behance). CTA: "Schedule a Discovery call".
- **Hero (home):** strong brand mark/name, location/time micro-details (Warsaw/Berlin, CET), short value statement:
  - "Purpose-led Craftmanship Tailored to connect with your audience."
  - "Build for the lasting impact."
  - Showreel block.
- **Work presentation:** indexed case studies (A-1..A-6) with project name, client/role, notable recognitions, and scope (Art Direction/Web Design/Web Development/Product Design). Featured cases + archive.
- **Archive:** compact index of projects with number, name, scope, short description, category/industry.
- **About:** studio statement, process/values, recognitions/awards, services/capabilities, team/location (implied).
- **Contact:** scheduling/CTA oriented.
- **Visual/interaction style:** large typographic hero, grid/layout discipline, monochrome base, generous whitespace, subtle motion/marquee/hover reveals, editorial case-study indexing.
- **Footer:** location, privacy policy, schedule call, short descriptor, nav links.

### What to adapt (not copy)

- Keep: indexed projects (A-01), strong hero typography, minimal nav, case-study + archive split, metadata labels, CTA footer.
- Change: studio voice -> personal DS/AI engineer voice; light -> dark default; design awards -> technical evidence/metrics; showreel -> project/demo visual.
- Avoid: copying copy/layout literally; fake awards/recognitions.

## 3. Goals

- Present Bautista as a credible **Data Scientist & Backend Developer** for freelance and job opportunities.
- Showcase projects with enough depth to prove thinking: problem, data, approach, results, impact.
- Make it easy to contact / schedule a call.
- Launch fast with **1 project** and a repeatable template for future projects.
- Keep the site fast, accessible, and easy to maintain.

## 4. Non-goals (v1)

- Blog/CMS-heavy publishing workflow.
- Complex backend / server-side app features.
- Dark/light toggle required at launch (dark is default; toggle optional later).
- CMS/admin panel (content lives in repo).

## 5. Target audience

- Hiring managers / recruiters for Data Science / ML / AI roles.
- Startup founders or teams needing data/automation/AI help.
- Technical peers reviewing portfolio depth.

Primary CTA: **Contact / Schedule a call**.
Secondary CTA: **View case study / GitHub**.

## 6. Positioning & messaging (Data Science)

### Core positioning
Bautista Suarez - Data Scientist & Backend Developer building end-to-end data products that turn raw data into decisions.

### Confirmed identity / links
- **Display name:** Bautista Suarez
- **Location:** Argentina (Buenos Aires / GMT-3 as UI detail)
- **Age:** 28 (optional for About; not required on hero)
- **Profile:** Self-taught. Background in backend (3 years), data analysis (1 year), and AI engineering (1 year); now focused on Data Science.
- **GitHub:** https://github.com/Bau-sua
- **LinkedIn:** https://www.linkedin.com/in/bautistasuarez/
- **X:** https://x.com/baudev_
- **Email:** devbautistasuarez@gmail.com (confirm before publishing)
- **Upwork:** https://www.upwork.com/freelancers/~0130f4690f639ab2c7?mp_source=share (optional)
- **Scheduler:** TBD (Calendly/Cal.com) - pending

### Hero value statement (draft)
- "Data work built for decisions."
- "From raw signals to measurable impact."
- Supporting line: "I build end-to-end data products - from analysis and predictive models to decision-ready dashboards."

### Bio (site copy - English, primary)

**Headline:** Data Scientist & Backend Developer

**Short bio (hero/about card, ~35 words):**
Bautista Suarez is a self-taught Data Scientist and Backend Developer based in Argentina. He builds end-to-end data productsÔÇöfrom raw data to predictive models and decision-ready dashboards.

**About bio (longer, ~80 words):**
I'm Bautista Suarez, a self-taught Data Scientist and Backend Developer based in Argentina. My background in backend engineering, data analysis, and AI engineering shaped how I work: I care about clean pipelines, honest evaluation, and solutions that actually support decisions. I'm focused on data scienceÔÇöturning messy data into clear insights, predictive systems, and useful tools. I mainly work with Python, SQL, and modern ML/AI tooling.

### Bio (site copy - Spanish, /es)

**Titular:** Cient├¡fico de Datos y Desarrollador Backend

**Bio corta (hero/tarjeta about, ~35 palabras):**
Bautista Suarez es un cient├¡fico de datos y desarrollador backend autodidacta, basado en Argentina. Construye productos de datos de punta a punta: desde datos crudos hasta modelos predictivos y dashboards para tomar decisiones.

**Bio larga (about, ~80 palabras):**
Soy Bautista Suarez, cient├¡fico de datos y desarrollador backend autodidacta, radicado en Argentina. Mi base en ingenier├¡a backend, an├ílisis de datos e ingenier├¡a de IA define c├│mo trabajo: me importan los pipelines limpios, la evaluaci├│n honesta y las soluciones que realmente ayudan a decidir. Estoy enfocado en ciencia de datos: convertir datos desordenados en insights claros, sistemas predictivos y herramientas ├║tiles. Trabajo principalmente con Python, SQL y tooling moderno de ML/IA.

> Note: bios replace previous mixed positioning ("AI Engineer" / "Python dev | AI enginner") to reflect the Data Science focus. Verify years/claims before publishing.

### Tone
- Precise, technical but readable.
- Evidence-oriented (metrics, constraints, tradeoffs).
- No hype; show method and impact.

## 7. Information architecture / Sitemap (bilingual)

**Default language: English (root). Spanish under `/es/`.**

- `/` - Home (EN, default)
- `/work` - Case studies index (EN)
- `/archive` - All projects/experiments index (EN)
- `/work/[slug]` - Case study detail (EN)
- `/about` - About (EN)
- `/contact` - Contact (EN)
- `/es/` - Home (ES)
- `/es/work` - Case studies index (ES)
- `/es/archive` - Archive (ES)
- `/es/work/[slug]` - Case study detail (ES)
- `/es/about` - About (ES)
- `/es/contact` - Contact (ES)
- `/privacy` (optional, simple; can be EN-only or bilingual)

Navigation (desktop): Home, Case Studies, Archive, About, Contact + language switcher (EN/ES).
Mobile: same + social links.

**i18n rules:**
- Root `/` is English (primary). No forced redirect; `/es/` is the Spanish version.
- Language switcher in nav/footer preserves current page when possible (`/work/pumpguard` <-> `/es/work/pumpguard`).
- Set `<html lang="en">` / `<html lang="es">`, `hreflang` alternates, and canonical URLs per page.
- Project slugs can stay the same across languages; content is translated.

## 8. Page requirements

### 8.1 Home
- **Nav + brand:** "Bautista Suarez" / "Bau" wordmark; minimal menu.
- **Hero:**
  - Name/role: Bautista Suarez - Data Scientist & Backend Developer.
  - Location/time micro-detail (optional): Argentina / GMT-3.
  - Value statement (adapted from reference).
  - Primary CTA: "Schedule a call" / "Let's talk".
  - Secondary CTA: "View work".
- **Featured case study:** PumpGuard (A-01) with cover visual, short problem statement, key result metric, tags.
- **Selected work / archive preview:** list of projects (starts with 1; scales naturally).
- **Capabilities / what I do:** 3-4 items (Data Analysis, Predictive Modeling, AI Agents/Automation, Data Apps/APIs).
- **Credibility strip:** stack/tools (Python, SQL, Pandas, scikit-learn, LightGBM, Streamlit, LangGraph/CrewAI, FastAPI) + experience highlights.
- **Footer CTA:** short closing line + contact/schedule link + socials (GitHub, LinkedIn, X, email).

### 8.2 Case Studies index
- Indexed list (A-01 style) with: name, domain, year, scope, 1-line outcome.
- Filter optional later (by type: Analysis / ML / AI Agent / Automation).

### 8.3 Case study detail (template)
Must work with 1 project now and more later.
- **Header:** project name, one-line summary, year, role, stack, links (GitHub/demo).
- **Context / problem:** business question and constraints.
- **Data:** sources, size, key fields, data quality issues.
- **Approach:** method, pipeline, models/tools, why chosen.
- **Results:** metrics, visuals, business impact (quantified when possible).
- **Learnings / tradeoffs:** honest limits.
- **Gallery:** charts, screenshots, architecture diagram.
- **Next project / contact CTA.**

### 8.4 Archive
- Compact rows: index, project, type, stack, year, status/link.
- Includes experiments/smaller projects, not only flagship case studies.

### 8.5 About
- Short bio aligned with positioning (DS focus, backend as strength).
- Experience summary (3y backend, 1y data analysis, 1y AI engineering) - verify before publishing.
- Working principles: clarity, reproducibility, business impact, clean delivery.
- Stack/capabilities.
- Photo/avatar optional.

### 8.6 Contact
- Email + social links.
- Scheduling link (Calendly/Cal.com) or mailto CTA.
- Simple contact form optional (mailto/Formspree in v1).

## 9. Content model (for scaling)

Each project stored as structured content (Markdown/MDX/JSON). Bilingual content uses separate files per locale with the same slug.

```yaml
slug: pumpguard
index: "A-01"
title: "PumpGuard"
tagline: "Predict which oil pumps will fail in the next 7 days"
category: "Predictive Maintenance / Machine Learning"
year: 2026
status: "published"
featured: true
client: "Personal portfolio project"
role: "Data Scientist / ML Engineer"
stack: ["Python", "pandas", "scikit-learn", "LightGBM", "Streamlit", "Altair", "pytest"]
links:
  github: ""
  demo: ""
cover: "/images/projects/pumpguard/cover.png"
metrics:
  - label: "PR-AUC (LightGBM)"
    value: "0.657"
  - label: "Baseline PR-AUC (calendar)"
    value: "0.096"
  - label: "Recall@5"
    value: "0.875"
problem: ""
data: ""
approach: ""
results: ""
learnings: ""
gallery: []
```

Adding a project = add one content file per locale + assets.

## 10. Visual direction (dark default)

Inspired by Signal-A, inverted to dark.

- **Theme:** dark default.
  - Background: charcoal `#111318` / near-black `#0B0D10` (not pure #000)
  - Surface/cards: `#171A20`
  - Primary text: off-white `#F2F5F7`
  - Secondary text: muted gray `#A7B0B8`
  - **Accent (selected): soft cyan `#7DD3E0`** (hover/links/metrics/highlights). Use sparingly.
  - Borders/dividers: `#2A2F36`
- **Typography:** editorial + technical. Large display headings (condensed/grotesk feel), clean body sans, mono for metadata/indexes/tags (A-01, stack, year).
- **Layout:** generous spacing, grid-based, strong alignment, intentional asymmetry.
- **Motion:** subtle and purposeful - hover reveals, scroll cues, section transitions. Respect `prefers-reduced-motion`.
- **Imagery:** project covers, charts, architecture diagrams; consistent dark treatment. No generic stock photos.
- **Signature elements:** indexed project numbers (A-01), metadata labels (Scope/Stack/Year/Outcome), big typographic hero, minimal nav, strong CTA footer.

## 11. Components (v1)

- `BaseLayout` (html shell, lang, meta, nav/footer slot)
- `SeoHead` (title/description/canonical/OG/hreflang)
- Header/nav (desktop + mobile drawer)
- `LanguageSwitcher` (EN/ES, preserves current page)
- Hero
- `ProjectCard` (featured + list row)
- `CaseStudyLayout` / case study section blocks (problem/data/approach/results)
- `MetricBlock`
- Tech/stack pill list
- Alert/risk badge (for PumpGuard visuals)
- CTA banner/footer
- Social links

## 12. Technical implementation spec (Astro)

### 12.1 Hosting constraint (GitHub Pages)
GitHub Pages is a **static site hosting service**: it serves HTML/CSS/JS files (and can run a build step to produce them). It does **not** run a server/runtime (no SSR, no backend, no databases on Pages). This is fine for this portfolio: static pages + client-side JS + external services (Calendly/Formspree) cover the needs.

Reference: GitHub Docs, "What is GitHub Pages?" - static site hosting service that takes HTML/CSS/JS files, optionally runs a build process, and publishes a website.

### 12.2 Stack decision (closed)
- **Astro, static output** (`output: 'static'`, default). No SSR.
- **Site URL:** `https://bau-sua.github.io` (user site).
- **Build output:** `dist/`.
- **Node version:** pin via `.nvmrc` / `engines` (LTS).
- **Package manager:** npm (or pnpm) - pick one and lockfile it.
- **Integrations (minimal):** sitemap; Tailwind optional (only if it speeds implementation; plain CSS tokens also valid).

### 12.3 Repo structure (proposed)
```text
src/
  pages/
    index.astro
    work/index.astro
    work/[slug].astro
    archive.astro
    about.astro
    contact.astro
    404.astro
    es/
      index.astro
      work/index.astro
      work/[slug].astro
      archive.astro
      about.astro
      contact.astro
  content/
    projects/
      en/
        pumpguard.md
      es/
        pumpguard.md
    config.ts            # content collections schema
  components/
  layouts/
    BaseLayout.astro
    CaseStudyLayout.astro
  styles/
    tokens.css
    global.css
  i18n/
    ui.ts                # UI strings
    utils.ts             # locale/path helpers
public/
  images/projects/pumpguard/
  favicon.svg
  og-default.png
  robots.txt
```

### 12.4 Content collections (typed)
Define a `projects` collection with Zod schema. Required fields:
- `slug`, `index` (`A-01`), `title`, `tagline`, `category`, `year`, `status` (`draft|published`), `featured` (bool)
- `client`, `role`, `stack[]`, `links` (`github?`, `demo?`, `notebook?`)
- `cover`, `gallery[]` (`src`, `alt`, `caption?`)
- `metrics[]` (`label`, `value`, `note?`)
- `seo` (`title?`, `description?`, `ogImage?`)

Body/sections: problem, data, approach, results, learnings/limits, next steps (structured headings in MD/MDX). Rule: one file per locale, same `slug`.

### 12.5 i18n implementation
- EN default at `/`; ES at `/es/` (no forced redirect).
- UI strings in `src/i18n/ui.ts` (`en`, `es`).
- Route helper maps equivalent pages/locales and preserves current path in switcher.
- `SeoHead` outputs: `<html lang>`, canonical, `hreflang` (`en`, `es`, `x-default` -> EN), OG/Twitter meta.
- Same project slug across locales (`/work/pumpguard` <-> `/es/work/pumpguard`).
- Date/number formatting by locale when displayed.

### 12.6 Design tokens & layout/components
- **Tokens (CSS variables):** bg/surface/text/muted/accent/border, radius, spacing scale, type scale, shadows (minimal), focus ring.
- **Dark default palette:** bg `#0B0D10/#111318`, surface `#171A20`, text `#F2F5F7`, muted `#A7B0B8`, accent `#7DD3E0`, border `#2A2F36`.
- **Type:** define final display/body/mono fonts before build (open detail).
- **States:** hover, focus-visible, active, disabled; visible focus ring (AA).
- **Core layouts/components:** `BaseLayout`, `SeoHead`, `CaseStudyLayout`, `ProjectCard`, `MetricBlock`, `LanguageSwitcher`, nav/footer.

### 12.7 SEO / static files
- `sitemap.xml` (Astro sitemap integration).
- `robots.txt`.
- `404.astro` (clear back-home link; EN/ES aware or neutral).
- Default OG image + per-project OG override.
- Favicon + social preview assets.
- Per-page title/description (EN/ES).

### 12.8 Deploy / CI
- Repo: `Bau-sua.github.io` (user site).
- GitHub Actions workflow: checkout -> setup Node (pinned) -> install -> `astro check` -> `astro build` -> upload Pages artifact -> deploy.
- GitHub Pages source: **GitHub Actions**.
- Branch: `main` (or chosen default) triggers deploy.

### 12.9 Asset conventions
- Path: `public/images/projects/<slug>/...`.
- Formats: WebP/AVIF/SVG preferred; PNG only when needed.
- Naming: `cover.webp`, `dashboard-priority-list.webp`, `pipeline.svg`, etc.
- Provide width/height to avoid CLS; lazy-load non-hero images.
- Alt text required for every image/chart (EN/ES). No decorative screenshots without context.

### 12.10 Quality / Definition of Done
- `astro check` passes; build passes.
- Lint/format (Prettier + ESLint/Astro plugin) clean.
- No broken internal links (optional automated check).
- Lighthouse >= 90 (Perf/Access/Best Practices/SEO) on home + case study.
- Contrast AA on dark theme; keyboard nav + visible focus.
- `prefers-reduced-motion` respected.
- Bilingual parity: every published page exists in EN and ES; switcher works.
- Project publish gate: section 16 checklist complete.

### 12.11 Open details to define
- Final display/body/mono fonts.
- Real CTA target (mailto and/or Cal.com URL).
- Downloadable CV PDF (yes/no, EN/ES).
- Final SEO copy for home/about/contact (EN/ES).
- Confirm public PumpGuard repo URL.

## 13. SEO & accessibility

- Semantic HTML, one H1 per page, logical heading order.
- Meta title/description per page; OG image.
- `lang` attribute per locale (`en`, `es`), `hreflang` alternates, canonical per page.
- Alt text for images/charts; captions for key visuals.
- Keyboard navigable, visible focus states.
- Color contrast compliant on dark theme (WCAG AA).
- Fast load: optimized images, minimal JS.
- Schema.org Person/CreativeWork basics where appropriate.

## 14. Performance targets

- Lighthouse Performance/Accessibility/Best Practices/SEO >= 90.
- LCP < 2.5s on mobile.
- No layout shift from fonts/images.

## 15. Project #1 (real content) - PumpGuard

Source: `D:\Bau\est` (README, docs/recorrido_portafolio.md, petroleo_prediccion_de_fallas.md).

### One-line
Predict which oil-field pumps are at risk of failing in the next 7 days, so maintenance can prioritize interventions.

### Business problem
Maintenance teams face two costly errors: intervening too late (breakdown, downtime, urgency) or too early (wasted work on healthy equipment). The goal is a risk-ranked priority list, not a "magic" failure oracle.

### Data
- Synthetic but engineered dataset (real failure data is scarce/confidential; public datasets lack asset context).
- Generated from a latent degradation model (not random labels): 60 assets, 12 months, hourly telemetry (~525,600 sensor rows).
- Tables: `dim_equipment`, `fact_sensor_readings`, `fact_maintenance_events`, `fact_failures` (+ ground truth used only for analysis).
- Sensors: temperature, vibration, pressure, motor current, flow rate, operating hours.
- 7 failure modes (bearing wear, lubrication failure, overheating, mechanical looseness, motor degradation, seal leak, sudden electrical failure) + sudden failures with no precursor (~4/95), setting an honest recall ceiling.
- 95 failures across 55 assets; 3.04% positive `failure_in_7d` label; 95.8% of failures had detectable precursor >= 7 days.

### Approach
- Framed as an operational decision problem (daily prioritization), not just model accuracy.
- Leakage-safe feature engineering: rolling stats/trends (24h/72h/168h), per-asset z-scores, operating-context normalization, maintenance recency; current-reading excluded from baseline.
- Time-based split (train Jan-Aug, val Sep-Oct, test Nov-Dec). No random split.
- Models compared: maintenance-calendar baseline, logistic regression, LightGBM.
- Probabilities calibrated (Platt scaling on validation); threshold selected on validation (F1).
- Explainability: exact TreeSHAP contributions per asset-day (`pred_contrib=True`), no extra SHAP dependency.
- Dashboard: precomputed artifacts; Streamlit app ranks fleet by `risk_7d x criticality weight` (A=1.5, B=1.0, C=0.6) and shows drivers, history, alerts.

### Results (test set: 3,660 asset-days, 124 positives, 3.39% base rate)
- **LightGBM PR-AUC:** 0.657 (lift 19.39x vs random) vs **calendar baseline** 0.096 (2.83x).
- **Precision@5:** 0.351 (LightGBM) vs 0.125 (calendar).
- **Recall@5:** 0.875 (LightGBM) vs 0.340 (calendar).
- **Brier score:** 0.0169 (calibrated probabilities).
- Top drivers (gain): vibration_ma168, hours_since_maintenance, motor_current_ma168, flow_rate_ma168, temperature_ma168.
- Dashboard example (2025-12-31): 1 alert out of 60 assets; PUMP-053 top risk (65.0%, criticality A) explained by sustained high vibration + 1,427h since maintenance.

### Tradeoffs / honesty (important for the case study)
- Synthetic data demonstrates the full pipeline; real deployment would need real SCADA/CMMS integration and revalidation.
- Some failures are intentionally unpredictable (no precursor) - the ceiling is reported, not hidden.
- "Risk/probability", not certainty. Metrics chosen for class imbalance (PR-AUC, precision@k, recall@k, Brier), not accuracy.
- Explanations are model contributions (association), not causal proof.

### Suggested case-study structure on the site
1. Hero: "PumpGuard - 7-day failure risk for oil pumps" + key metric.
2. The decision problem (late vs. early maintenance).
3. The data (synthetic-but-realistic, latent degradation model).
4. The pipeline (features -> time split -> model -> calibration -> SHAP).
5. Results (comparison table + lift vs calendar).
6. Dashboard (screenshots: priority list, asset detail, fleet view).
7. Limits & what I'd do next (real data, segment thresholds, deployment).

## 16. Project asset standard (for PumpGuard and future projects)

> **PumpGuard visuals: PENDING** (Bau will provide later). Use this same checklist for every new project.

### A. Minimum to publish a case study
- [ ] **Identity:** slug, title, index (A-0X), category, year, status, featured flag.
- [ ] **One-liner:** clear outcome/problem in one sentence.
- [ ] **Business problem:** what decision/pain it addresses and for whom.
- [ ] **Context/constraints:** real vs. synthetic data, time/budget/scope limits.
- [ ] **Data:** source, size, granularity, time range, key fields; data quality issues.
- [ ] **Approach:** pipeline/method, key decisions, tools/stack, validation strategy (and leakage controls when relevant).
- [ ] **Results:** main metric + baseline + business meaning (no vanity metrics only).
- [ ] **Tradeoffs/limits:** what the project does NOT prove; honest ceiling/failure cases.
- [ ] **Next steps:** what would improve it in a real-world version.
- [ ] **Links:** GitHub repo, notebook/report/demo (whichever exist).

### B. Visual assets required (standard pack)
- [ ] **Cover image** (hero/card, 16:9 or 3:2, dark-friendly).
- [ ] **3-6 screenshots/charts** showing the work (not decorative).
- [ ] **1 architecture/pipeline diagram** (simple, readable).
- [ ] **1 results visual** (comparison table/chart: model vs baseline, before/after, etc.).
- [ ] **1 UI/demo shot** if there is an app/dashboard.
- [ ] Optional: short GIF/video demo (10-20s).

### C. Copy pack (for cards/index/SEO)
- [ ] Short card summary (max ~140 chars) in EN and ES.
- [ ] 3 bullets: problem / approach / result (EN and ES).
- [ ] SEO title + meta description (EN and ES).
- [ ] Alt text for every image/chart (EN and ES).

### D. PumpGuard pending assets (specific)
- [ ] Dashboard screenshot: priority list (fleet ranked by risk).
- [ ] Dashboard screenshot: asset detail (PUMP-053 or top-risk asset).
- [ ] Dashboard screenshot: fleet view.
- [ ] Chart/export: model comparison (LightGBM vs calendar/logistic).
- [ ] Chart/export: risk distribution or precision/recall view.
- [ ] Confirm public GitHub repo URL for PumpGuard.
- [ ] Confirm whether to include notebook/report link.

## 17. Risks / open questions

- **PumpGuard assets:** screenshots/exports pending (see section 16D).
- **Bio facts:** verify years/experience claims before publishing.
- **Scheduler:** add Calendly/Cal.com link when ready.
- **Domain:** use `bau-sua.github.io` initially or custom domain later.
- **Project links:** confirm GitHub repo URL to publish for PumpGuard (currently local at D:\Bau\est).
- **Bilingual maintenance:** every new project/copy change must be updated in EN and ES.
- **Fonts/CTA/CV:** final fonts, real CTA target, and CV PDF decision still open (section 12.11).

## 18. Milestones

1. **M1 - Content:** confirm PumpGuard case-study copy, screenshots, bio, links, CTA (EN + ES).
2. **M2 - Design direction:** dark visual system (type, color, spacing, components).
3. **M3 - Build v1:** Astro project, content collections, layouts/components, EN + ES routing.
4. **M4 - Polish & launch:** responsive, SEO/hreflang, `astro check`/build, performance, deploy to GitHub Pages.

## 19. Acceptance criteria (v1)

- [ ] Dark theme by default, consistent across pages.
- [ ] Home clearly states who Bau is and what he does (Data Science / Backend).
- [ ] English is the default language at `/`.
- [ ] Spanish version available at `/es/` with equivalent pages.
- [ ] Language switcher works and preserves current page.
- [ ] PumpGuard case study published with real content and metrics (EN + ES).
- [ ] Project template supports adding a second project by adding one content file per locale.
- [ ] Contact CTA works.
- [ ] Responsive (mobile/desktop).
- [ ] `astro check` and `astro build` pass; deployed on GitHub Pages with working navigation.
- [ ] Sitemap, robots, 404, and OG metadata present.

## 20. Immediate next input needed from Bau

- PumpGuard visual pack (section 16D) when ready.
- Confirm email/scheduler to publish.
- Confirm PumpGuard public repo URL.
- Approve or tweak the proposed bio (section 6, EN + ES).
- Choose final fonts and confirm CTA (mailto / Cal.com) and CV PDF (yes/no).
