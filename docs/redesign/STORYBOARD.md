# Storyboard Reorganizado — 8 Bloques y 15 Escenas Protagonistas (`STORYBOARD.md`)

Principios aplicados:
- **De 28 pantallas fragmentadas a 15 escenas con propósito único.** Cada escena responde qué comunica, qué entiende el espectador y cómo prepara la siguiente.
- **Identidad de movimiento propia por bloque** (GSAP timelines, `clip-path`, máscaras tipográficas, transiciones de cámara 3D, morfología SVG), siempre pausable, omisible y desactivable con movimiento reducido (`0 ms` en cambio directo de escena por teclado).
- **Cero dashboards administrativos:** sin barras fijas dobles ni paneles de botones de cámara/iluminación permanentes.

---

## Arquitectura general (8 Bloques · 15 Escenas)

| Bloque | Escenas | Tema central | Fondo | Identidad de movimiento |
|---|---:|---|---|---|
| **01. JICHOC DEFENSE TECHNOLOGY** | **01** | Apertura cinematográfica e identidad | Oscuro | Revelación tipográfica por máscara (`clip-path`) + entrada lenta de relieve/escultura protagonista |
| **02. Planteamiento del problema** | **02 – 03** | Contexto colombiano, desafío documental, pregunta, justificación y objetivos | Claro / Oscuro | Trazado cartográfico SVG + convergencia asimétrica hacia la pregunta de investigación |
| **03. Modelo OSRF + IA** | **04** | Núcleo matemático OSRF + IA y bifurcación hacia dos líneas | Oscuro | Morfología/órbita focal única que se desdobla en SHIELD e INTELLIGENCE |
| **04. OSRF SHIELD** | **05 – 08** | Visión de 3 etapas → Etapa 1 (Entorno virtual) → Etapa 2 (RF) → Etapa 3 (UAV) y cierre | Oscuro / Claro | Progresión secuencial de cámara y profundidad en diorama 3D; cambio editorial por lámina |
| **05. OSRF INTELLIGENCE** | **09 – 11** | Agente consultor + analogía *El Mentalista* + 6 capacidades → Caso continuo (Etapas 1–2) → Simulación 4D y capacidad/demanda (Etapa 3) | Claro / Oscuro | Continuidad de expediente: un mismo caso evoluciona de texto → grafo → hipótesis → volumen 4D |
| **06. JICHOC TECHNOLOGY CENTER** | **12** | Punto de integración de los 4 entornos | Oscuro | Transición panorámica de conjunto con selección directa sobre estaciones |
| **07. Investigación y desarrollo** | **13 – 14** | Metodología, criterios, recursos, marco normativo y cronograma 18 meses | Claro / Oscuro | Despliegue horizontal de 5 fases (18 meses) + contraste estructural visión vs. validación |
| **08. Cooperación institucional** | **15** | Mesa técnica, acuerdos, próximos pasos y cierre simétrico | Oscuro | Retorno geométrico a la firma inicial: *Dos productos. Un núcleo matemático. Una visión tecnológica.* |

---

## Ficha detallada por escena

### Bloque 01 — JICHOC DEFENSE TECHNOLOGY

#### Escena 01 — Apertura: Dos productos. Un núcleo matemático. Una visión tecnológica.
- **Qué se quiere comunicar:** Identidad de JICHOC CONSULTORÍA S.A.S., autoría de Jimmy Charles Oviedo Cueto, destinación al Departamento de Comunicaciones CEDE6 del Ejército Nacional de Colombia y carácter de propuesta I+D+i preliminar.
- **Qué debe entender el espectador:** No está viendo un software comercial ya terminado, sino una visión estratégica colombiana con dos líneas de investigación unidas por un núcleo matemático común.
- **Texto principal:** *JICHOC DEFENSE TECHNOLOGY* · *Dos productos. Un núcleo matemático. Una visión tecnológica.*
- **Texto complementario:** Autoría (Jimmy Charles Oviedo Cueto · JICHOC CONSULTORÍA S.A.S.), propósito I+D+i en matemáticas, IA, ingeniería y simulación multidimensional, dirigido a CEDE6.
- **Elemento visual protagonista:** Escultura/relieve geográfico-matemático a pantalla completa (`full-bleed`) con iluminación de estudio, sin caja contenedora ni aspecto de dashboard.
- **Interacción:** Opcional (`Iniciar recorrido` o flecha `→` / `Espacio`; micro-acción discreta para pausar/omitir apertura).
- **Animación:** Revelación tipográfica ascendente con `clip-path: inset(0 0 100% 0)` → `0` en `cubic-bezier(0.23, 1, 0.32, 1)` y paneo mínimo de cámara (total ≤ 2.4 s, omisible).
- **Transición:** Fundido de contraste oscuro a lámina editorial clara hacia la pregunta de por qué existe este proyecto.
- **Fuente documental:** Anteproyecto p. 1 (Portada), Resumen (p. 2), §1–2; VIS `IMG-03`.

