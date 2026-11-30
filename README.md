# JICHOC DEFENSE TECHNOLOGY — Presentación Inmersiva V2

Presentación institucional interactiva en español para **JICHOC CONSULTORÍA S.A.S.** (representada por **Jimmy Charles Oviedo Cueto**), dirigida al Departamento de Comunicaciones **CEDE6** del Ejército Nacional de Colombia. Implementada en la rama `feature/immersive-narrative-redesign-v2` bajo la dirección artística **Dirección B — Scientific Immersive Experience**, organizada en **8 bloques narrativos y 15 escenas protagonistas**, con **4 mundos tridimensionales en Three.js**, alternativa SVG 2D y funcionamiento **100 % offline**.

> **Alcance científico y documental:** Basada en `JICHOC_Anteproyecto_OSRF_SHIELD_INTELLIGENCE .docx` (fuente rectora) y `OSRF+IA SHIELD INTELLIGENCE.docx`. Expone una propuesta preliminar de I+D+i con escenarios ficticios e ilustrativos; no presenta equipos certificados, capacidades operativas ni resultados experimentales validados.

---

## Instalación y ejecución local (Offline)

Requisitos: **Node.js 22.12+** y **npm**.

```powershell
npm ci
npm run build
npm start
```

Abrir en el navegador: `http://127.0.0.1:4173/`.

Para ejecutar la verificación automatizada en Playwright (`1920×1080`, `1366×768`, `1280×720`, móvil y `4K`):

```powershell
npm test
```

Para llevar la entrega compilada a otro equipo **sin internet ni `node_modules`**, copie `dist/` y `scripts/serve.mjs` y ejecute `node scripts/serve.mjs --port 4173`.

---

## Controles del expositor

- `→` / `Espacio` / `←` / `Home` / `End`: navegar entre las 15 escenas (con respuesta inmediata y protección automática sobre inputs/sliders).
- `M`: abrir o cerrar el **Índice** (8 bloques / 15 escenas + conmutador de Movimiento reducido + Reiniciar recorrido).
- `T`: saltar al **JICHOC Technology Center** (Escena 12) con botón de retorno a la escena de origen.
- `N`: mostrar u ocultar las **Notas de ensayo** del expositor.
- `F`: alternar pantalla completa.
- `R`: reiniciar el estado de la escena interactiva actual.
- Micro-dock inferior derecho: acceso discreto a navegación, Índice, Centro, Notas, conmutador `3D / 2D` y pantalla completa.
