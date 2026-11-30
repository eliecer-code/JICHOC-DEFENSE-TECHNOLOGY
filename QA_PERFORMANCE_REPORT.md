# Informe de QA y Rendimiento — JICHOC DEFENSE TECHNOLOGY

Fecha de medición: 30 de noviembre de 2026 (`feature/immersive-jichoc-experience`).

## 1. Compilación y pesos medidos (`npm run build`)

Comando ejecutado: `tsc --noEmit && vite build` (Vite 8.4.0, TypeScript 7.0.2). Resultado: **0 errores de tipos, build exitoso en 577 ms**.

| Artefacto en `dist/` | Tamaño sin comprimir | Tamaño gzip | Observación |
|---|---|---|---|
| `dist/index.html` | 0.85 kB | 0.51 kB | HTML base con CSP local compatible |
| `dist/assets/index-*.css` | 26.60 kB | 5.58 kB | Tokens, tipografía, escenas y demostradores |
| `dist/assets/index-*.js` | 492.86 kB | 159.05 kB | React 19 + GSAP + motor + 28 escenas (≤250 kB gzip) |
| `dist/assets/Stage3D-*.js` | 748.19 kB | 189.44 kB | Three.js diferido bajo demanda con `React.lazy` |

## 2. Cobertura Playwright (`npm test`)

Ejecución completa sobre el servidor local estático (`node scripts/serve.mjs --port 4173`) en **4 resoluciones / proyectos**:
- `chromium-1080p` (`1920 × 1080`)
- `chromium-1366` (`1366 × 768`)
- `chromium-720p` (`1280 × 720`)
- `chromium-mobile` (`390 × 844`)

Resultado observado: **36 de 36 pruebas aprobadas** en 2.6 min, **0 errores de consola**, **0 errores no controlados (`pageerror`)** y **0 desbordamientos horizontales**.

| Bloque verificado | Estado en 4 resoluciones | Detalle verificado |
|---|---|---|
| Seguridad y CSP local | 4/4 | `default-src 'self'`, `404` fuera de `dist/` (`/PRODUCT.md`), `405` en `POST`, fuentes locales `200` |
| Navegación 28 escenas | 4/4 | Recorrido completo `#01`–`#28` con teclado (`ArrowRight`, `ArrowLeft`, `Home`, `End`) |
| Índice, notas y retorno | 4/4 | Diálogo de índice (`Escape` restaura foco), notas ocultas por defecto, salto a Sc21 y retorno a origen |
| Guardas de foco en controles | 4/4 | `ArrowLeft`/`ArrowRight`/`Space` dentro de `<input>` y `<input type="range">` no disparan cambio de escena |
| Demostradores Sc03–Sc11 | 4/4 | Capas 3D, GSAP Flip Sc04, conceptos OSRF + restricción Sc06, wireframe/iluminación/reinicio Sc10, revisión Sc11 |
| Demostradores INTELLIGENCE | 4/4 | Dossiers Flip Sc15, 4 consultas + citas + consulta desconocida + reinicio Sc16, grafo Sc17, matriz Sc18 |
| Simulation Lab Sc19–Sc20 | 4/4 | Vistas 4D y pasos `T0`–`T4`; valores iniciales `80/50 → 50 u, 100 %, 30 u`, `demanda = 0` («No aplica») y reinicio |
| Modo Exploración, Fullscreen, WebGL fallback, Reduced Motion, Offline | 4/4 | Cambio Presentación ↔ Exploración, fullscreen desktop, fallback 2D SVG sin WebGL, `prefers-reduced-motion`, 0 solicitudes externas |
| Capturas reales | 4/4 | Capturas sin recorte ni desbordamiento en escenas clave (`artifacts/screenshots/`) |

## 3. Tiempos medidos en Chromium headless (`1920 × 1080`, `artifacts/perf-sample.json`)

- **Tiempo de navegación hasta título visible + fuentes + 2 `rAF`** en escenas sin WebGL (Sc14, Sc16, Sc17, Sc18, Sc20, Sc25): **83 ms – 133 ms**.
- **Tiempo con inicialización de escena WebGL (software SwiftShader en headless)**: **326 ms – 1152 ms** (incluyendo carga inicial de página en frío en Sc01: `1152 ms`).
- **Muestra `requestAnimationFrame` en Escena 06 (500 ms)**: promedio **32.38 ms/frame** (~30.9 FPS bajo renderizado WebGL por software en entorno headless sin GPU dedicada).
- **Límites de la medición**: estas cifras corresponden a Chromium headless en la estación de desarrollo con WebGL por software, no al portátil o proyector institucional final con GPU de hardware. El rendimiento objetivo (~60 FPS) debe validarse físicamente durante el ensayo de sala.

## 4. Auditoría estructural Trail Code

Comando ejecutado: `trail build` y `trail map` (`DO_NOT_TRACK=1`).
- **34 archivos analizados**, **158 nodos** (84 funciones, 34 archivos, 19 interfaces, 13 métodos, 7 tipos, 1 clase), **309 aristas**.
- Separación verificada entre `src/content/`, `src/motion/`, `src/three/`, `src/components/` y `src/scenes/`.

## 5. Pendientes de verificación en equipo destino

1. Ensayo presencial en equipo portátil y proyector 16:9 (1080p/4K) para medir FPS con GPU real y legibilidad a distancia de sala.
2. Recepción y validación científica de la formulación matemática OSRF, código reproducible y resultados experimentales (ver `SCIENTIFIC_DEPENDENCIES.md`).
3. Entrega del manual de marca definitivo y activos visuales propios autorizados de JICHOC CONSULTORÍA S.A.S.
