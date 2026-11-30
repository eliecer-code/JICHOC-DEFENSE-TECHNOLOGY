# JICHOC Technology Center — Concept Prototype V0.1

Presentación institucional local en español para JICHOC CONSULTORÍA S.A.S. Reúne doce capítulos, tres demostradores conceptuales y un motor de presentación para el expositor.

## Ejecución local

Requiere Node.js 22.12 o superior y npm. Instala y compila antes de la reunión.

```powershell
npm ci
npm run build
npm start
```

Abre [la presentación local](http://127.0.0.1:4173/). Para presentar en un equipo con Node.js, basta trasladar `dist/` y `scripts/serve.mjs` conservando sus rutas relativas y ejecutar `node scripts/serve.mjs --port 4173` desde el directorio de entrega. El servidor estático escucha solo en el equipo local. Las fuentes, la imagen y la maqueta funcionan con internet desconectado.

Durante el desarrollo usa `npm run dev`. En una estación de pruebas, instala Chromium una vez con `npx playwright install chromium`, compila y ejecuta `npm test`.

## Controles de exposición

Usa las flechas para avanzar o retroceder, Home y End para ir a los extremos, y F para activar pantalla completa. Cada capítulo admite un enlace directo como `/#06`. El menú permite saltar a cualquier escena o reiniciar la presentación. Los demostradores conservan su estado durante la sesión y se pueden reiniciar por separado. El ajuste de movimiento reducido respeta la preferencia del sistema.

## Estructura y contenidos

| Ruta | Propósito |
|---|---|
| `src/App.tsx` | Estado de presentación, teclado, capítulos y controles. |
| `src/content.ts` | Textos, estados de procedencia y datos sintéticos. |
| `src/Editorial.tsx`, `src/Demos.tsx` | Escenas editoriales y demostradores. |
| `src/Model.tsx` | Maqueta ficticia Three.js con carga bajo demanda. |
| `src/styles/` | Tokens, tipografía, retículas, transiciones y adaptación. |
| `public/`, `design/compositions/` | Fuentes locales, imagen conceptual y composiciones de referencia. |
| `tests/`, `artifacts/screenshots/` | Pruebas y capturas de navegador. |

La imagen de portada se generó para este prototipo y representa una arquitectura ficticia. Las licencias OFL y la procedencia de IBM Plex están en `public/fonts/`.

SHIELD recorre fichas escritas previamente. INTELLIGENCE ofrece documentos ficticios, una consulta preparada por fuente y vistas de relaciones, comparación e informe. El Lab compara capacidad y demanda en unidades arbitrarias. El núcleo científico muestra la documentación y el TRL como pendientes. Consulta [los insumos requeridos de JICHOC](SCIENTIFIC_DEPENDENCIES.md).

Se aplicaron Ponytail para acotar dependencias, Impeccable para la composición y revisión visual, y Emil Design Engineering a la interacción. Trail Code 0.29.0 se usó para indexar únicamente el código local con telemetría desactivada y consultar sus relaciones. La configuración de entrega usa React, TypeScript, Vite y CSS/WAAPI, con SVG para gráficos y Playwright para pruebas. [Trail Code](https://trailhq.com/trail-code)

## Verificación de entrega

`npm run build` completó el chequeo de TypeScript y la compilación. Playwright pasó 26 de 26 pruebas en Chromium a 1920 × 1080 y 3840 × 2160. Cubrió navegación y foco, pantalla completa, reinicios, consultas y fuentes, límites del laboratorio, fallback WebGL y un contexto limpio con tráfico externo bloqueado. Guardamos [ocho capturas de navegador](artifacts/screenshots/) de los cuatro capítulos principales. Una comprobación adicional a 1366 × 768 recorrió los doce capítulos, verificó la ausencia de desbordamiento horizontal y comprobó la introducción y su cancelación al activar movimiento reducido. La consola no mostró errores en ese recorrido.

La compilación informa 76,37 kB gzip para el JavaScript inicial y 132,64 kB gzip para el bloque diferido de Three.js. Vite avisa que este segundo bloque supera 500 kB antes de gzip. Se carga al entrar en SHIELD en modo 3D. El análisis mecánico de Impeccable devolvió cero hallazgos.

Las pruebas se hicieron en Chromium sin interfaz visible. Pendientes para la presentación institucional: equipo y proyector reales, ensayo sostenido, comprobación de accesibilidad en sala y revisión de material y marca autorizados por JICHOC. [Plan actualizado](IMPLEMENTATION_PLAN.md)
