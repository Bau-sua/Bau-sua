# Bautista Suarez

Data Scientist & Backend Developer based in Argentina (GMT-3).

I build end-to-end data products — from raw signals and predictive models to decision-ready dashboards. I care about clean pipelines, honest evaluation, and outputs that actually support decisions.

[Portfolio](https://bau-sua.github.io) · [Schedule a call](https://calendly.com/devbautistasuarez/30min) · [Email](mailto:devbautistasuarez@gmail.com)

Site also available in Spanish: [bau-sua.github.io/es/](https://bau-sua.github.io/es/)

## Featured work

### A-01 / PumpGuard — 7-day pump failure risk

A daily ranking system that prioritizes oil pumps by failure risk, weighted by operational criticality.

- Leakage-safe rolling features, a time-based split, and LightGBM with Platt calibration.
- PR-AUC 0.657 vs 0.096 for the maintenance-calendar baseline; Recall@5 0.875; Brier 0.0169.
- TreeSHAP explanations and a Streamlit dashboard that turns the model into a maintainer's workflow.

[Case study](https://bau-sua.github.io/work/pumpguard/) · [Code](https://github.com/Bau-sua/pumpguard) · [Live demo](https://pumpguard.streamlit.app/)

## Stack

Python, SQL, pandas, scikit-learn, LightGBM, Streamlit, Altair, FastAPI, LangGraph, CrewAI, pytest

## Background

Self-taught. 3 years of backend engineering, 1 year of data analysis, and 1 year of AI engineering — now focused on data science.

## Elsewhere

[GitHub](https://github.com/Bau-sua) · [LinkedIn](https://www.linkedin.com/in/bautistasuarez/) · [X](https://x.com/baudev_) · [Upwork](https://www.upwork.com/freelancers/~0130f4690f639ab2c7?mp_source=share)

## Run locally

This repository holds the portfolio site (Astro, static output).

```bash
npm install
npm run dev
```

`npm run check` runs the type check; `npm run build` writes the static site to `dist/`.