---

### Bloque 02 — Planteamiento del problema

#### Escena 02 — El doble desafío colombiano: territorio aéreo e información heterogénea
- **Qué se quiere comunicar:** Contexto colombiano (geografía diversa, dependencia de comunicaciones, expansión de UAV) y complejidad documental (fuentes dispersas que dificultan reconstruir hechos).
- **Qué debe entender el espectador:** El proyecto nace de dos problemas reales complementarios —observar el entorno aéreo y comprender información compleja— antes de hablar de productos o tecnología.
- **Texto principal:** *Comprender el entorno aéreo. Ordenar la complejidad documental.*
- **Texto complementario:** Diagnóstico conceptual (sin estadísticas inventadas) sobre orografía, comunicaciones, UAV y heterogeneidad de registros.
- **Elemento visual protagonista:** Díptico editorial de gran formato: lámina izquierda con cartografía vectorial abstracta de relieve andino y trayectorias conceptuales; lámina derecha con composición tipográfica de documentos dispersos que se alinean en una línea temporal al interactuar.
- **Interacción:** Toggle contextual único en el díptico (`Vista dispersa` ↔ `Lectura estructurada` mediante GSAP Flip).
- **Animación:** Trazado de curvas de nivel SVG + `Flip` al alternar ordenamiento documental.
- **Transición:** Las dos mitades convergen en el centro hacia la pregunta científica.
- **Fuente documental:** Anteproyecto — Planteamiento del problema (p. 2); VIS `IMG-54`, `IMG-57`.

#### Escena 03 — Pregunta científica, justificación y objetivos
- **Qué se quiere comunicar:** La pregunta literal de investigación, la justificación aplicada (evidencia comparativa y costos verificables antes de invertir), el objetivo general y los cinco objetivos específicos.
- **Qué debe entender el espectador:** Todo lo que sigue en la presentación existe para responder una pregunta científica verificable bajo control humano.
- **Texto principal:** *¿En qué medida la integración experimental de OSRF e IA puede mejorar la interpretación de información aérea y documental, la visualización de acontecimientos y la evaluación de hipótesis, bajo condiciones controladas y supervisión humana?*
- **Texto complementario:** Justificación + Objetivo general + los 5 Objetivos específicos numerados con su vínculo directo hacia SHIELD o INTELLIGENCE, más antecedentes teóricos (Skolnik, 2008; Russell & Norvig, 2021; NIST, 2023).
- **Elemento visual protagonista:** Lámina editorial tipográfica asimétrica con filetes de 1 px y resaltado interactivo de los 5 objetivos.
- **Interacción:** Selección directa sobre cada objetivo (1–5) para destacar su alcance y límite sin abrir modales.
- **Animación:** Aparición escalonada sutil (`30–60 ms` entre líneas) sin desplazamiento brusco.
- **Transición:** El centro de la pregunta (*OSRF + IA*) da paso al modelo conceptual en fondo oscuro.
- **Fuente documental:** Anteproyecto — Pregunta, Justificación, Objetivos y Marco conceptual (p. 2–3).

---

### Bloque 03 — Modelo OSRF + IA

