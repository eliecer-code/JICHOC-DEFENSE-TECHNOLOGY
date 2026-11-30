# Direcciones Artísticas V2, Navegación Limpia y Composiciones de Referencia (`ART-DIRECTIONS.md`)

Evaluación y prototipado ejecutados con **Impeccable** (`impeccable concept-seed` referencia `seed:02c807241dfc237f` · `impeccable detect` limpio `[]` sobre `docs/redesign/comps`), **Emil Design Engineering** y **Ponytail**.

---

## 1. Principios extraídos de las referencias exploradas en navegador

Inspección directa mediante el subagente `browser` sobre los tres sitios solicitados:

| Referencia | Principios observados | Transferencia al rediseño V2 de JICHOC |
|---|---|---|
| `https://gsap.com/showcase/` | Dualidad tonal deliberada (escenario superior oscuro `#0E100F` + banda clara `#FFFCE1`), grilla limpia, aire generoso y barra superior reducida a marca + un botón de menú. | Alternar escenas de inmersión oscura (apertura, OSRF, SHIELD 3D) con láminas luminosas de lectura analítica (problema, hipótesis, metodología), eliminando la barra administrativa pesada. |
| `https://scroll-driven-animations.style/` | Minimalismo editorial, revelados por `clip-path`, modelo 3D protagonista con amplios márgenes negativos y **ausencia de barra superior**, sustituida por un **micro-dock de esquina** con divulgación progresiva. | Reemplazar las barras superior e inferior de V1 (`116 px` fijos) por un micro-dock discreto en la esquina inferior derecha (`Índice · Centro · Notas`) y un contador limpio `01 / 15` a la izquierda. |
| `https://sloshseltzer.com/` | Escenario *full-bleed* al 100% del viewport, tipografía display monumental, micro-etiquetas técnicas perimetrales y continuidad causal entre estados. | Sacar los objetos 3D de la «caja con botones» de V1 y llevarlos al lienzo completo (`100vw × 100vh`) con rótulos de procedencia y estado integrados en el perímetro. |

---

## 2. Propuesta de simplificación de la navegación (Sección 9)

La auditoría V1 reveló hasta **33 botones visibles** en una sola escena y **116 px** permanentes de barras superior e inferior. Para V2 se propone un **Modo Presentación Limpio** que dedica ~95 % de la pantalla al contenido:

1. **Eliminación de chrome permanente:** desaparecen la `TopBar` de 60 px y el `BottomControls` de 56 px.
2. **Perímetro discreto permanente (solo lectura rápida en sala):**
   - Arriba: capítulo actual (`04 · OSRF SHIELD`) a la izquierda y condición documental (`DEMOSTRACIÓN SINTÉTICA`) a la derecha en `11 px` monoespaciado de bajo peso visual.
   - Abajo izquierda: contador `06 / 15` + línea de progreso de `2 px` pegada al borde inferior + fuente documental breve (`Anteproyecto §7–10`).
   - Abajo derecha: un único **micro-dock** encapsulado (`Índice · Centro · Notas`) que abre el índice de capítulos (`M`), salta al *Technology Center* (`T`) o despliega las notas privadas del expositor (`N`), además de pantalla completa (`F`).
3. **Controles contextuales únicamente cuando aportan valor:**
   - Los controles de una demostración (ej. seleccionar marcadores `EV-01..03`, inspeccionar `DOC-01..03`, contrastar `Hipótesis A/B/C` o mover el tiempo `T0–T4` en 4D) viven **integrados dentro de la escena**, nunca en barras globales.
   - **Eliminados permanentemente:** botones de iluminación (*Estudio*, *Crepúsculo*, *Contraste*), *Wireframe*, múltiples botones de cámara, etiquetas técnicas internas y botones de *Reiniciar escena* en escenas editoriales no interactivas.
4. **Teclado inteligente para el expositor:**
   - `←` / `→` / `Espacio` cambian de escena con respuesta inmediata (`0 ms`, regla Emil Kowalski), protegidos automáticamente cuando el foco está dentro de un input, slider o tablist interactivo.
   - `Esc` cierra el índice o las notas y restaura el foco al activador.

