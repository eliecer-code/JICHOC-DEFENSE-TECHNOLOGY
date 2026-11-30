# Arquitectura implementada — JICHOC DEFENSE TECHNOLOGY (V2)

Estado al 30 de noviembre de 2026 (`feature/immersive-narrative-redesign-v2`).

## Decisión principal

Se conserva el stack ligero React 19.3 + TypeScript + Vite + GSAP 3.15.1 + Three.js 0.187.0 (cargado bajo demanda con `React.lazy`), aplicando **Ponytail** para eliminar archivos obsoletos y complejidad innecesaria:
- Consolidación de **28 escenas repetitivas** en **8 bloques narrativos y 15 escenas protagonistas** (`src/content/scenes.ts`).
- Consolidación de estilos en únicamente `src/styles/tokens.css` y `src/styles/app.css`.
- Eliminación del modo dual de scroll y de las barras fijas superior/inferior en favor de un motor de presentación limpio (`src/App.tsx` + `ScenePerimeter` en `src/components/PresenterChrome.tsx`).
- Cuatro mundos tridimensionales curados (`src/three/worlds/`): `andinoHorizon.ts`, `osrfManifold.ts`, `shieldDiorama.ts` y `reconstruction4D.ts`, con render bajo demanda para escenas estáticas y respaldo SVG equivalente en `src/components/Fallbacks2D.tsx`.

Sin backend, bases de datos, autenticación, llamadas a APIs externas, telemetría ni CDN. `scripts/serve.mjs` sirve exclusivamente `dist/` en `127.0.0.1` con CSP `default-src 'self'`.

## Estructura del proyecto

| Ruta | Responsabilidad |
|---|---|
| `src/App.tsx` | Motor de presentación por hash (`#01`–`#15`), atajos de teclado con guardas de foco y estado global. |
| `src/content/` | `types.ts`, `scenes.ts` (8 bloques / 15 escenas) y `fixtures.ts` (datos sintéticos fieles al Anteproyecto). |
| `src/scenes/` | `SceneRenderer.tsx` y los 8 módulos de bloque (`Block01Opening.tsx` … `Block08Cooperation.tsx`). |
| `src/three/` | `Stage3D.tsx` (ACESFilmic, PCFSoftShadowMap, raycasting, drag orbital, fallback WebGL) y los 4 mundos 3D. |
| `src/components/` | `PresenterChrome.tsx`, `SceneChrome.tsx`, `LazyStage3D.tsx`, `Fallbacks2D.tsx`, `SceneErrorBoundary.tsx`. |
| `src/motion/motion.ts` | Identidades de movimiento GSAP por bloque, `Flip` y trazado SVG progresivo. |
| `src/styles/` | `tokens.css` y `app.css` (Dirección B). |
| `public/fonts/` | Fuentes locales OFL `Sora`, `Manrope` y `JetBrains Mono`. |
| `docs/redesign/` | Documentación narrativa V2 (`AUDIT-V1.md`, `SOURCE-MAP.md`, `NARRATIVE.md`, `STORYBOARD.md`, `CONTENT.md`, `VISUAL-REFERENCES.md`, `ART-DIRECTIONS.md`). |
