# Dirección artística y movimiento — V2 (Dirección B)

Estado actualizado al 30 de noviembre de 2026 (`feature/immersive-narrative-redesign-v2`).

## Dirección visual aprobada: Dirección B — Scientific Immersive Experience

Tras la auditoría integral de V1 (`docs/redesign/AUDIT-V1.md`) y la evaluación comparativa de tres direcciones en `docs/redesign/ART-DIRECTIONS.md`, el propietario del proyecto aprobó la **Dirección B — Scientific Immersive Experience**:

- **Paleta oficial implementada (`src/styles/tokens.css`):**
  - Oscuro inmersivo (Abyssal Lab): fondo `#050C14`, superficie `rgba(9, 20, 34, 0.9)`, texto principal `#F0F6FC`, secundario `#B8CBE0`, acento óptico `#68BBE3`, ámbar técnico `#E49E52` (reservado para estado sintético, brechas desconocidas y especificación pendiente).
  - Claro analítico (Alabaster Lab): fondo `#F3F7FB`, superficie `rgba(255, 255, 255, 0.94)`, texto principal `#0E2235`, secundario `#2C4359`, acento `#18648D`, ámbar `#9E5A12`.
- **Tipografía local 100 % offline (`public/fonts/`, licencia SIL OFL 1.1) y escala virtual:**
  - Display: `Sora` (`400`, `600`, `700`)
  - Cuerpo: `Manrope` (`400`, `500`, `600`)
  - Datos y procedencia perimetral: `JetBrains Mono` (`400`, `500`)
  - Escala fluida para pantalla compartida en videollamada: `--text-meta` (`0.88–0.96rem`), `--text-sm` (`0.96–1.08rem`), `--text-body` (`1.04–1.2rem`), `--text-lead` (`1.12–1.34rem`), `--text-sub` (`1.22–1.56rem`), `--text-h2` (`1.24–1.52rem`), aplicadas mediante clases semánticas (`.t-meta`, `.t-sm`, `.t-body`, `.t-h2`).
- **Navegación y arquitectura de 3 filas sin solapamiento (`src/styles/app.css`):**
  - El contenedor `.deck` usa `grid-template-rows: auto minmax(0, 1fr) auto` sobre `100vh`: `TopPerimeter` (fila superior), `main.stage` con desplazamiento interno y estiramiento vertical (`display: flex; flex-direction: column; flex: 1 0 auto`) y `BottomPerimeter` con el **micro-dock** (`←`, `→`, `Índice`, `Centro`, `Notas`, `3D/2D`, `Reiniciar` solo en escenas interactivas, y `Pantalla completa`), evitando cualquier superposición sobre el contenido incluso en portátiles (`@media (max-height: 820px)` compacta espaciados conservando legibilidad `>= 15 px`).
  - Los mundos 3D (`.scene-bg-canvas`) sangran a pantalla completa (`z-index: 0`) detrás de las tres filas del grid.
  - Se cumplen las restricciones de **Impeccable** (`craft-floor.md`: cero eyebrows/kickers sobre titulares, cero bordes laterales gruesos, superficies de navegador tematizadas y `impeccable detect --json src` en `[]`).

## Sistema de movimiento (GSAP + Emil Design Engineering)

- Identidades de movimiento diferenciadas por bloque en `src/motion/motion.ts` (`opening-mask`, `problem-split`, `osrf-core`, `shield-sequence`, `intel-flow`, `center-hub`, `research-timeline`, `closing-return`), además de `Flip` en Bloque 02 y trazado SVG progresivo en Bloques 04 y 07.
- Curvas personalizadas `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` y `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.
- Los saltos directos por teclado (`←`, `→`, `Espacio`, `Home`, `End`) responden en `0 ms` (`instant = true`) sin bloquear al expositor.
- Respeto estricto de `prefers-reduced-motion: reduce`, selector manual en el índice, render 3D bajo demanda cuando no hay animación continua, pausa cuando la pestaña queda oculta y alternativa SVG 2D completa (`src/components/Fallbacks2D.tsx`).
