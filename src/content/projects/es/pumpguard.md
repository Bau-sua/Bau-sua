---
slug: pumpguard
index: "A-01"
title: "PumpGuard"
tagline: "Predecir que bombas petroleras van a fallar en los proximos 7 dias"
category: "Mantenimiento predictivo / Machine Learning"
year: 2026
status: published
featured: true
client: "Proyecto personal de portfolio"
role: "Cientifico de datos / Ingeniero de ML"
stack: ["Python", "pandas", "scikit-learn", "LightGBM", "Streamlit", "Altair", "pytest"]
links:
  github: "https://github.com/Bau-sua/pumpguard"
  demo: "https://pumpguard.streamlit.app/"
cover: "/images/projects/pumpguard/dashboard-priority.png"
coverAlt: "Dashboard de PumpGuard con la flota ordenada por riesgo de falla a 7 dias"
gallery:
  - src: "/images/projects/pumpguard/dashboard-fleet.png"
    alt: "Vista de flota de PumpGuard con distribucion de riesgo y alertas por sitio y criticidad"
    caption: "Vista de flota: distribucion diaria de riesgo y alertas por sitio."
  - src: "/images/projects/pumpguard/dashboard-asset.png"
    alt: "Detalle por equipo de PumpGuard con riesgo calibrado a 7 dias, recomendacion de intervencion y principales conductores"
    caption: "Detalle por equipo: riesgo calibrado a 7 dias y sus principales conductores TreeSHAP."
  - src: "/images/projects/pumpguard/dashboard-degradation.png"
    alt: "Historia por equipo de PumpGuard con tendencia de riesgo y sensores comparados contra la linea base del equipo"
    caption: "Historia de riesgo y sensores normalizados contra la linea base del equipo."
metrics:
  - label: "PR-AUC (LightGBM)"
    value: "0.657"
    note: "Mejora de 19,39x frente al baseline aleatorio (tasa base 3,39%)"
  - label: "PR-AUC baseline (calendario)"
    value: "0.096"
    note: "Baseline por calendario de mantenimiento, usado como comparacion"
  - label: "Recall@5"
    value: "0.875"
    note: "Captura de fallas entre los activos mejor priorizados"
  - label: "Precision@5"
    value: "0.351"
    note: "Precision util en un escenario con clases desbalanceadas"
seo:
  title: "PumpGuard — Riesgo de falla a 7 dias | Bautista Suarez"
  description: "Caso de estudio de mantenimiento predictivo: priorizacion de bombas por riesgo de falla a 7 dias con features sin leakage, LightGBM calibrado y factores explicables."
cardSummary: "Sistema de priorizacion de riesgo de falla a 7 dias para bombas, con ML sin leakage y evaluacion honesta."
locale: es
---

## El problema

Los equipos de mantenimiento enfrentan dos errores costosos: intervenir demasiado tarde (rotura, parada no planificada, urgencia) o demasiado temprano (trabajo desperdiciado en equipos sanos). El objetivo no era un "oraculo" magico de fallas, sino una lista priorizada por riesgo para decidir que bombas inspeccionar primero.

El sistema plantea la pregunta como una decision operativa: cada dia, ordenar los activos por su probabilidad de fallar en los proximos 7 dias, ponderada por criticidad operativa.

## Los datos

Los datos reales de fallas suelen ser escasos y confidenciales, asi que el proyecto usa un dataset sintetico pero disenado a partir de un modelo latente de degradacion (no etiquetas aleatorias).

- 60 activos, 12 meses, telemetria horaria (~525.600 filas de sensores).
- Tablas: `dim_equipment`, `fact_sensor_readings`, `fact_maintenance_events`, `fact_failures`.
- Sensores: temperatura, vibracion, presion, corriente del motor, caudal y horas de operacion.
- 7 modos de falla (desgaste de rodamientos, falla de lubricacion, sobrecalentamiento, holgura mecanica, degradacion del motor, fuga por sello y falla electrica subita), mas fallas subitas sin precursor (~4/95), lo que fija un techo de recall honesto.
- 95 fallas en 55 activos; 3,04% de positivos en `failure_in_7d`; el 95,8% de las fallas tuvo un precursor detectable al menos 7 dias antes.

## El enfoque

- **Enfoque de decision:** priorizacion diaria por `risk_7d x peso de criticidad` (A=1.5, B=1.0, C=0.6).
- **Features sin leakage:** estadisticas y tendencias rolling (24h/72h/168h), z-scores por activo, normalizacion por contexto operativo y recencia de mantenimiento; la lectura actual se excluye del baseline.
- **Validacion:** split temporal (train ene-ago, val sep-oct, test nov-dic). Sin split aleatorio.
- **Modelos:** baseline por calendario de mantenimiento, regresion logistica y LightGBM.
- **Calibracion:** Platt scaling sobre validacion; umbral seleccionado en validacion (F1).
- **Explicabilidad:** contribuciones exactas con TreeSHAP por activo-dia (`pred_contrib=True`), sin dependencia extra de SHAP.
- **Entrega:** artefactos precomputados; un dashboard en Streamlit prioriza la flota y muestra factores, historial y alertas.

## Resultados

En el set de test (3.660 activo-dias, 124 positivos, tasa base 3,39%), LightGBM supero claramente al baseline de calendario:

- **PR-AUC:** 0.657 (LightGBM) vs 0.096 (baseline calendario) — mejora de 19,39x frente al azar.
- **Precision@5:** 0.351 vs 0.125.
- **Recall@5:** 0.875 vs 0.340.
- **Brier score:** 0.0169 (probabilidades calibradas).

Principales factores segun ganancia: `vibration_ma168`, `hours_since_maintenance`, `motor_current_ma168`, `flow_rate_ma168`, `temperature_ma168`.

Ejemplo del dashboard (2025-12-31): 1 alerta sobre 60 activos; PUMP-053 como mayor riesgo (65,0%, criticidad A), explicado por vibracion alta sostenida + 1.427 h desde el ultimo mantenimiento.

<h2 id="limites-y-proximos-pasos">Limites y proximos pasos</h2>

- **Datos sinteticos:** demuestran el pipeline completo; un despliegue real necesitaria integracion con SCADA/CMMS reales y revalidacion.
- **Fallas impredecibles:** algunas fallas son intencionalmente subitas (sin precursor). El techo se reporta, no se oculta.
- **Riesgo, no certeza:** las salidas son probabilidades. Las metricas se eligieron para desbalance de clases (PR-AUC, precision@k, recall@k, Brier), no accuracy.
- **Las explicaciones no implican causalidad:** los valores SHAP muestran contribuciones del modelo (asociacion), no prueba causal.

Proximos pasos para una version real: integrar fuentes reales de sensores y mantenimiento, ajustar umbrales por segmento de activo, sumar monitoreo de drift/calibracion y validar el resultado de las intervenciones.