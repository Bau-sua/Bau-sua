---
slug: fraudgate
index: "A-03"
title: "FraudGate"
tagline: "Real-time transactional fraud detection (FDF)"
category: "Applied ML / Fraud Detection"
year: 2026
status: published
featured: false
client: "Personal portfolio project"
role: "Data Scientist / ML Engineer"
stack: ["Python", "pandas", "NumPy", "scikit-learn", "XGBoost", "FastAPI", "Streamlit", "pytest"]
links:
  github: "https://github.com/Bau-sua/fdf"
  demo: "https://fdfdashboard.streamlit.app/"
cover: "/images/projects/fraudgate/dashboard-overview.png"
coverAlt: "FraudGate dashboard showing fraud detection KPIs, cost curve and model comparison"
gallery:
  - src: "/images/projects/fraudgate/dashboard-kpis.png"
    alt: "FraudGate dashboard header with KPIs and decision thresholds"
    caption: "Operational KPIs and decision thresholds (allow / review / block) driven by business cost."
metrics:
  - label: "PR-AUC (XGBoost, validation)"
    value: "0.855"
    note: "Temporal validation; test 0.874. Beats Random Forest (0.836) and Logistic Regression (0.832)"
  - label: "Cost vs. doing nothing"
    value: "8,209 vs 149,012"
    note: "-94.5% (USD 30 / missed fraud, USD 2 / review, USD 50 / false block)"
  - label: "Fraud caught / legit blocked"
    value: "96.9% / 0"
    note: "0 legitimate users blocked; 99 sent to review (review capacity capped at 3%)"
  - label: "API latency (p95, local)"
    value: "~31 ms"
    note: "FastAPI scoring endpoint, in-process model"
seo:
  title: "FraudGate - Real-time fraud detection | Bautista Suarez"
  description: "An end-to-end fraud detection case study: synthetic data, temporal model validation, cost-based thresholds, a FastAPI scoring service and a Streamlit dashboard."
cardSummary: "End-to-end real-time fraud detection: cost-based decision thresholds, temporal validation and an API + dashboard, built on synthetic but causally realistic data."
locale: en
---

## The problem

"Is this transaction fraud?" sounds like a yes/no question. In practice it is a cost question: missing a fraud hurts much more than reviewing a legitimate transaction, and blocking a real customer has its own cost. With only 0.5% fraud, a model that flags nothing looks 99.5% accurate and catches zero fraud.

The goal of FraudGate (FDF, Fraud Detection Fintech) was not to train a model, but to build the full decision pipeline: detect fraud at the moment of the operation while minimizing losses without blocking legitimate customers unnecessarily.

## The data

The project runs on a **synthetic but causally realistic** dataset (6,000 transactions, 0.5% fraud rate), generated on purpose so every fraud pattern has a known cause and the labels are trustworthy.

- Four fraud patterns drive the signal: stolen card burst (many fast attempts, high amount), night testing (small night probes then a large hit), dormant account reactivation, and a progressive amount escalation.
- Each pattern leaves a trace in the features (velocity, night ratio, amount vs. user average, time since last transaction, reactivation flag), so the model learns real signals instead of noise.
- Fraud is deliberately rare (~0.5%) to mirror the real class imbalance and to show why accuracy is the wrong metric.

## The approach

- **Leakage-safe features and splits:** all features use only past information (`shift`/rolling windows), and the split is temporal (train Jan-Mar, validation Apr, test May) so the model never sees the future.
- **Model comparison with honest validation:** Logistic Regression, Random Forest and XGBoost compared on PR-AUC / PR curve (the right metric under heavy imbalance), not accuracy.
- **Threshold from business cost, not 0.5:** the operating threshold comes from an explicit cost curve (USD 30 missed fraud, USD 2 review, USD 50 false block) with a review-capacity limit of 3%. This is what turns probabilities into a real decision.
- **Calibration and serving:** the winner (XGBoost) is calibrated; a FastAPI endpoint scores transactions in real time (~31 ms p95 locally) and returns a decision (allow / review / block).
- **Delivery and tests:** an interactive Streamlit dashboard (KPIs, cost curve, confusion matrix, threshold impact) plus 34 automated tests covering data generation, features and the scoring service.

## Results

- **XGBoost won on evidence:** PR-AUC 0.855 on validation (0.874 on test), ahead of Random Forest (0.836) and Logistic Regression (0.832). Logistic Regression was kept as an interpretable baseline; LightGBM was dropped after a fair comparison (same cost, more complexity).
- **Cost-driven decision beats "do nothing":** total cost 8,209 vs. 149,012 (-94.5%), detecting 96.9% of fraud amount while blocking 0 legitimate users and sending 99 to review (within the 3% capacity cap).
- **The "obvious" rule failed:** a hand rule like "flag amount >= 80% of balance" caught 97% of fraud but with 3.4% precision (it drowned analysts in false alerts) - which justified the ML approach.
- **Explainable baseline:** Logistic Regression coefficients confirmed the signals (e.g. `reactivation_flag` as the strongest push toward fraud, higher `amount_to_avg_ratio_30d` also increases risk).

## Limits and next steps

- **Synthetic data:** it proves the full, verifiable method end to end, but it does not replace validation on real, messy production data.
- **Simplified costs and labels:** fixed cost assumptions and clean labels; a real deployment needs cost tuning with the business and delayed/partial fraud labels.
- **Drift and monitoring:** fraud patterns change over time; a production version needs drift monitoring, recalibration and threshold review.
- **Operational scope:** outputs are decision support (allow / review / block) with a human review path, not an autonomous blocking system.

Next steps for a real-world version: connect real transaction streams, monitor drift and calibration over time, learn thresholds from live outcomes, and add case management for the review queue.
