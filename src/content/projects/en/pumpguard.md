---
slug: pumpguard
index: "A-01"
title: "PumpGuard"
tagline: "Predict which oil pumps will fail in the next 7 days"
category: "Predictive Maintenance / Machine Learning"
year: 2026
status: published
featured: true
client: "Personal portfolio project"
role: "Data Scientist / ML Engineer"
stack: ["Python", "pandas", "scikit-learn", "LightGBM", "Streamlit", "Altair", "pytest"]
links:
  github: "https://github.com/Bau-sua/pumpguard"
  demo: "https://pumpguard.streamlit.app/"
cover: "/images/projects/pumpguard/dashboard-priority.png"
coverAlt: "PumpGuard dashboard showing the fleet ranked by 7-day failure risk"
gallery:
  - src: "/images/projects/pumpguard/dashboard-fleet.png"
    alt: "PumpGuard fleet overview with risk distribution and alerts by site and criticality"
    caption: "Fleet view: daily risk distribution and alerts by site."
  - src: "/images/projects/pumpguard/dashboard-asset.png"
    alt: "PumpGuard asset detail with calibrated 7-day risk, intervention recommendation and main drivers"
    caption: "Asset detail: calibrated 7-day risk and its main TreeSHAP drivers."
  - src: "/images/projects/pumpguard/dashboard-degradation.png"
    alt: "PumpGuard asset history with risk trend and sensor signals compared to the asset baseline"
    caption: "Risk history and sensor signals normalized against the asset baseline."
metrics:
  - label: "PR-AUC (LightGBM)"
    value: "0.657"
    note: "19.39x lift vs random baseline (3.39% base rate)"
  - label: "Baseline PR-AUC (calendar)"
    value: "0.096"
    note: "Maintenance-calendar baseline for comparison"
  - label: "Recall@5"
    value: "0.875"
    note: "High-risk capture in the top-ranked assets"
  - label: "Precision@5"
    value: "0.351"
    note: "Actionable precision under class imbalance"
seo:
  title: "PumpGuard — 7-day pump failure risk | Bautista Suarez"
  description: "A predictive maintenance case study: ranking oil pumps by 7-day failure risk with leakage-safe features, calibrated LightGBM, and explainable drivers."
cardSummary: "A 7-day failure-risk ranking system for oil pumps, built with leakage-safe ML and honest evaluation."
locale: en
---

## The problem

Maintenance teams face two costly errors: intervening too late (breakdown, downtime, urgency) or too early (wasted work on healthy equipment). The goal was not a "magic" failure oracle, but a risk-ranked priority list that helps teams decide which pumps to inspect first.

The system frames the question as an operational decision: every day, rank assets by their probability of failing in the next 7 days, weighted by operational criticality.

## The data

Real failure data is scarce and often confidential, so the project uses a synthetic but engineered dataset generated from a latent degradation model (not random labels).

- 60 assets, 12 months, hourly telemetry (~525,600 sensor rows).
- Tables: `dim_equipment`, `fact_sensor_readings`, `fact_maintenance_events`, `fact_failures`.
- Sensors: temperature, vibration, pressure, motor current, flow rate, operating hours.
- 7 failure modes (bearing wear, lubrication failure, overheating, mechanical looseness, motor degradation, seal leak, sudden electrical failure) plus sudden failures with no precursor (~4/95), setting an honest recall ceiling.
- 95 failures across 55 assets; 3.04% positive `failure_in_7d` label; 95.8% of failures had a detectable precursor at least 7 days before.

## The approach

- **Decision framing:** daily prioritization by `risk_7d x criticality weight` (A=1.5, B=1.0, C=0.6).
- **Leakage-safe features:** rolling stats/trends (24h/72h/168h), per-asset z-scores, operating-context normalization, maintenance recency; current reading excluded from baseline.
- **Validation:** time-based split (train Jan-Aug, val Sep-Oct, test Nov-Dec). No random split.
- **Models:** maintenance-calendar baseline, logistic regression, LightGBM.
- **Calibration:** Platt scaling on validation; threshold selected on validation (F1).
- **Explainability:** exact TreeSHAP contributions per asset-day (`pred_contrib=True`), no extra SHAP dependency.
- **Delivery:** precomputed artifacts; Streamlit dashboard ranks the fleet and shows drivers, history, and alerts.

## Results

On the test set (3,660 asset-days, 124 positives, 3.39% base rate), LightGBM clearly outperformed the calendar baseline:

- **PR-AUC:** 0.657 (LightGBM) vs 0.096 (calendar baseline) — 19.39x lift vs random.
- **Precision@5:** 0.351 vs 0.125.
- **Recall@5:** 0.875 vs 0.340.
- **Brier score:** 0.0169 (calibrated probabilities).

Top drivers by gain: `vibration_ma168`, `hours_since_maintenance`, `motor_current_ma168`, `flow_rate_ma168`, `temperature_ma168`.

Dashboard example (2025-12-31): 1 alert out of 60 assets; PUMP-053 top risk (65.0%, criticality A) explained by sustained high vibration + 1,427h since maintenance.

## Limits & next steps

- **Synthetic data:** it demonstrates the full pipeline; real deployment would need real SCADA/CMMS integration and revalidation.
- **Unpredictable failures:** some failures are intentionally sudden (no precursor). The ceiling is reported, not hidden.
- **Risk, not certainty:** outputs are probabilities. Metrics were chosen for class imbalance (PR-AUC, precision@k, recall@k, Brier), not accuracy.
- **Explanations are not causality:** SHAP values show model contributions (association), not causal proof.

Next steps for a real-world version: integrate real sensor/maintenance sources, tune thresholds by asset segment, add monitoring for drift/calibration, and validate intervention outcomes.