#### Escena 04 — Un núcleo matemático común, dos líneas de investigación
- **Qué se quiere comunicar:** Rol específico de **OSRF** (núcleo matemático propio para patrones y reconstrucción), rol de la **IA** (interpretación contextual y diálogo comprensible), relación conceptual entre ambos, razón de las dos líneas independientes y qué permanece pendiente (formulación exacta, código y reproducibilidad).
- **Qué debe entender el espectador:** OSRF e IA no son lo mismo ni son productos terminados: son un núcleo propuesto cuya formulación técnica está pendiente de entrega y que se bifurca en dos productos con validaciones separadas.
- **Texto principal:** *Un núcleo matemático. Dos líneas de investigación.*
- **Texto complementario:** Definición diferenciada de OSRF, IA, elementos compartidos (visualización, trazabilidad, supervisión humana) y estado explícito de especificación pendiente.
- **Elemento visual protagonista:** Composición interactiva central (objeto 3D metabólico/nodal de estudio con equivalente SVG nítido) donde el núcleo *OSRF + IA* se proyecta hacia *SHIELD* (observación espacial) e *INTELLIGENCE* (investigación documental).
- **Interacción:** Selección directa sobre los nodos del diagrama (*Núcleo OSRF*, *Capa IA*, *Rama SHIELD*, *Rama INTELLIGENCE*, *Pendiente de entrega*) para leer el rol exacto sin abandonar la composición.
- **Animación:** Rotación serena y líneas de flujo SVG que enlazan núcleo → ramas; aviso elegante de metáfora visual no matemática.
- **Transición:** Zoom/desplazamiento hacia la rama izquierda (*OSRF SHIELD*).
- **Fuente documental:** Anteproyecto — Marco conceptual y §3–4 (p. 3–4).

---

### Bloque 04 — OSRF SHIELD

#### Escena 05 — OSRF SHIELD: propósito, alcance y las tres etapas propuestas
- **Qué se quiere comunicar:** Concepto de OSRF SHIELD como sistema integrado de monitoreo y evaluación conceptual de protección aérea, alcance experimental inicial vs. horizonte futuro, y la arquitectura completa de tres etapas coordinada bajo supervisión humana (`IMG-32`).
- **Qué debe entender el espectador:** SHIELD comprende tres etapas en su visión completa, pero solo la Etapa 1 (observación sintética y entorno virtual) integra el demostrador inicial; Etapas 2 y 3 son líneas futuras condicionadas.
- **Texto principal:** *OSRF SHIELD — Observar con claridad antes de proteger.*
- **Texto complementario:** Propósito de investigación, alcance inicial no operacional, y lectura continua de la arquitectura `Centro de Operaciones (OSRF+IA + Supervisión humana)` → Etapas 1, 2 y 3.
- **Elemento visual protagonista:** Secuencia visual horizontal/arquitectónica inspirada en `image32.png` que conecta el centro humano con las tres etapas en un único plano de lectura (no tres pestañas aisladas).
- **Interacción:** Selección directa sobre cualquier etapa en el diagrama para avanzar al detalle visual o explorar su rol en la secuencia.
- **Animación:** Despliegue continuo de las líneas de conexión desde el centro de supervisión hacia cada etapa.
- **Transición:** Enfoque directo sobre la Etapa 1 (el diorama del entorno virtual).
- **Fuente documental:** Anteproyecto §5–6 · VIS SHIELD `image32.png`.

#### Escena 06 — Etapa 1 SHIELD: Observación aérea y representación virtual
- **Qué se quiere comunicar:** Cómo se plantea el radar como línea de estudio para observación y cómo se traduce a un entorno virtual tridimensional comprensible, distinguiendo observado sintético, simulado y desconocido, con anotaciones y bitácora de revisión humana.
- **Qué debe entender el espectador:** Qué vería un técnico no especialista en el visor de Etapa 1: un entorno geográfico/arquitectónico ficticio donde cada evento tiene origen, fecha, estado de verificación y espacio para revisión humana —sin funciones reales de radar ni seguimiento militar.
- **Texto principal:** *Etapa 1 — Representación virtual para comprensión y revisión humana.*
- **Texto complementario:** Relación observación → registro → representación virtual → revisión humana; diferenciación observado / simulado / desconocido.
- **Elemento visual protagonista:** Maqueta 3D de estudio inspirada en `IMG-14` y `IMG-05` (relieve topográfico por curvas de nivel + volumen arquitectónico civil detallado + 3 eventos sintéticos trazables), con rótulo integrado *"Demostración conceptual · entorno ficticio · eventos sintéticos"*.
- **Interacción:** Arrastrar suavemente para explorar la maqueta y pulsar directamente sobre los 3 marcadores del escenario para consultar su ficha de origen/estado y registrar una observación humana ilustrativa en la misma lámina (sin 33 botones de iluminación/cámara/debug).
- **Animación:** Transición suave de encuadre al seleccionar cada marcador (`600–800 ms`, `cubic-bezier(0.77, 0, 0.175, 1)`).
- **Transición:** Desplazamiento editorial hacia el estudio normativo de las Etapas 2 y 3.
- **Fuente documental:** Anteproyecto §7–10 · VIS Etapa 1 (`IMG-04`–`IMG-14`).

