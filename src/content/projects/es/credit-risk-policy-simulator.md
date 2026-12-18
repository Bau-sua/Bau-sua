---
slug: credit-risk-policy-simulator
index: "A-04"
title: "Credit Risk Policy Simulator"
tagline: "Estimar la probabilidad de default y simular politicas de aprobacion crediticia para maximizar la ganancia ajustada al riesgo, en forma interactiva"
category: "ML aplicado / Riesgo crediticio"
year: 2026
status: published
featured: false
client: "Proyecto personal de portfolio"
role: "Cientifico de datos / Ingeniero de ML"
stack: ["Python", "pandas", "NumPy", "scikit-learn", "XGBoost", "LightGBM", "Streamlit", "pytest"]
links:
  github: "https://github.com/Bau-sua/credit-risk-policy-simulator"
  demo: "https://credit-risk-policy.streamlit.app/"
cover: "/images/projects/credit-risk-policy-simulator/dashboard-en.png"
coverAlt: "Simulador de politicas de aprobacion crediticia con umbral unico, ganancia simulada y tabla comparativa de politicas"
gallery:
  - src: "/images/projects/credit-risk-policy-simulator/review-band-en.png"
    alt: "Simulador con la banda de revision manual activa, con ganancia estimada y tasa de revision"
    caption: "La banda de revision manual [0,28, 0,38] deriva los casos de zona gris a revision humana y le gana al umbral unico en ganancia simulada."
  - src: "/images/projects/credit-risk-policy-simulator/pricing-en.png"
    alt: "Simulador con precio por riesgo opcional activado, con ganancia estimada"
    caption: "Variante opcional de precio por riesgo: la ganancia sube bajo la economia v1 simplificada (PD fija, sin retroalimentacion tasa a default)."
  - src: "/images/projects/credit-risk-policy-simulator/dashboard-es.png"
    alt: "Interfaz del simulador en español con la politica de umbral unico seleccionada"
    caption: "La app es bilingue (ingles por defecto, español seleccionable) y aclara en pantalla que los datos son sinteticos."
metrics:
  - label: "Brier score (test final)"
    value: "0,1118"
    note: "LightGBM + calibracion sigmoide; ECE 0,0045. ROC-AUC 0,7378, PR-AUC 0,3721"
  - label: "Ganancia con banda de revision manual (test)"
    value: "145.696.870"
    note: "+7.259.660 vs. aprobar todos y +3.228.646 vs. el umbral unico, con 91,16% de aprobacion y 5,85% de revision"
  - label: "Umbral optimo t* (barrido en calibracion)"
    value: "0,33"
    note: "Umbral que maximiza la ganancia, derivado en calibracion y no elegido a dedo; 91,22% de aprobacion en test"
  - label: "Solicitantes sinteticos"
    value: "200.000"
    note: "~14,9% de default; generados por codigo reproducible y correlacionado, sin datos reales de solicitantes"
seo:
  title: "Credit Risk Policy Simulator - Probabilidad de default y politicas de aprobacion | Bautista Suarez"
  description: "Caso de estudio end-to-end de riesgo crediticio: probabilidad de default calibrada sobre 200.000 solicitantes sinteticos, umbral de aprobacion por ganancia y simulador interactivo de politicas en Streamlit."
cardSummary: "Modelo de probabilidad de default calibrado (LightGBM, Brier en test 0,1118) mas un simulador interactivo que barre umbrales de aprobacion y bandas de revision manual en terminos economicos, sobre 200.000 solicitantes sinteticos."
locale: es
---

## El problema

En originacion crediticia, aprobar todo deja ganancia sobre la mesa (prestamos perdedores incluidos) y rechazar de mas destruye volumen rentable. La decision correcta no es un modelo con buen AUC: es una **politica** —que riesgo aprobar, que derivar a revision manual y a que precio— evaluada en terminos economicos.

La pregunta de negocio detras del proyecto: como estimar la probabilidad de default de un solicitante y definir politicas de aprobacion que maximicen la rentabilidad ajustada al riesgo.

## Los datos

El proyecto corre solo sobre **datos sinteticos** (200.000 solicitantes, ~14,9% de default), generados por codigo reproducible para no involucrar datos crediticios reales ni sensibles.

