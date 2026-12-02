# JICHOC DEFENSE TECHNOLOGY — Experiencia Inmersiva V3

Presentación tecnológica inmersiva e interactiva en tiempo real para **JICHOC CONSULTORÍA S.A.S.**, construida en la rama `feature/jichoc-immersive-feedback-v3` siguiendo las observaciones del cliente (*Client Feedback V3*). Presenta mediante **9 láminas tridimensionales renderizadas en Three.js + GSAP** la visión tecnológica, el núcleo común `OSRF + IA`, las plataformas proyectadas **OSRF SHIELD** y **OSRF INTELLIGENCE**, la simulación espacio-temporal **4D (X · Y · Z · T)** y la integración del ecosistema en **JICHOC TECHNOLOGY CENTER**.

> **Indicación de alcance:** *Visualización de la tecnología proyectada.* La presentación comunica la arquitectura y capacidades que JICHOC desarrollará, funcionando **100 % offline** sin servicios externos, sensores reales ni afirmaciones de operación actual.

---

## Ejecución local (100 % Offline)

Requisitos: **Node.js 22.12+** y **npm**.

### Modo desarrollo interactivo
```powershell
npm install
npm run dev
```

### Compilación de producción y servidor local con CSP estricto
```powershell
npm run build
npm start
```
Abrir en el navegador: `http://127.0.0.1:4173/`.

### Ejecución de la suite de pruebas (Playwright)
```powershell
npm test
```
Ejecuta las validaciones de las 9 láminas, escenas Three.js, interacciones de mapas/ciclos, auditoría léxica, accesibilidad (`prefers-reduced-motion`), liberación WebGL, operación offline y resoluciones `1920×1080`, `1366×768`, `1280×720`, móvil y `4K`.

---

## Estructura de las 9 láminas

1. **01 · JICHOC DEFENSE TECHNOLOGY** — Apertura cinematográfica con núcleo geométrico metálico, anillos orbitales y transición al portafolio.
2. **02 · Nuestro portafolio tecnológico** — Composición 3D interactiva de `OSRF SHIELD` y `OSRF INTELLIGENCE` con iluminación reactiva y acceso directo.
3. **03 · Un núcleo matemático. Dos plataformas tecnológicas.** — Convergencia tridimensional de `OSRF + IA` hacia ambos productos.
4. **04 · OSRF SHIELD** — Mapa interactivo de tres etapas que controla el visor Three.js de gran formato (Observación virtual, Radiofrecuencia y Plataformas UAV).
5. **05 · Observación aérea y representación virtual del entorno** — Maqueta topográfica y arquitectónica detallada explorable con rotación y zoom.
6. **06 · Etapas de desarrollo tecnológico** — Escena 3D generativa en tiempo real de ondas/barras de radiofrecuencia y presentación 3D de plataforma UAV genérica.
7. **07 · OSRF INTELLIGENCE** — Ciclo interactivo de seis capacidades acoplado a seis composiciones tridimensionales diferenciadas.
8. **08 · Simulación y reconstrucción espacio-temporal 4D** — Secuencia animada continua en seis fases (`X · Y · Z · T`) sobre estructura arquitectónica multicapa.
9. **09 · JICHOC TECHNOLOGY CENTER** — Mapa del ecosistema (`OSRF SHIELD`, `OSRF INTELLIGENCE`, `Simulation Lab`, `Research Center`) y cierre visual integrado alrededor del núcleo `OSRF + IA`.

---

## Controles del expositor

- `→` / `Espacio` / `←` / `Home` / `End`: avanzar o retroceder entre láminas.
- **Arrastrar y rueda del ratón (`wheel`)**: rotar y acercar/alejar directamente las escenas tridimensionales.
- `M`: abrir o cerrar el **Índice** (9 láminas, movimiento reducido y respaldo 2D).
- `T`: ir directamente a **JICHOC TECHNOLOGY CENTER** (`#09`) con retorno rápido a la lámina previa.
- `N`: mostrar u ocultar las **Notas del expositor**.
- `R`: restablecer la vista y el estado interactivo de la lámina actual.
- `F`: alternar **Pantalla completa**.