---

## 3. Tres direcciones artísticas diferenciadas (con 12 composiciones reales a 1920×1080)

Galería interactiva 100 % offline en [docs/redesign/comps/index.html](file:///d:/Presentacion%20JICHOC/docs/redesign/comps/index.html).  
Todas las fuentes están empaquetadas localmente bajo licencia SIL OFL 1.1 en [docs/redesign/comps/fonts/](file:///d:/Presentacion%20JICHOC/docs/redesign/comps/fonts/) sin dependencias externas ni alertas de `impeccable detect`.

### Dirección A — Cinematic Defense Editorial
- **Concepto:** Monografía estratégica e institucional de alta dirección. Prioriza autoridad tipográfica, espacio negativo, filetes arquitectónicos de 1 px y sobriedad absoluta.
- **Tipografía:** `Source Serif 4` (display monumental + cursiva editorial para la tesis) + `Public Sans` + `JetBrains Mono`.
- **Paleta:** Obsidiana mineral (`#090D12`), piedra editorial cálida (`#EFECE5`), latón sobrio (`#C6A255`), tinta pizarra (`#161C24`).
- **Identidad de movimiento:** Máscaras `clip-path` ascendentes (`cubic-bezier(0.23, 1, 0.32, 1)`), trazado de filetes y diagramas vectoriales limpios, sin rebotes.
- **Capturas reales (1920×1080):**
  - Portada: [dir-a-01-portada.png](file:///d:/Presentacion%20JICHOC/artifacts/redesign-v2-comps/dir-a-01-portada.png)
  - Núcleo OSRF + IA: [dir-a-02-osrf.png](file:///d:/Presentacion%20JICHOC/artifacts/redesign-v2-comps/dir-a-02-osrf.png)
  - OSRF SHIELD: [dir-a-03-shield.png](file:///d:/Presentacion%20JICHOC/artifacts/redesign-v2-comps/dir-a-03-shield.png)
  - OSRF INTELLIGENCE: [dir-a-04-intelligence.png](file:///d:/Presentacion%20JICHOC/artifacts/redesign-v2-comps/dir-a-04-intelligence.png)

### Dirección B — Scientific Immersive Experience
- **Concepto:** Laboratorio óptico-volumétrico donde objetos 3D de estudio a pantalla completa (con iluminación PBR, sombras suaves, relieve topográfico por curvas de nivel y niveles 4D) protagonizan la explicación.
- **Tipografía:** `Sora` (geometría óptica) + `Manrope` + `JetBrains Mono`.
- **Paleta:** Azul abisal (`#050C14`), alabastro de laboratorio (`#F3F7FB`), cian óptico (`#5FB3DC`), ámbar técnico (`#DE9446` reservado exclusivamente a brechas desconocidas o especificación pendiente).
- **Identidad de movimiento:** Transiciones de cámara suaves (`600–800 ms`, `cubic-bezier(0.77, 0, 0.175, 1)`) al enfocar marcadores o avanzar en la línea temporal 4D, con degradación garantizada a diagrama SVG 2D.
- **Capturas reales (1920×1080):**
  - Portada: [dir-b-01-portada.png](file:///d:/Presentacion%20JICHOC/artifacts/redesign-v2-comps/dir-b-01-portada.png)
  - Núcleo OSRF + IA: [dir-b-02-osrf.png](file:///d:/Presentacion%20JICHOC/artifacts/redesign-v2-comps/dir-b-02-osrf.png)
  - OSRF SHIELD: [dir-b-03-shield.png](file:///d:/Presentacion%20JICHOC/artifacts/redesign-v2-comps/dir-b-03-shield.png)
  - OSRF INTELLIGENCE: [dir-b-04-intelligence.png](file:///d:/Presentacion%20JICHOC/artifacts/redesign-v2-comps/dir-b-04-intelligence.png)

### Dirección C — Technology Product Storytelling
- **Concepto:** Narrativa contemporánea de producto tecnológico con tipografía pesada condensada, bandas asimétricas de alto contraste y flujo secuencial de demostración integrado en el lienzo.
- **Tipografía:** `Archivo` (display 700/800) + `Hanken Grotesk` + `JetBrains Mono`.
- **Paleta:** Grafito de galería (`#0A0D13`), papel óptico (`#F9FBFD`), cobalto institucional (`#2864FF` en claro / `#76B2FF` en oscuro).
- **Identidad de movimiento:** Continuidad espacial tipo *Flip* y progresión horizontal de estados del caso único.
- **Capturas reales (1920×1080):**
  - Portada: [dir-c-01-portada.png](file:///d:/Presentacion%20JICHOC/artifacts/redesign-v2-comps/dir-c-01-portada.png)
  - Núcleo OSRF + IA: [dir-c-02-osrf.png](file:///d:/Presentacion%20JICHOC/artifacts/redesign-v2-comps/dir-c-02-osrf.png)
  - OSRF SHIELD: [dir-c-03-shield.png](file:///d:/Presentacion%20JICHOC/artifacts/redesign-v2-comps/dir-c-03-shield.png)
  - OSRF INTELLIGENCE: [dir-c-04-intelligence.png](file:///d:/Presentacion%20JICHOC/artifacts/redesign-v2-comps/dir-c-04-intelligence.png)

---

## 4. Comparativa y recomendación para aprobación visual

| Criterio | Dirección A (Editorial) | Dirección B (Scientific 3D) | Dirección C (Product Story) |
|---|---|---|---|
| **Autoridad ante audiencia institucional (CEDE6)** | Muy alta: sobria, sin aspecto de app comercial | Alta en demostradores; exige cuidar exceso visual | Media-alta: moderna, algo más cercana a producto SaaS |
| **Legibilidad en proyector 1080p / 4K** | Excelente contraste en piedra `#EFECE5` y obsidiana `#090D12` | Muy buena; texto sobre 3D requiere velos suaves | Excelente en papel `#F9FBFD` |
| **Claridad de OSRF SHIELD (Etapa 1) y 4D** | Buena, aunque menos inmersiva en 4D | **Sobresaliente**: diorama topográfico y capas 4D X/Y/Z/T reales | Buena en secuencia de etapas |
| **Continuidad narrativa de OSRF INTELLIGENCE** | Muy clara en formato folio de 3 carriles | Excelente en cierre 4D | Muy clara en flujo de 4 pasos |

### Recomendación propuesta: **Sistema Híbrido Coherente (A + B + C)**
1. **Gramática visual, ritmo editorial y tipografía de la Dirección A** (`Source Serif 4` + `Public Sans` + `JetBrains Mono`, paleta obsidiana `#090D12` / piedra cálida `#EFECE5` / latón `#C6A255`) para **Portada, Planteamiento del problema, Cierre de SHIELD, Metodología, Cronograma 18 meses y Cooperación institucional**. Garantiza seriedad institucional y cero apariencia de software administrativo.
2. **Escenarios 3D protagonistas de la Dirección B** (diorama topográfico por curvas de nivel en **OSRF SHIELD Etapa 1**, núcleo volumétrico en **OSRF + IA** y maqueta **4D X/Y/Z/T** en **OSRF INTELLIGENCE Etapa 3**) integrados a sangre completa dentro de esa misma paleta obsidiana/latón/azul técnico, con alternativa 2D SVG completa.
3. **Continuidad de demostración en un solo flujo de la Dirección C** aplicada a **OSRF INTELLIGENCE** (expediente documental ↔ grafo causal ↔ hipótesis A/B/C ↔ proyección 4D) y a la barra de secuencia arquitectónica de **OSRF SHIELD** (Etapas 1, 2 y 3).

> **Estado:** A la espera de la aprobación visual del propietario del proyecto antes de intervenir `src/` e implementar la V2 completa.
