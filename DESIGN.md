# Dirección artística y movimiento — Recomposición Inmersiva V3 (`DESIGN.md`)

Estado actualizado al 1 de diciembre de 2026 (`feature/jichoc-immersive-feedback-v3`).

## Mundo visual comprometido: JICHOC Immersive Product Architecture (V3)

Recomposición integral de la presentación institucional de **JICHOC CONSULTORÍA S.A.S.** centrada en los productos que desarrollará (`OSRF SHIELD` y `OSRF INTELLIGENCE`), su núcleo tecnológico (`OSRF + IA`) y su ecosistema (`JICHOC TECHNOLOGY CENTER`), reduciendo la exposición a **9 láminas tridimensionales protagonistas**:

- **Paleta oficial V3 (`src/styles/tokens.css`):**
  - Fondo principal abisal: `#080F1C`
  - Azul profundo estructural: `#142638`
  - Azul tecnológico: `#3185B9`
  - Azul luminoso óptico: `#83B8D8` (`#B3D9EE` en estados activos)
  - Gris metálico: `#A6B4C3`
  - Blanco institucional: `#F4F6F8`
- **Tipografía local 100 % offline (`public/fonts/`, licencia SIL OFL 1.1):**
  - Display: `Sora` (`400`, `600`, `700`)
  - Cuerpo e interfaz: `Manrope` (`400`, `500`, `600`)
  - Contadores tabulares e índices: `JetBrains Mono` (`400`, `500`)
- **Composición espacial y protagonismo 3D (65 %–85 % del viewport):**
  - En las láminas de escenario completo (`01`, `02`, `03`, `05`, `06`, `08`), `.scene-bg-canvas` sangra a pantalla completa (`100vw × 100vh`) con velos radiales sutiles de legibilidad bajo los titulares y controles flotantes discretos en el borde inferior.
  - En las láminas controladas por mapas conceptuales (`04`, `07`, `09`), `.map-stage-grid` articula el diagrama interactivo (`34 %`) frente a un visor Three.js de gran formato (`66 %`) que responde instantáneamente a la selección sin paneles extensos de texto ni tarjetas repetitivas.
  - Se eliminaron todas las etiquetas perimetrales superiores e inferiores señaladas en el feedback del cliente, conservando únicamente el contador `01 / 09`, la indicación general `Visualización de la tecnología proyectada` y el micro-dock del expositor.
  - Cumplimiento verificado del piso de calidad **Impeccable** (`craft-floor.md` y `impeccable detect --json src` con `[]`): cero eyebrows sobre titulares, cero gradientes en texto, cero bordes laterales gruesos y superficies del navegador tematizadas (`::selection`, `scrollbar`, `caret-color`, `:focus-visible`).

## Sistema de movimiento (GSAP + Three.js + Emil Design Engineering)

- **9 identidades de entrada diferenciadas** en `src/motion/motion.ts` (`hero-reveal`, `portfolio-converge`, `core-radiate`, `shield-map-sync`, `terrain-ascend`, `stage-morph`, `cycle-orchestrate`, `spacetime-unfold`, `ecosystem-unite`).
- **Curvas personalizadas:** `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` y `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, feedback inmediato en botones (`scale(0.97)` en `:active`), escalas de entrada siempre `>= 0.96` y navegación instantánea por teclado (`0 ms`) sin bloquear al expositor.
- **Coordinación 3D en tiempo real:** GSAP interpola posiciones, escalas, intensidades lumínicas y coordenadas esféricas de cámara en `Stage3D.tsx`, con paralaje suave de cursor, rotación orbital, zoom por rueda (`wheel`), pausa automática en pestaña oculta y respeto estricto de `prefers-reduced-motion: reduce`.