- El generador es correlacionado por diseño: la edad limita la antiguedad laboral y crediticia, el tipo de empleo define ingreso y estabilidad, y la PD latente mezcla deuda sobre ingreso, atrasos y defaults previos con ruido no observable.
- Anti-fuga por diseño: `interest_rate` nunca entra en la PD latente y la edad no tiene efecto directo sobre el riesgo, solo via esas correlaciones, que despues se chequean por banda etaria en la vista de fairness.
- Como cada solicitante es inventado con causas conocidas, todo el pipeline queda verificable de punta a punta y sin tocar decisiones crediticias reales.

## El enfoque

- **Comparacion de modelos por calidad probabilistica, no por AUC:** Regresion Logistica, Random Forest, Gradient Boosting, XGBoost y LightGBM comparados por Brier score y log-loss con un split estratificado 60/20/20, y preprocesamiento ajustado solo en entrenamiento.
- **Calibracion con cross-fitting:** calibracion sigmoide vs. isotonica comparadas dentro del conjunto de calibracion; gano LightGBM + sigmoide (Brier en test 0,11177, ECE 0,00451: lo predicho calza con lo observado). El test final se toco una sola vez, despues de congelar todas las decisiones.
- **Umbral por ganancia, no a dedo:** el umbral inicial t* = 0,33 sale de barrer la ganancia simulada en calibracion, y la banda inicial de revision manual es t* ± 5 pp ([0,28, 0,38]).
- **Simulador economico parametrizado:** economia v1 simplificada en un solo lugar (LGD 70%, costo de originacion 1%, costo de revision 0,5%, sensibilidad y especificidad de revision 70%/70%, interes simple segun monto, tasa y plazo), con supuestos editables y una variante opcional de precio por riesgo.
- **App bilingue en Streamlit:** al mover el umbral o la banda de revision se actualizan en vivo ganancia, aprobacion, intereses, perdidas y costos, incluido el impacto por tipo de empleo, banda de ingreso y banda etaria. La app carga artefactos guardados: nunca reentrena en runtime.
- **Testeado de punta a punta:** 76 tests automatizados que cubren el generador, el EDA, el modelado, el simulador y smoke tests de la UI.

## Resultados

- **Probabilidades calibradas que dicen lo que significan:** LightGBM + calibracion sigmoide llego a un Brier score en test de 0,11177 con ECE 0,00451, asi "23% de probabilidad de default" es un numero interpretable y no solo un ranking.
- **El umbral optimo existe y se ve:** en t* = 0,33 la politica de umbral unico aprueba el 91,22% de los solicitantes de test y gana 142.468.224; en la demo, mover el slider hacia cualquiera de los dos lados baja la ganancia simulada.
- **La banda de revision rescata casos rentables de la zona gris:** la banda de revision manual [0,28, 0,38] gana 145.696.870 en test, es decir +7.259.660 sobre aprobar todos (138.437.210) y +3.228.646 sobre el umbral unico, derivando el 5,85% de los solicitantes a revision humana.
- **Precio por riesgo (variante opcional):** con el precio por riesgo activado, la ganancia simulada llega a 204.953.411 bajo la misma economia simplificada. Es una variante y no la politica principal, porque mantiene la PD fija (ver limites).

## Limites y proximos pasos

- **Datos sinteticos:** solo ilustrativos. El modelo **no es apto para decisiones crediticias reales**; no hay atributos sensibles ni proxies discriminatorios, y nada de esto reemplaza la validacion sobre datos reales de originacion.
- **Economia v1 simplificada:** sin amortizacion mensual, descuento de flujos, prepago, pagos parciales ni costo de fondeo.
- **Precio por riesgo con PD fija:** no modela la retroalimentacion tasa a default.
- **Efectividad de revision asumida:** el 70%/70% de sensibilidad y especificidad de la revision es un supuesto editable, no un desempeño medido de revisores reales.

Proximos pasos para una version real: calibrar costos y efectividad de revision con el negocio, sumar amortizacion y fondeo a la economia, modelar la retroalimentacion del precio sobre el default, y monitorear calibracion y fairness por segmento en el tiempo.
