# JICHOC DEFENSE TECHNOLOGY — Immersive Scientific Experience

Presentación institucional interactiva en español para **JICHOC CONSULTORÍA S.A.S.**, orientada a la presentación ante el Departamento de Comunicaciones **CEDE6** del Ejército Nacional de Colombia. Implementada en la rama `feature/immersive-jichoc-experience` con **9 capítulos**, **28 escenas**, motor dual (**Modo Presentación** y **Modo Exploración**), **6 mundos tridimensionales procedurales en Three.js** bajo demanda con alternativa 2D SVG completa y **demostradores conceptuales locales** con funcionamiento 100 % offline.

> **Alcance científico y documental:** Este proyecto expone una propuesta de I+D+i en versión preliminar conceptual basada en `JICHOC_Anteproyecto_OSRF_SHIELD_INTELLIGENCE .docx` (fuente rectora). No presenta productos certificados, capacidades operativas demostradas, ecuaciones de OSRF ni resultados experimentales reales.

---

## Requisitos e instalación

- **Node.js 22.12+** y **npm**.
- Sin conexión a internet requerida una vez compilada (`dist/` incluye todas las fuentes WOFF2 locales, lógica, estilos y geometrías 3D).

```powershell
npm ci
npm run build
npm start
```

Abrir en el navegador: `http://127.0.0.1:4173/`.

Para ejecutar las pruebas automatizadas (requiere Chromium de Playwright instalado una vez con `npx playwright install chromium`):

```powershell
npm test
```

---

## Instrucciones para ejecutar en otro computador (Offline)

1. En el computador de origen (ya compilado), verifique que exista la carpeta `dist/` generada por `npm run build`.
2. Copie únicamente la carpeta `dist/` y el archivo `scripts/serve.mjs` a una carpeta del computador destino manteniendo la estructura:
   ```text
   jichoc-entrega/
   ├─ dist/
   └─ scripts/
      └─ serve.mjs
   ```
3. En el computador destino (con Node.js 22+ instalado y **sin necesidad de internet ni `node_modules`**), abra una terminal dentro de `jichoc-entrega/` y ejecute:
   ```powershell
   node scripts/serve.mjs --port 4173
   ```
4. Abra Chrome o Microsoft Edge en `http://127.0.0.1:4173/`.
5. Para máxima seguridad de sala, `serve.mjs` escucha exclusivamente en `127.0.0.1`, restringe el acceso únicamente al contenido de `dist/` y aplica `Content-Security-Policy: default-src 'self'`.

---

## Controles del expositor

- **Modalidades:** conmutador superior entre **Presentación** (pantalla fija por escena) y **Exploración** (scroll narrativo con riel de capítulos y aislamiento de rueda 3D).
- **Teclado en Presentación:**
  - `→` / `Espacio`: avanzar de escena (cuando el foco no esté en un botón, input o slider).
  - `←`: retroceder de escena.
  - `Home` / `End`: ir a la escena 01 o 28.
  - `M`: abrir o cerrar el **Índice** completo (9 capítulos / 28 escenas).
  - `T`: ir directamente al **JICHOC Technology Center** (Escena 21) con botón de retorno a la escena de origen.
  - `N`: mostrar u ocultar las **Notas de ensayo** privadas del expositor (ocultas por defecto).
  - `F`: alternar pantalla completa.
  - `R`: reiniciar el estado de la escena actual.
  - `Esc`: cerrar diálogos/notas o liberar el zoom 3D en modo Exploración.
- **Accesibilidad y degradación:** conmutador manual **Movimiento reducido** (además de respetar `prefers-reduced-motion: reduce`) y conmutador **Modo 3D / Modo 2D** con respaldo automático ante ausencia o pérdida de contexto WebGL.

---

## Estructura del código

| Ruta | Responsabilidad |
|---|---|
| `src/App.tsx` | Motor dual (Presentación / Exploración), atajos de teclado, foco, hash `#01`–`#28` y estado global. |
| `src/content/` | Contratos tipados (`types.ts`), las 28 escenas centralizadas (`scenes.ts`) y fixtures sintéticos (`fixtures.ts`). |
| `src/motion/motion.ts` | Sistema global de movimiento con GSAP (`ScrollTrigger`, `Flip`) y revelación progresiva SVG. |
| `src/three/` | `Stage3D.tsx` (cámara orbital acotada, raycasting, limpieza GPU) y mundos procedurales (`src/three/worlds/`). |
| `src/scenes/` | Implementación modular de los 9 capítulos (`Chapter01Opening.tsx` .. `Chapter09Cooperation.tsx`). |
| `src/components/` | `PresenterChrome.tsx`, `SceneChrome.tsx`, `LazyStage3D.tsx`, `Fallbacks2D.tsx`, `SceneErrorBoundary.tsx`. |
| `src/styles/` | `tokens.css`, `global.css`, `scenes.css`, `demos.css`. |
| `public/fonts/` | Fuentes locales `Space Grotesk`, `Inter` e `IBM Plex Mono` con licencias `OFL`. |
| `tests/presentation.spec.ts` | Suite Playwright en 1080p, 1366×768, 720p y 390×844. |

## Documentación del proyecto

- [Matriz de 28 escenas y fuentes](CONTENT_MATRIX.md)
- [Inventario de contenidos y 64 imágenes externas excluidas](CONTENT_INVENTORY.md)
- [Informe de QA y mediciones reales de rendimiento](QA_PERFORMANCE_REPORT.md)
- [Dependencias científicas pendientes](SCIENTIFIC_DEPENDENCIES.md)
- [Arquitectura técnica](ARCHITECTURE.md) · [Dirección artística](DESIGN.md) · [Plan de implementación](IMPLEMENTATION_PLAN.md)
