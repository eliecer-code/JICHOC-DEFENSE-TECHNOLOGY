# Plan de implementación ejecutado — Recomposición Inmersiva V3 (`IMPLEMENTATION-PLAN.md`)

## 1. Objetivos y alcance

Transformar la presentación de **JICHOC DEFENSE TECHNOLOGY** de una exposición académica de 15 láminas a una **experiencia tecnológica inmersiva, cinematográfica e interactiva de 9 láminas**, centrada en los productos que **JICHOC CONSULTORÍA S.A.S.** desarrollará (`OSRF SHIELD` y `OSRF INTELLIGENCE`), su núcleo común (`OSRF + IA`) y su ecosistema (`JICHOC TECHNOLOGY CENTER`), cumpliendo el 100 % de las observaciones del documento `Primera y demás laminas de la presentación.pdf` y las reglas de integridad de `AGENTS.md`.

### Restricciones innegociables
- **Integridad:** Lenguaje institucional orientado al futuro (*desarrollará, integrará, permitirá, contemplará*), sin presentar sistemas futuros como operativos ni inventar ecuaciones, métricas, resultados, sensores reales, coordenadas ni capacidades de interceptación/interferencia. Rótulo general sobrio: `Visualización de la tecnología proyectada`.
- **100 % Offline y Privacidad:** Cero CDN, cero fuentes remotas, cero telemetría, CSP `default-src 'self'`.
- **Three.js real en las 9 láminas:** Ninguna imagen PNG/GIF/stock ni cubos placeholder como protagonistas; geometrías procedurales ricas (`BufferGeometry`, `InstancedMesh`, `ShaderMaterial`, `MeshPhysicalMaterial`, `TubeGeometry`, `ExtrudeGeometry`, `EdgesGeometry`) con iluminación cinematográfica y movimiento continuo coordinado con GSAP.

---

## 2. Mapa de cambios por lámina (15 → 9)

