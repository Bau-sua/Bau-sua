---
slug: wellcast
index: "A-02"
title: "WellCast"
tagline: "30-day oil well production forecasting and anomaly detection"
category: "Time Series / Forecasting & Anomaly Detection"
year: 2026
status: published
featured: false
client: "Personal portfolio project"
role: "Data Scientist / ML Engineer"
stack: ["Python", "pandas", "NumPy", "statsmodels", "Streamlit", "Plotly", "pytest"]
links:
  github: "https://github.com/Bau-sua/wellcast"
  demo: "https://wellcast-db5tj95kagxofm2z6bydyv.streamlit.app/"
cover: "/images/projects/wellcast/01-dashboard-overview.png"
coverAlt: "WellCast dashboard showing field KPIs and a 30-day production forecast with uncertainty bands"
gallery:
  - src: "/images/projects/wellcast/02-forecast-intervals.png"
    alt: "30-day production forecast for a well with calibrated 80% and 95% prediction intervals"
    caption: "30-day forecast with calibrated 80% and 95% prediction intervals."
  - src: "/images/projects/wellcast/03-detector-expected-vs-actual.png"
    alt: "Actual versus expected production with shaded anomaly events and alert days"
    caption: "Expected vs. actual production: anomaly events and alert days."
  - src: "/images/projects/wellcast/04-anomaly-ranking.png"
    alt: "Ranking of wells by estimated lost production"
    caption: "Wells ranked by estimated lost production."
metrics:
  - label: "WAPE (exp. smoothing, clean)"
    value: "0.099"
    note: "Beats naive (0.125), MA30 (0.100), MA90 (0.102) on a 30-day horizon"
  - label: "Interval coverage (80% / 95%)"
    value: "0.822 / 0.925"
    note: "Empirical residual quantiles, calibrated prequentially by well and horizon"
  - label: "Event precision / recall"
    value: "0.98 / 0.57"
    note: "Against injected ground truth; abrupt 0.95, intermittent 0.84, gradual 0.04"
  - label: "Lost-production ratio (median)"
    value: "0.97"
    note: "Estimated vs. true lost production per detected event"
seo:
  title: "WellCast - 30-day oil well forecasting | Bautista Suarez"
  description: "A time-series case study: 30-day oil well production forecasts with calibrated intervals and anomaly detection, validated against injected ground truth."
cardSummary: "30-day oil well production forecasts with calibrated uncertainty bands and anomaly detection, validated against injected ground truth."
locale: en
---

## The problem

Field teams need two things at once: a realistic view of how much each well will produce over the next 30 days, and a way to spot wells that are producing below their expected behavior. The goal was not a flashy model, but a forecast you can plan around and a detector that flags abnormal production loss early.

## The data

The project runs on a **synthetic but physically plausible** oil-field dataset (80 wells x 4 years of daily production). It is synthetic on purpose: real field data rarely ships with labeled anomalies, which makes detector validation guesswork.

- Each well follows an Arps decline curve by reservoir type (conventional, tight, heavy oil), with staged choke, shutdowns, interventions with boost, rising water cut, GOR, depleting pressure, and AR(1) noise.
- **Anomalies are injected and labeled** (abrupt drops, gradual declines, intermittent failures - 136 events in the default dataset), so the detector can be validated against ground truth.
- The v1 dataset is frozen by design: the focus is on the method, not on cosmetic realism.

## The approach

- **Rolling-origin backtest:** origins every 30 days, 30-day forecasts using only past history. No future leakage, verified by an invariance test that perturbs the future.
- **Models:** flat baselines vs. trend-aware models (damped Holt, ARIMA(1,1,1) via statsmodels), scored by MAE/RMSE/WAPE per model, well, and horizon, with a dual score (`all` operational and `clean` without unpredictable events).
- **Prediction intervals:** empirical quantiles of residuals from prior origins (prequential calibration), per well and horizon, at 80% and 95%.
- **Anomaly detector:** robust one-step expectation (exponential smoothing over downtime-normalized production; alerted days do not update the level), a z-score with MAD scale plus a relative-missing >= 20% rule, events with persistence >= 3 alert days, and lost-production valuation per event.
- **Delivery:** a bilingual Streamlit dashboard (English by default, Spanish toggle) with pure, testable Plotly figures and a cached pipeline.

## Results

- **Baselines won at 30 days:** exponential smoothing WAPE (clean) **0.099**, MA30 0.100, MA90 0.102, naive 0.125.
- **Honest negative result:** damped Holt (0.103) and ARIMA (0.109) did **not** beat the flat baselines. Arps decline flattens over time and noise/shutdowns contaminate the estimated trend - the backtest overruled domain intuition.
- **Calibrated intervals:** 80% level -> 0.822 real coverage; 95% -> 0.925 (`all` segment), with width growing by horizon and Winkler score reported.
- **Detector (validated on ground truth):** day-level precision 0.94; event-level precision **0.98** / recall 0.57; median estimated-vs-true lost-production ratio 0.97. By type: abrupt 0.95 and intermittent 0.84 event recall; **gradual 0.04** - a known, explained limitation (the adaptive level absorbs slow drifts).

## Limits & next steps

- **Synthetic data:** it demonstrates the full pipeline and enables objective validation; a real deployment would need real field data and revalidation.
- **Slow drifts:** the detector catches abrupt and intermittent drops but misses gradual declines (0.04 recall) because the adaptive level follows them. A drift-aware baseline is the next step.
- **Trend models:** Holt/ARIMA did not help on this horizon; revisiting them with regime-aware features or longer horizons is open.
- **Operational use:** outputs are decision support (forecasts + ranked alerts), not automatic field actions.

Next steps for a real-world version: plug in real production/SCADA data, add drift-aware detection, monitor calibration over time, and validate alerts against operator feedback.