#### Escena 07 — Etapas 2 y 3 SHIELD: Protección por RF y plataformas UAV (horizontes futuros)
- **Qué se quiere comunicar:** Qué proponen conceptualmente las Etapas 2 (protección por radiofrecuencia) y 3 (plataformas UAV bajo supervisión humana), qué riesgos electromagnéticos y restricciones jurídicas implican, y por qué quedan fuera del desarrollo experimental inicial. Incluyendo la precisión científica: que un UAV no responda a RF no prueba control por fibra óptica ni autonomía.
- **Qué debe entender el espectador:** JICHOC tiene una visión a futuro de tres etapas, pero demuestra madurez jurídica y científica al no prometer ni simular interferencia o interceptación sin marco legal, seguridad electromagnética ni validación previa.
- **Texto principal:** *Horizontes futuros bajo evaluación científica, jurídica y de seguridad.*
- **Texto complementario:** Alcance conceptual de Etapa 2 (espectro RF, protección de comunicaciones legítimas, seguridad electromagnética) y Etapa 3 (plataformas UAV supervisadas, separación observación/actuación).
- **Elemento visual protagonista:** Díptico editorial visual de gran formato con diagrama limpio de bandas del espectro y compuertas de autorización/seguridad (izquierda) + esquema arquitectónico de supervisión humana en plataformas UAV futuras (derecha).
- **Interacción:** Cambio fluido entre `Etapa 2 · Espectro RF` y `Etapa 3 · Plataformas UAV` dentro de la misma secuencia visual, manteniendo visibles las compuertas normativas.
- **Animación:** Revelado de ondas vectoriales amortiguadas y compuertas de seguridad humana.
- **Transición:** Cierre del capítulo SHIELD con sus criterios de validación.
- **Fuente documental:** Anteproyecto §11–14 · VIS Etapas 2 y 3 (`IMG-15`–`IMG-31`).

#### Escena 08 — Cierre SHIELD: Supervisión humana, criterios de validación y limitaciones
- **Qué se quiere comunicar:** Alcance experimental inicial (solo observador sintético), rol irrenunciable de la supervisión humana (responsabilidades, auditoría, separación de actuación), los 4 criterios de validación científica de SHIELD (§15) y limitaciones actuales.
- **Qué debe entender el espectador:** Qué significa validar SHIELD antes de pasar a campo o a futuras etapas.
- **Texto principal:** *Medir la comprensión y la consistencia antes de escalar.*
- **Texto complementario:** Cuatro criterios del Anteproyecto §15 + cuatro garantías de supervisión humana (§14) + limitaciones explícitas.
- **Elemento visual protagonista:** Composición editorial clara de contraste (fondo luminoso) con matriz de criterios y compuerta entre alcance inicial y líneas futuras.
- **Interacción:** Ninguna obligatoria (escena editorial limpia de síntesis para dar respiro al expositor).
- **Animación:** Revelado horizontal de líneas de criterio.
- **Transición:** Contraste hacia la segunda línea de investigación: *OSRF INTELLIGENCE*.
- **Fuente documental:** Anteproyecto §14–15.

---

### Bloque 05 — OSRF INTELLIGENCE