| Nueva ID | Título en V3 | Origen V2 | Escena Three.js protagonista | Componentes DOM / Interacción |
|---|---|---|---|---|
| `01` | `JICHOC DEFENSE TECHNOLOGY` | `01` (refinada) | `heroCoreWorld.ts`: núcleo geométrico facetado metálico, superficies curvas orbitales, anillos giroscópicos, partículas espaciales y líneas 3D con paralaje de cursor. | Apertura limpia sin etiquetas rojas; subtítulo + firma `JICHOC CONSULTORÍA S.A.S.` + acción `Explorar portafolio →` con transición hacia Lámina 02. |
| `02` | `Nuestro portafolio tecnológico` | Reemplaza `02` | `portfolioWorld.ts`: composición dual en el mismo espacio 3D — a babor `OSRF SHIELD` (relieve topográfico + arquitectura iluminada + domo orbital) y a estribor `OSRF INTELLIGENCE` (núcleo documental + nodos + enlaces luminosos). | Hover sobre cada producto (3D raycast o selector limpio) destaca iluminación, desplaza cámara suavemente y revela nombre/síntesis; clic navega a `#04` o `#07`. Sin tarjetas comerciales genéricas. |
| `03` | `Un núcleo matemático. Dos plataformas tecnológicas.` | `04` (depurada) | `osrfCoreWorld.ts`: núcleo central OSRF + malla orbital IA con pulsos lumínicos, partículas en flujo y puentes tubulares hacia dos estructuras tridimensionales secundarias (`SHIELD` arquitectónico e `INTELLIGENCE` nodal). | Eliminados los 3 paneles/botones rojos (`ESPECIFICACIÓN PENDIENTE`, `Pendiente científico`, etc.). Selector discreto de enfoque (`Núcleo OSRF + IA`, `OSRF SHIELD`, `OSRF INTELLIGENCE`) integrado con raycasting 3D. |
| `04` | `OSRF SHIELD` | `05` (recompuesta) | `shieldStagesWorld.ts`: visor 3D de gran formato que alterna mediante transición GSAP entre **Etapa 01** (maqueta arquitectónica y relieve), **Etapa 02** (ondas y barras RF 3D) y **Etapa 03** (plataforma aérea UAV 3D). | Se conserva el mapa SVG izquierdo de las 3 etapas como controlador principal; se elimina el panel derecho de texto y se reemplaza por el visor Three.js con indicador limpio de etapa activa y acceso directo a detalle (`#05` / `#06`). |
| `05` | `Observación aérea y representación virtual del entorno` | `06` (mejorada) | `virtualEnvironmentWorld.ts`: complejo arquitectónico ficticio de alta riqueza sobre terreno con relieve continuo, terrazas, múltiples edificios con fachadas acristaladas, torres de comunicación, caminos iluminados, vegetación estilizada (`InstancedMesh`), sombras suaves y barrido ambiental. | Eliminados los párrafos en rojo y la bitácora textual. Protagonismo 80 % del modelo 3D con rotación orbital, zoom por rueda, 3 vistas arquitectónicas discretas (`Panorámica`, `Complejo central`, `Corredor elevado`) y restablecer vista. |
| `06` | `Etapas de desarrollo tecnológico` | `07` (refactorizada) | `rfAndUavWorld.ts`: **Escena A (Radiofrecuencia)** recrea en 3D tiempo real la envolvente de paquetes de ondas/barras luminosas de la pág. 4 del PDF con `InstancedMesh` + `ShaderMaterial` de ondas curvas; **Escena B (Plataformas UAV)** presenta un cuadricóptero/plataforma aérea industrial genérica detallada con materiales físicos y rotores animados sobre plinto de estudio. | Eliminadas tablas y textos extensos. Solo título, conmutador interactivo `Tecnología de radiofrecuencia` / `Plataformas UAV` y exploración directa 3D con transición fluida GSAP. |
| `07` | `OSRF INTELLIGENCE` | `09` (recompuesta) | `intelligenceCycleWorld.ts`: visor 3D unificado con 6 estados geométricos diferenciados (01 Documentos 3D organizados, 02 Agrupación de patrones por partículas/poliedros, 03 Grafo analítico 3D, 04 Árbol ramificado de hipótesis, 05 Capas arquitectónicas espacio-temporales, 06 Convergencia de fuentes en síntesis documental). | Eliminado el bloque introductorio en rojo y la sección verde de analogía. El ciclo interactivo de 6 capacidades controla directamente la transformación tridimensional y actualiza el título/síntesis breve de la capacidad activa. |
| `08` | `Simulación y reconstrucción espacio-temporal 4D` | `11` (depurada) | `simulation4DWorld.ts`: estructura arquitectónica multinivel de alta precisión con losas transparentes (`MeshPhysicalMaterial`), núcleos estructurales, ejes `X · Y · Z` y plano lumínico `T`, animada en secuencia continua de 6 fases (integrado → separación de capas → estructura 3D → evolución temporal → reorganización → reintegración). | Eliminados selectores 2D/3D, botones T0..T4, sliders y ejercicio aritmético en rojo. Protagonismo 82 %+ de la animación 3D con exploración libre (drag/zoom) y botón discreto de `Pausar / Reanudar secuencia` + indicador sutil de fase activa. |
| `09` | `JICHOC TECHNOLOGY CENTER` | `12` (cierre) | `techCenterWorld.ts`: visor 3D integrador que al seleccionar cada nodo muestra su representación 3D animada (`OSRF SHIELD`, `OSRF INTELLIGENCE`, `Simulation Lab`, `Research Center` con estaciones científicas orbitales) y ofrece el estado de **Unidad tecnológica** con los 4 subsistemas orbitando en armonía alrededor del núcleo `OSRF + IA`. | Eliminado el texto verde y la tabla derecha en rojo. El mapa radial izquierdo con `OSRF + IA` y sus 4 nodos controla directamente el visor Three.js y permite cerrar en la vista integrada del ecosistema. |

