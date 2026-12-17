---
slug: fraudgate
index: "A-03"
title: "FraudGate"
tagline: "Deteccion de fraude transaccional en tiempo real (FDF)"
category: "ML aplicado / Deteccion de fraude"
year: 2026
status: published
featured: false
client: "Proyecto personal de portfolio"
role: "Cientifico de datos / Ingeniero de ML"
stack: ["Python", "pandas", "NumPy", "scikit-learn", "XGBoost", "FastAPI", "Streamlit", "pytest"]
links:
  github: "https://github.com/Bau-sua/fdf"
  demo: "https://fdfdashboard.streamlit.app/"
cover: "/images/projects/fraudgate/dashboard-overview.png"
coverAlt: "Dashboard de FraudGate con KPIs de deteccion de fraude, curva de costo y comparacion de modelos"
gallery:
  - src: "/images/projects/fraudgate/dashboard-kpis.png"
    alt: "Encabezado del dashboard de FraudGate con KPIs y umbrales de decision"
    caption: "KPIs operativos y umbrales de decision (permitir / revisar / bloquear) definidos por costo de negocio."
metrics:
  - label: "PR-AUC (XGBoost, validacion)"
    value: "0.855"
    note: "Validacion temporal; test 0.874. Supera a Random Forest (0.836) y Regresion Logistica (0.832)"
  - label: "Costo vs. no hacer nada"
    value: "8.209 vs 149.012"
    note: "-94,5% (USD 30 / fraude perdido, USD 2 / revision, USD 50 / falso bloqueo)"
  - label: "Fraude detectado / legitimos bloqueados"
    value: "96,9% / 0"
    note: "0 usuarios legitimos bloqueados; 99 enviados a revision (tope de revision 3%)"
  - label: "Latencia API (p95, local)"
    value: "~31 ms"
    note: "Endpoint de scoring en FastAPI, modelo en proceso"
seo:
  title: "FraudGate - Deteccion de fraude en tiempo real | Bautista Suarez"
  description: "Caso de estudio end-to-end de deteccion de fraude: datos sinteticos, validacion temporal, umbrales por costo, servicio FastAPI y dashboard en Streamlit."
cardSummary: "Deteccion de fraude en tiempo real end-to-end: umbrales de decision por costo, validacion temporal y una API + dashboard, sobre datos sinteticos pero causalmente realistas."
locale: es
---

## El problema

"Esta transaccion es fraude?" suena a una pregunta de si o no. En la practica es una pregunta de costo: dejar pasar un fraude duele mucho mas que revisar una transaccion legitima, y bloquear a un cliente real tambien tiene costo. Con solo 0,5% de fraude, un modelo que no marca nada parece tener 99,5% de accuracy y no detecta ni un fraude.

El objetivo de FraudGate (FDF, Fraud Detection Fintech) no era entrenar un modelo, sino armar el pipeline de decision completo: detectar fraude en el momento de la operacion, minimizando las perdidas sin bloquear innecesariamente a clientes legitimos.

## Los datos

El proyecto corre sobre un dataset **sintetico pero causalmente realista** (6.000 transacciones, 0,5% de fraude), generado a proposito para que cada patron de fraude tenga una causa conocida y las etiquetas sean confiables.

- Cuatro patrones de fraude generan la señal: rafaga por tarjeta robada (muchos intentos rapidos, monto alto), testeo nocturno (pruebas chicas de noche y luego un golpe grande), reactivacion de cuenta dormida y escalada progresiva de montos.
- Cada patron deja huella en las features (velocidad, proporcion nocturna, monto vs. promedio del usuario, tiempo desde la ultima transaccion, flag de reactivacion), asi el modelo aprende señales reales y no ruido.
- El fraude es deliberadamente raro (~0,5%) para reflejar el desbalance real y mostrar por que la accuracy es la metrica equivocada.

## El enfoque

- **Features y split sin leakage:** todas las features usan solo informacion pasada (`shift`/ventanas rolling) y el split es temporal (train ene-mar, validacion abr, test may), asi el modelo nunca ve el futuro.
- **Comparacion de modelos con validacion honesta:** Regresion Logistica, Random Forest y XGBoost comparados por PR-AUC / curva PR (la metrica correcta bajo desbalance fuerte), no por accuracy.
- **Umbral por costo de negocio, no 0,5:** el umbral operativo sale de una curva de costo explicita (USD 30 fraude perdido, USD 2 revision, USD 50 falso bloqueo) con un tope de capacidad de revision del 3%. Eso es lo que convierte probabilidades en una decision real.
- **Calibracion y serving:** el ganador (XGBoost) se calibra; un endpoint FastAPI puntua transacciones en tiempo real (~31 ms p95 en local) y devuelve una decision (permitir / revisar / bloquear).
- **Entrega y tests:** un dashboard interactivo en Streamlit (KPIs, curva de costo, matriz de confusion, impacto del umbral) mas 34 tests automatizados que cubren generacion de datos, features y el servicio de scoring.

## Resultados

- **XGBoost gano con evidencia:** PR-AUC 0.855 en validacion (0.874 en test), por delante de Random Forest (0.836) y Regresion Logistica (0.832). La Regresion Logistica se mantuvo como baseline interpretable; LightGBM se descarto tras una comparacion justa (mismo costo, mas complejidad).
- **La decision por costo le gana a "no hacer nada":** costo total 8.209 vs. 149.012 (-94,5%), detectando el 96,9% del monto fraudulento sin bloquear a ningun usuario legitimo y enviando 99 a revision (dentro del tope del 3%).
- **La regla "obvia" fallo:** una regla manual tipo "marcar monto >= 80% del saldo" atrapaba el 97% del fraude pero con 3,4% de precision (ahogaba a los analistas en falsas alarmas), lo que justifico el enfoque de ML.
- **Baseline explicable:** los coeficientes de la Regresion Logistica confirmaron las seÃ±ales (por ejemplo `reactivation_flag` como el empuje mas fuerte hacia fraude; un `amount_to_avg_ratio_30d` mas alto tambien sube el riesgo).

## Limites y proximos pasos

- **Datos sinteticos:** prueban el metodo completo y verificable de punta a punta, pero no reemplazan la validacion sobre datos reales y sucios de produccion.
- **Costos y etiquetas simplificados:** supuestos de costo fijos y etiquetas limpias; un despliegue real necesita ajustar costos con el negocio y manejar etiquetas retrasadas/parciales.
- **Deriva y monitoreo:** los patrones de fraude cambian con el tiempo; una version en produccion necesita monitoreo de deriva, recalibracion y revision de umbrales.
- **Alcance operativo:** las salidas son soporte a la decision (permitir / revisar / bloquear) con una via de revision humana, no un sistema de bloqueo autonomo.

Proximos pasos para una version real: conectar flujos reales de transacciones, monitorear deriva y calibracion en el tiempo, aprender umbrales a partir de resultados reales y sumar gestion de casos para la cola de revision.