#### Escena 09 — OSRF INTELLIGENCE: El agente consultor y sus seis capacidades integradas
- **Qué se quiere comunicar:** Propósito de OSRF INTELLIGENCE como consultor investigativo con memoria contextual; explicación de la analogía acotada con *El Mentalista* (observación y razonamiento sin lectura de intenciones ni culpabilidad); y presentación unificada de las 6 capacidades (Observación, Reconocimiento de patrones, Razonamiento, Formulación de hipótesis, Simulación, Asesoramiento) como un solo ciclo continuo (`IMG-50`).
- **Qué debe entender el espectador:** INTELLIGENCE no es un chatbot genérico ni seis módulos inconexos: es un compañero investigativo que organiza, relaciona, hipotetiza y simula junto al investigador humano.
- **Texto principal:** *OSRF INTELLIGENCE — Un agente consultor. Seis capacidades en un mismo ciclo investigativo.*
- **Texto complementario:** Analogía acotada de observación y razonamiento + diferenciación frente a IA conversacional convencional (sin declarar superioridad sin pruebas) + lectura continua del ciclo de 6 pasos.
- **Elemento visual protagonista:** Composición continua SVG/editorial inspirada en `image50.png` (fuentes → núcleo OSRF+IA → ciclo de 6 capacidades → investigador humano) con díptico conceptual de la analogía.
- **Interacción:** Recorrer el ciclo de 6 capacidades directamente sobre la curva continua (cada paso actualiza la explicación contextual y resalta el tramo del flujo, sin 6 tarjetas sueltas).
- **Animación:** Pulso luminoso a lo largo del ciclo continuo de 6 estaciones.
- **Transición:** El flujo entra en un caso real de demostración: la interrupción del servicio de comunicaciones.
- **Fuente documental:** Anteproyecto §16–19 · VIS INTELLIGENCE §1–5 (`image50.png`, `image53.png`).

#### Escena 10 — Caso continuo (Etapas 1 y 2): Análisis documental, consultas y contraste de hipótesis
- **Qué se quiere comunicar:** Desarrollo unificado de las **Etapas 1 y 2** sobre **un mismo caso civil ficticio de interrupción de un servicio de comunicaciones**: exploración de documentos sintéticos (`DOC-01` Disponibilidad, `DOC-02` Mantenimiento, `DOC-03` Demanda), relaciones entre fuentes, vacíos detectados, consultas ilustrativas al agente y contraste de las tres hipótesis del anteproyecto (*A: Fallo técnico*, *B: Sobrecarga del servicio*, *C: Información insuficiente*).
- **Qué debe entender el espectador:** Cómo el agente enlaza citas concretas con hipótesis alternativas, explicita contradicciones y reconoce cuándo falta evidencia —sin inventar probabilidades ni culpar personas.
- **Texto principal:** *Caso demostrativo: interrupción de comunicaciones institucionales.*
- **Texto complementario:** Identificación visible *"Caso civil ficticio · consultas locales predefinidas · sin APIs externas"*.
- **Elemento visual protagonista:** Mesa de investigación integrada en tres carriles fluidos en un único lienzo:
  1. **Expediente y consulta** (abrir cualquiera de los 3 documentos sintéticos y lanzar las 4 consultas ilustrativas preparadas);
  2. **Mapa de relaciones** (ver cómo documentos, horas e incidencias se conectan);
  3. **Hipótesis A / B / C** (inspirado en `image41.png`, mostrando evidencias, contradicciones, vacíos y preguntas pendientes al seleccionar cada hipótesis).
- **Interacción:** Abrir documentos, alternar consultas ilustrativas e inspeccionar hipótesis A/B/C dentro de la misma escena continua (el público siente que investiga un solo caso, no cuatro apps).
- **Animación:** Resaltado sincronizado entre documento ↔ vínculo ↔ hipótesis (`cubic-bezier(0.23, 1, 0.32, 1)`).
- **Transición:** Botón/paso natural *"Proyectar hipótesis en simulación 4D →"* hacia la Escena 11 manteniendo el mismo caso.
- **Fuente documental:** Anteproyecto §20–23 y §26 · VIS `image41.png`, `IMG-57`–`IMG-59`.