**Láminas eliminadas:** antiguas `03`, `08`, `10`, `13`, `14` y `15` (y sus módulos obsoletos `Block02Problem.tsx`, `Block07Research.tsx`, `Block08Cooperation.tsx`).

---

## 3. Arquitectura Three.js y estrategia de reutilización (Ponytail)

Se mantiene la arquitectura limpia de `src/three/` sin introducir dependencias externas innecesarias (Three.js `0.187.0` + GSAP `3.15.1` ya instalados cubren el 100 % de las capacidades con máximo control sobre memoria GPU y cero sobrecarga de reconciliador adicional):

```text
src/
├── App.tsx                       # Motor de 9 láminas (#01–#09), atajos y estado global
├── components/
│   ├── PresenterChrome.tsx       # Perímetro minimalista sin tags rojos + índice de 9 láminas
│   ├── SceneChrome.tsx           # Iconografía vectorial uniforme
│   ├── LazyStage3D.tsx           # Carga diferida del motor WebGL
│   ├── Fallbacks2D.tsx           # Respaldo visual de emergencia sin WebGL para las 9 láminas
│   └── SceneErrorBoundary.tsx    # Aislamiento de fallos por escena
├── content/
│   ├── types.ts                  # Contratos tipados V3
│   ├── scenes.ts                 # Definición de las 9 láminas y notas de expositor
│   └── portfolioData.ts          # Datos limpios orientados a producto (sin jerga académica)
├── motion/
│   └── motion.ts                 # 9 identidades de movimiento diferenciadas con GSAP
├── scenes/
│   ├── SceneRenderer.tsx         # Enrutador de las 9 láminas
│   ├── Slide01Hero.tsx
│   ├── Slide02Portfolio.tsx
│   ├── Slide03OsrfCore.tsx
│   ├── Slide04ShieldOverview.tsx
│   ├── Slide05VirtualEnv.tsx
│   ├── Slide06RfAndUav.tsx
│   ├── Slide07Intelligence.tsx
│   ├── Slide08Simulation4D.tsx
│   └── Slide09TechCenter.tsx
└── three/
    ├── types.ts                  # Contratos de cámara, hover, selección y ciclo de vida
    ├── Stage3D.tsx               # Motor WebGL único por vista: orbit, zoom, paralaje cursor, raycast hover/click, liberación GPU
    ├── shared/
    │   └── builders.ts           # Primitivas 3D reutilizables: materiales metálicos/físicos, iluminación de estudio, terreno/arquitectura SHIELD, tren de ondas RF, modelo UAV genérico, clúster documental INTELLIGENCE, torre multicapa 4D y estación Research Center
    └── worlds/
        ├── heroCoreWorld.ts
        ├── portfolioWorld.ts
        ├── osrfCoreWorld.ts
        ├── shieldStagesWorld.ts
        ├── virtualEnvironmentWorld.ts
        ├── rfAndUavWorld.ts
        ├── intelligenceCycleWorld.ts
        ├── simulation4DWorld.ts
        └── techCenterWorld.ts
```

### Reutilización inteligente (`src/three/shared/builders.ts`)
Siguiendo **Ponytail** y la Sección 19 del brief, `builders.ts` encapsula constructores modulares de grupos `THREE.Group` parametrizables en escala y nivel de detalle:
- `createArchitecturalCompound()` → reutilizado y escalado entre Lámina 02 (Portafolio SHIELD), Lámina 04 (SHIELD Etapa 01), Lámina 05 (Visor detallado de observación aérea) y Lámina 09 (Tech Center nodo SHIELD).
- `createRfWaveField()` → reutilizado entre Lámina 04 (SHIELD Etapa 02) y Lámina 06 (Escena A Radiofrecuencia).
- `createGenericUavAssembly()` → reutilizado entre Lámina 04 (SHIELD Etapa 03) y Lámina 06 (Escena B Plataformas UAV).
- `createIntelligenceKnowledgeCluster()` → reutilizado entre Lámina 02 (Portafolio INTELLIGENCE), Lámina 03 (estructura secundaria derecha) y Lámina 09 (Tech Center nodo INTELLIGENCE).
- `createLayered4DStructure()` → reutilizado entre Lámina 07 (Capacidad 05), Lámina 08 (Protagonista Simulación 4D) y Lámina 09 (Tech Center nodo Simulation Lab).

