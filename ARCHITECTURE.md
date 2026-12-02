# Arquitectura implementada — JICHOC DEFENSE TECHNOLOGY (V3)

Estado al 1 de diciembre de 2026 (`feature/jichoc-immersive-feedback-v3`).

## Decisión arquitectónica (Ponytail)

Se mantiene el stack liviano y autónomo **React 19.3 + TypeScript + Vite + GSAP 3.15.1 + Three.js 0.187.0** (cargado bajo demanda con `React.lazy`), aplicando **Ponytail** para reutilizar geometrías/materiales y evitar múltiples contextos WebGL simultáneos:

- **9 láminas principales (`#01`–`#09`)** definidas en `src/content/scenes.ts` y `src/content/portfolioData.ts`, orientadas a los productos proyectados (`OSRF SHIELD`, `OSRF INTELLIGENCE`) y al cierre unificado en `JICHOC TECHNOLOGY CENTER`.
- **Un único contexto WebGL activo por lámina (`src/three/Stage3D.tsx`)** con `ACESFilmicToneMapping`, `PCFSoftShadowMap`, rotación orbital por arrastre, zoom suave con rueda (`wheel`), paralaje amortiguado al cursor, raycasting para `hover` y `click` sobre objetos 3D, liberación completa de recursos GPU (`dispose` + `forceContextLoss`) y degradación limpia ante pérdida de contexto (`Fallbacks2D.tsx`).
- **Biblioteca tridimensional reutilizable (`src/three/shared/builders.ts`)** que comparte entre láminas el terreno paramétrico y complejo arquitectónico de SHIELD, el campo generativo de ondas y barras RF (`InstancedMesh` + `ShaderMaterial`), la plataforma aérea UAV genérica, el clúster documental de INTELLIGENCE, la estructura multicapa 4D y el nodo `Research Center`.
- **100 % Offline y CSP estricta:** `scripts/serve.mjs` entrega exclusivamente `dist/` sobre `127.0.0.1` con `default-src 'self'`, cero CDN, cero fuentes remotas y cero telemetría.

## Estructura del proyecto

| Ruta | Responsabilidad |
|---|---|
| `src/App.tsx` | Motor de navegación de 9 láminas (`#01`–`#09`), atajos de teclado del expositor y estado global. |
| `src/content/` | `types.ts`, `scenes.ts` (9 láminas) y `portfolioData.ts` (datos estructurados de productos, etapas y capacidades). |
| `src/scenes/` | `SceneRenderer.tsx` y las 9 vistas (`Slide01Hero.tsx` … `Slide09TechCenter.tsx`). |
| `src/three/` | `Stage3D.tsx`, `shared/builders.ts` y los 9 mundos tridimensionales en `src/three/worlds/`. |
| `src/components/` | `PresenterChrome.tsx`, `SceneChrome.tsx`, `LazyStage3D.tsx`, `Fallbacks2D.tsx` y `SceneErrorBoundary.tsx`. |
| `src/motion/motion.ts` | 9 identidades de movimiento GSAP y revelado progresivo de conectores SVG. |
| `src/styles/` | `tokens.css` y `app.css` (paleta y composición inmersiva V3). |
| `docs/recomposition/` | Auditoría, matriz de feedback del cliente, plan de implementación, inventario 3D y criterios de aceptación V3. |