#### Escena 11 — Caso continuo (Etapa 3): Reconstrucción espacio-temporal 4D y laboratorio de capacidad
- **Qué se quiere comunicar:** Cierre del mismo caso mediante **Simulación de situaciones y reconstrucción 4D**: explicación explícita de las dimensiones **X, Y, Z y T**, diferenciación visual entre *registro conocido*, *interpolación ilustrativa* y *segmento desconocido* en un nodo/edificio civil ficticio, más el **ejercicio aritmético ilustrativo de capacidad y demanda** (claramente independiente de OSRF) y los criterios de validación de INTELLIGENCE (§27).
- **Qué debe entender el espectador:** Para qué sirve llevar las hipótesis al espacio-tiempo 4D y cómo el investigador prueba supuestos de capacidad antes de concluir.
- **Texto principal:** *Del análisis documental al espacio-tiempo 4D (X, Y, Z, T).*
- **Texto complementario:** Leyenda clara de X/Y/Z/T + advertencia explícita de que los cálculos de capacidad/demanda son aritméticos convencionales y no resultados de OSRF.
- **Elemento visual protagonista:** Escena 3D/4D arquitectónica de calidad (inspirada en `IMG-37` capas estructurales y `IMG-49` plano espacio-temporal) con control limpio de línea temporal `T0–T4` y selector de vista `2D Planta ↔ 3D Volumétrico`, junto al módulo compacto de capacidad/demanda (`80 / 50` inicial).
- **Interacción:** Deslizar la línea temporal `T0–T4`, alternar vista `2D ↔ 3D`, y ajustar capacidad/demanda observando la variación inmediata sin valores fabricados.
- **Animación:** Despliegue vertical de niveles espaciales al pasar de 2D a 3D y codificación cromática/material por estado temporal (conocido / interpolado / desconocido).
- **Transición:** Ascenso de plano general hacia la integración de ambos productos en el Centro Tecnológico.
- **Fuente documental:** Anteproyecto §24–27 · VIS Etapa 3 (`IMG-37`, `IMG-42`–`IMG-49`, `IMG-62`–`IMG-64`).

---

### Bloque 06 — JICHOC TECHNOLOGY CENTER

#### Escena 12 — JICHOC TECHNOLOGY CENTER: Un espacio virtual de integración
- **Qué se quiere comunicar:** El centro virtual como convergencia operativa/expositiva de los cuatro componentes —**OSRF SHIELD**, **OSRF INTELLIGENCE**, **Simulation Lab** y **Research Center**— para comunicar avances y facilitar evaluación institucional (no como un tercer producto ni un centro operativo real).
- **Qué debe entender el espectador:** Cómo todo lo visto hasta ahora convive bajo un mismo techo conceptual para evaluación conjunta con CEDE6.
- **Texto principal:** *JICHOC TECHNOLOGY CENTER — Cuatro entornos integrados para evaluar la visión.*
- **Texto complementario:** Aclaración de entorno virtual conceptual (no centro existente) y síntesis de cada estación.
- **Elemento visual protagonista:** Composición editorial-espacial de gran formato (inspirada en `IMG-44` sin copiarla) que muestra las cuatro estaciones conectadas al núcleo OSRF+IA como un mapa arquitectónico vivo.
- **Interacción:** Al seleccionar una estación se previsualiza su rol y permite saltar directamente al demostrador correspondiente con retorno fluido.
- **Animación:** Iluminación focal de la estación seleccionada y atenuación sutil del resto.
- **Transición:** Paso hacia el rigor metodológico y el cronograma de ejecución.
- **Fuente documental:** Anteproyecto §28.

---

### Bloque 07 — Investigación y desarrollo