---

## 4. Estrategia de animaciones, dirección artística y rendimiento

- **Paleta oficial V3 (`src/styles/tokens.css`):**
  - `--bg: #080F1C`, `--bg-deep: #142638`, `--accent-tech: #3185B9`, `--accent: #83B8D8`, `--muted: #A6B4C3`, `--fg: #F4F6F8`.
  - Atmósfera inmersiva oscura continua en las 9 láminas para garantizar continuidad espacial y protagonismo del 65 %–85 % a las composiciones WebGL.
- **Movimiento diferenciado (GSAP + Emil Design Engineering):**
  - 9 identidades de entrada distintas (`hero-reveal`, `portfolio-converge`, `core-radiate`, `shield-map-sync`, `terrain-ascend`, `stage-morph`, `cycle-orchestrate`, `spacetime-unfold`, `ecosystem-unite`).
  - Transiciones internas de estado en Three.js interpoladas mediante `gsap.to()` sobre posiciones, escalas, opacidades, `emissiveIntensity`, parámetros de ondas y coordenadas esféricas de cámara (`power3.inOut` / `--ease-out`), siempre interrumpibles y sin bloquear el avance por teclado (`instant = true`).
  - Soporte completo para `prefers-reduced-motion: reduce` (congela rotaciones continuas y saltos de cámara a estado estable conservando legibilidad e interacción).
- **Rendimiento WebGL:**
  - Un único `WebGLRenderer` activo a la vez; `devicePixelRatio` acotado a `Math.min(dpr, 1.75)` (`1.0` en modo ligero).
  - Uso de `InstancedMesh` para barras de radiofrecuencia, partículas orbitales y vegetación arquitectónica (reduciendo draw calls a una fracción mínima).
  - Pausa automática cuando `document.hidden` o fuera de intersección; limpieza exhaustiva (`geometry.dispose()`, `material.dispose()`, `renderer.forceContextLoss()`) verificada en pruebas.

---

## 5. Fases de ejecución y verificación

1. **Fase 1:** Creación de rama `feature/jichoc-immersive-feedback-v3`, captura Playwright de las 15 láminas V2 (`artifacts/v3-comparison/before/`) y documentación en `docs/recomposition/`.
2. **Fase 2:** Reducción estructural a 9 láminas, limpieza del perímetro de navegación y auditoría léxica automatizada cero-términos-académicos-prohibidos.
3. **Fase 3:** Mejora de `Stage3D.tsx` (zoom por rueda, paralaje de cursor, hover raycast) y biblioteca modular `src/three/shared/builders.ts`.
4. **Fase 4:** Implementación de Láminas `01`, `02` y `03`.
5. **Fase 5:** Implementación de Láminas `04`, `05` y `06` (OSRF SHIELD).
6. **Fase 6:** Implementación de Lámina `07` (OSRF INTELLIGENCE — 6 capacidades 3D).
7. **Fase 7:** Implementación de Láminas `08` (Simulación 4D) y `09` (JICHOC TECHNOLOGY CENTER + cierre unificado).
8. **Fase 8:** Auditoría visual con Impeccable (`impeccable detect --json src`) y refinamiento de materiales, composición y microinteracciones con Emil Design Engineering.
9. **Fase 9:** Suite completa de pruebas Playwright (1920×1080, 1366×768, 4K, teclado, estados interactivos, offline CSP, reduced motion, liberación WebGL y auditoría de palabras prohibidas) + medición de FPS/tiempos reales.
10. **Fase 10:** Build de producción, actualización de `export-pdf.mjs`, capturas finales comparativas (`artifacts/v3-comparison/after/`), reconstrucción del mapa Trail Code (`trail build`), commits por fases y publicación de `feature/jichoc-immersive-feedback-v3` en `origin`.
