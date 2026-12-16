---
slug: wellcast
index: "A-02"
title: "WellCast"
tagline: "Pronostico de produccion de pozos petroleros a 30 dias y deteccion de anomalias"
category: "Series temporales / Pronostico y deteccion de anomalias"
year: 2026
status: published
featured: false
client: "Proyecto personal de portfolio"
role: "Cientifico de datos / Ingeniero de ML"
stack: ["Python", "pandas", "NumPy", "statsmodels", "Streamlit", "Plotly", "pytest"]
links:
  github: "https://github.com/Bau-sua/wellcast"
  demo: "https://wellcast-db5tj95kagxofm2z6bydyv.streamlit.app/"
cover: "/images/projects/wellcast/01-dashboard-overview.png"
coverAlt: "Dashboard de WellCast con KPIs del campo y un pronostico de produccion a 30 dias con bandas de incertidumbre"
gallery:
  - src: "/images/projects/wellcast/02-forecast-intervals.png"
    alt: "Pronostico de produccion a 30 dias de un pozo con intervalos de prediccion calibrados al 80% y 95%"
    caption: "Pronostico a 30 dias con intervalos de prediccion calibrados al 80% y 95%."
  - src: "/images/projects/wellcast/03-detector-expected-vs-actual.png"
    alt: "Produccion real versus esperada con eventos de anomalia sombreados y dias en alerta"
    caption: "Produccion esperada vs. real: eventos de anomalia y dias en alerta."
  - src: "/images/projects/wellcast/04-anomaly-ranking.png"
    alt: "Ranking de pozos por produccion perdida estimada"
    caption: "Pozos ordenados por produccion perdida estimada."
metrics:
  - label: "WAPE (suavizado exponencial, limpio)"
    value: "0.099"
    note: "Supera a naive (0.125), MA30 (0.100) y MA90 (0.102) en horizonte de 30 dias"
  - label: "Cobertura de intervalos (80% / 95%)"
    value: "0.822 / 0.925"
    note: "Cuantiles empiricos de residuos, calibracion prequential por pozo y horizonte"
  - label: "Precision / recall por evento"
    value: "0.98 / 0.57"
    note: "Contra ground truth inyectado; abruptas 0.95, intermitentes 0.84, graduales 0.04"
  - label: "Ratio de produccion perdida (mediana)"
    value: "0.97"
    note: "Perdida estimada vs. real por evento detectado"
seo:
  title: "WellCast - Pronostico de pozos a 30 dias | Bautista Suarez"
  description: "Caso de estudio de series temporales: pronostico de produccion de pozos a 30 dias con intervalos calibrados y deteccion de anomalias, validado contra ground truth inyectado."
cardSummary: "Pronosticos de produccion de pozos a 30 dias con bandas de incertidumbre calibradas y deteccion de anomalias, validados contra ground truth inyectado."
locale: es
---

## El problema

Los equipos de campo necesitan dos cosas a la vez: una vista realista de cuanto va a producir cada pozo en los proximos 30 dias y una forma de detectar pozos que estan produciendo por debajo de su comportamiento esperado. El objetivo no era un modelo llamativo, sino un pronostico sobre el cual planificar y un detector que marque temprano la perdida anormal de produccion.

## Los datos

El proyecto corre sobre un dataset de campo petrolero **sintetico pero fisicamente plausible** (80 pozos x 4 años de produccion diaria). Es sintetico a proposito: los datos reales de campo casi nunca traen anomalias etiquetadas, lo que vuelve adivinanza la validacion del detector.

- Cada pozo sigue una curva de declinacion de Arps segun su tipo de reservorio (convencional, tight, heavy oil), con choke escalonado, paradas, intervenciones con mejora, corte de agua creciente, GOR, presion que se agota y ruido AR(1).
- **Las anomalias estan inyectadas y etiquetadas** (caidas abruptas, declinaciones graduales, fallas intermitentes: 136 eventos en el dataset por defecto), asi que el detector se puede validar contra ground truth.
- El dataset v1 esta congelado por diseño: el foco esta en el metodo, no en el realismo cosmetico.

## El enfoque

- **Backtest rolling-origin:** origenes cada 30 dias, pronosticos a 30 dias usando solo historia pasada. Sin fuga de futuro, verificado con un test de invariancia que perturba el futuro.
- **Modelos:** baselines planas vs. modelos con tendencia (Holt amortiguado, ARIMA(1,1,1) via statsmodels), evaluados por MAE/RMSE/WAPE por modelo, pozo y horizonte, con doble score (`all` operativo y `clean` sin eventos imprevisibles).
- **Intervalos de prediccion:** cuantiles empiricos de residuos de origenes anteriores (calibracion prequential), por pozo y horizonte, al 80% y 95%.
- **Detector de anomalias:** expectativa one-step robusta (suavizado exponencial sobre produccion normalizada por downtime; los dias en alerta no actualizan el nivel), z-score con escala MAD mas una regla de faltante relativo >= 20%, eventos con persistencia >= 3 dias de alerta y valuacion de produccion perdida por evento.
- **Entrega:** dashboard bilingue en Streamlit (ingles por defecto, toggle a español) con figuras Plotly puras y testeables y un pipeline cacheado.

## Resultados

- **Las baselines ganaron a 30 dias:** WAPE (limpio) del suavizado exponencial **0.099**, MA30 0.100, MA90 0.102, naive 0.125.
- **Resultado negativo honesto:** Holt amortiguado (0.103) y ARIMA (0.109) **no** superaron a las baselines planas. La declinacion de Arps se aplana con el tiempo y el ruido/paradas contaminan la tendencia estimada: el backtest le gano a la intuicion de dominio.
- **Intervalos calibrados:** nivel 80% -> cobertura real 0.822; 95% -> 0.925 (segmento `all`), con ancho creciente por horizonte y score de Winkler reportado.
- **Detector (validado contra ground truth):** precision por dia 0.94; precision por evento **0.98** / recall 0.57; ratio mediana perdida estimada vs. real 0.97. Por tipo: recall por evento 0.95 en abruptas y 0.84 en intermitentes; **graduales 0.04** - limitacion conocida y explicada (el nivel adaptativo absorbe las derivas lentas).

## Limites y proximos pasos

- **Datos sinteticos:** demuestran el pipeline completo y habilitan validacion objetiva; un despliegue real necesitaria datos reales de campo y revalidacion.
- **Derivas lentas:** el detector captura caidas abruptas e intermitentes pero pierde declinaciones graduales (recall 0.04) porque el nivel adaptativo las sigue. Una linea base sensible a deriva es el siguiente paso.
- **Modelos con tendencia:** Holt/ARIMA no ayudaron en este horizonte; queda abierto revisitarlos con features por regimen u horizontes mas largos.
- **Uso operativo:** las salidas son soporte a la decision (pronosticos + alertas priorizadas), no acciones automaticas de campo.

Proximos pasos para una version real: conectar datos reales de produccion/SCADA, sumar deteccion sensible a deriva, monitorear la calibracion en el tiempo y validar alertas contra feedback de operadores.