#### Escena 13 — Metodología, diseño experimental y rigor científico
- **Qué se quiere comunicar:** Cómo se investigará y validará la propuesta: diseño experimental mixto, conjuntos separados de desarrollo y evaluación, comparación bajo condiciones equivalentes frente a métodos de referencia, reporte con muestra/dispersión/limitaciones, criterios de validación, y **distinción explícita entre visión tecnológica, demostrador conceptual y validación científica** (sin TRL ni métricas inventadas).
- **Qué debe entender el espectador:** Que JICHOC distingue con honestidad qué es visión conceptual hoy, qué hace el demostrador y qué requerirá evidencia empírica mañana.
- **Texto principal:** *De la visión conceptual a la evidencia reproducible.*
- **Texto complementario:** Tres columnas estructurales de contraste (*Visión tecnológica* · *Demostrador conceptual* · *Validación científica requerida*) + principios metodológicos del Anteproyecto.
- **Elemento visual protagonista:** Diagrama SVG limpio de ruta metodológica (sin textos truncados, con geometría responsive y lectura amplia) acompañado de la tríada de estado científico.
- **Interacción:** Selección directa de cada fase metodológica o nivel de madurez probatoria para ampliar criterios.
- **Animación:** Trazado de línea SVG de izquierda a derecha sincronizado con el avance de lectura.
- **Transición:** De la metodología abstracta al horizonte temporal concreto de 18 meses.
- **Fuente documental:** Anteproyecto — Metodología de investigación, §15, §21, §27, Resultados esperados.

#### Escena 14 — Cronograma de 18 meses, recursos y marco normativo
- **Qué se quiere comunicar:** Plan preliminar de **18 meses en 5 fases** con entregables verificables (Tabla 1), equipo multidisciplinario propuesto (Tabla 2), restricciones presupuestarias (sin cotizaciones ni cifras comerciales anticipadas) y cumplimiento ético/normativo (**Ley 1581 de 2012**, **NIST AI RMF 1.0**, autoridades aeronáuticas y del espectro).
- **Qué debe entender el espectador:** Existe una hoja de ruta realista, acotada y jurídicamente responsable para pasar del anteproyecto a una prueba de concepto evaluable.
- **Texto principal:** *18 meses, cinco fases verificables y gobernanza normativa.*
- **Texto complementario:** Tabla 1 (Meses 1–3 a 15–18), Tabla 2 (4 roles de recursos) y marco normativo Ley 1581 + NIST AI RMF 1.0.
- **Elemento visual protagonista:** Cronograma horizontal continuo de 18 meses con hitos de entrega clara y banda inferior de gobernanza y recursos.
- **Interacción:** Seleccionar cualquiera de las 5 ventanas temporales para detallar actividad, entregable y compuerta de decisión.
- **Animación:** Barra temporal progresiva con desplazamiento horizontal suave.
- **Transición:** Hacia la mesa técnica y el cierre institucional.
- **Fuente documental:** Anteproyecto — Tablas 1 y 2, Recursos y presupuesto, Riesgos, ética y marco normativo (p. 10–12).

---

### Bloque 08 — Cooperación institucional

#### Escena 15 — Mesa técnica de cooperación y cierre
- **Qué se quiere comunicar:** Propuesta de cooperación por fases con CEDE6: mesa técnica inicial, definición conjunta de necesidades y requisitos, entrega/revisión de especificación OSRF, responsabilidades, acuerdos de propiedad intelectual, criterios de aceptación y próximos pasos —cerrando con la tesis inicial: *Dos productos. Un núcleo matemático. Una visión tecnológica.*
- **Qué debe entender el espectador:** El siguiente paso concreto es una mesa técnica exploratoria sin compromisos financieros previos, para definir conjuntamente si y cómo avanzar hacia una prueba de concepto.
- **Texto principal:** *Cooperación institucional · Dos productos. Un núcleo matemático. Una visión tecnológica.*
- **Texto complementario:** Hoja de ruta de la mesa técnica (requisitos, responsabilidades, PI, criterios de aceptación, próximos pasos) + datos institucionales de cierre (`Jimmy Charles Oviedo Cueto · JICHOC CONSULTORÍA S.A.S.`).
- **Elemento visual protagonista:** Composición simétrica a la apertura: retícula serena de próximos pasos a la izquierda y retorno de la pieza escultórica unificada de portada a la derecha, dejando la pantalla limpia para preguntas y respuestas.
- **Interacción:** Acceso discreto para reiniciar recorrido o abrir el *Technology Center* si la audiencia pide revisitar algún demostrador durante el Q&A.
- **Animación:** Reencuadre sereno hacia el estado inicial de la escultura (cierre circular).
- **Transición:** Fin de la presentación (permanece limpia en pantalla durante Q&A).
- **Fuente documental:** Anteproyecto §29–30 y Conclusiones generales (p. 10, 12).
