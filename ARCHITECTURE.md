# Arquitectura implementada — JICHOC DEFENSE TECHNOLOGY

Estado al 30 de noviembre de 2026 (`feature/immersive-jichoc-experience`).

## Decisión principal

Se conserva React 19.3 + TypeScript + Vite sobre la base V0.1 (siguiendo Ponytail para evitar reescribir el proyecto en Astro o sumar reconcilers redundantes como R3F/React Flow). Se incorpora únicamente **GSAP 3.15.1** (`gsap.com/standard-license`, Standard 'no charge' license) para secuencias de apertura, `Flip` y revelación SVG, junto con **Three.js 0.187.0** cargado de forma diferida (`React.lazy`) a través de un único componente contenedor reutilizable (`src/three/Stage3D.tsx`) y 6 mundos procedurales (`src/three/worlds/`).

No existen backend, bases de datos, autenticación, llamadas a APIs de IA, sensores reales ni peticiones CDN en tiempo de ejecución. `scripts/serve.mjs` sirve exclusivamente `dist/` en `127.0.0.1` con CSP `default-src 'self'`.

## Comparación del stack

| Decisión | Ventaja relevante | Coste o límite | Recomendación y condición de revisión |
| --- | --- | --- | --- |
| Astro | HTML estático y componentes interactivos aislados; adecuado para documentación y contenido editorial | El motor, navegación y demostradores comparten interacción; convertir casi todo en una isla React reduce el beneficio y añade coordinación | No incluir en MVP; reconsiderar si nace un portal público documental separado. [Islas de Astro](https://docs.astro.build/en/concepts/islands/) |
| React con Vite | Un árbol de interacción, flujo de estado conocido, salida de archivos estáticos y soporte de TypeScript | Incluye runtime React incluso en escenas estáticas; exige controlar renders y carga inicial | Recomendado para presentación guiada; sin router externo, navegación por hash. [Guía de Vite](https://vite.dev/guide/) |
| TypeScript | Contratos para escenas, contenidos y procedencia; ayuda a cambios científicos posteriores | No valida por sí solo JSON externo ni garantiza verdad científica | Indispensable; validar entradas en la frontera de contenido y revisar editorialmente |
| CSS con variables y módulos | Tokens explícitos, sin framework adicional; composición editorial particular | Requiere disciplina en tokens y convenciones | Recomendado |
| Tailwind CSS | Utilidades consistentes y compilación de estilos integrada | Otro sistema de autoría para un proyecto pequeño; no mejora por sí solo el diseño | Prescindir inicialmente; alternativa válida si el equipo ya trabaja con él, elegir una estrategia. [Integración Vite](https://tailwindcss.com/docs/installation/using-vite) |
| CSS + Web Animations API | Sin dependencia de animación; suficiente para opacidad, transformaciones y secuencias cortas | Limpieza y cancelación explícitas; evitar fabricar un motor de timeline | Base recomendada. [Web Animations API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API) |
| Motion | Integración declarativa con React, entrada/salida y gestos | Más runtime y API que mantener | Diferir; incorporar solo si el prototipo demuestra necesidad de presencia o transiciones interrumpibles difíciles. [Documentación](https://motion.dev/docs/react) |
| GSAP | Timelines y coordinación audiovisual avanzada | Gestión imperativa, limpieza y otra dependencia | Diferir; preferirlo sobre Motion solo si predominan secuencias temporales complejas aprobadas; evitar dos motores. [Documentación](https://gsap.com/docs/v3/) |
| Three.js directo | Control suficiente para una escena acotada, sin renderer React adicional | Gestión manual de resize, recursos GPU, bucle y desmontaje | Recomendado bajo demanda para un único entorno; encapsular únicamente ese ciclo de vida. [Documentación](https://threejs.org/docs/) |
| React Three Fiber | Escenas declarativas y componentes vinculados a React | Dependencia adicional y compatibilidad de versiones con React; no sustituye Three.js | Diferir; revisar si aparecen varias escenas interactivas reutilizables. No afirmar que sea intrínsecamente más lento. [Introducción oficial](https://r3f.docs.pmnd.rs/getting-started/introduction) |
| SVG nativo | Escalable a 4K, pequeño para pocos elementos, control editorial y etiquetas accesibles | No resuelve automáticamente ejes, escalas ni grandes conjuntos | Recomendado para relaciones y capacidad/demanda con datos pequeños; acompañar con texto/tabla |
| Plotly.js | Amplia variedad de gráficos, interacción científica y bundles parciales | Su alcance implica una carga innecesaria para tres gráficos simples | Diferir hasta requisitos científicos reales; seleccionar bundle parcial y medir entonces. [Bundles oficiales](https://github.com/plotly/plotly.js/blob/main/dist/README.md) |
| Lucide | Lenguaje consistente de controles e importaciones individuales | No justifica decorar títulos ni cada dato | Opcional; seleccionar pocos iconos locales con nombre accesible. [React](https://lucide.dev/guide/react) |
| Estado React | useState para demos; useReducer para navegación central, sin paquete | Context extenso puede propagar renders innecesarios | Recomendado; separar navegación de estado de cada demo. [Reducer y Context](https://react.dev/learn/scaling-up-with-reducer-and-context) |
| Zustand | Store y selectores útiles para estado compartido complejo | Dependencia sin problema demostrado en este MVP | Diferir hasta existir consumidores distribuidos y problema medido. [Introducción](https://zustand.docs.pmnd.rs/learn/getting-started/introduction.html) |
| Playwright | Automatización de navegación, capturas, errores y solicitudes | Instalación de navegadores y mantenimiento de pruebas; no prueba proyección ni GPU real | Recomendado solo desarrollo; pruebas de flujos críticos y QA manual en equipo de reunión. [Opciones de prueba](https://playwright.dev/docs/api/class-testoptions) |

Las comparaciones de peso son relativas, no benchmarks. No fijar versiones inventadas ni elegir versiones alpha: confirmar compatibilidad y licencias al implementar, fijar versiones estables compatibles en lockfile y medir el build real. No cargar librerías por CDN. React es la única dependencia obligatoria de interfaz propuesta; Three.js depende del alcance 3D aprobado.

## Motor de presentación

Un registro tipado define id estable, título, orden, visibilidad, componente y referencia de contenido. Mantener una sola escena activa y un índice de capítulos accesible. La URL conserva únicamente el id de capítulo, nunca consultas o notas. Al recargar se recupera la escena; un hash inválido lleva al índice o apertura con aviso legible.

- Flechas izquierda/derecha y botones cambian de escena; Home/End y menú permiten salto directo. Ignorar atajos si el foco está en inputs, textarea, select, contenteditable o controles que consumen flechas. Ignorar repetición de tecla y resolver una navegación a la vez sin acumular acciones.
- Las acciones de teclado actualizan inmediatamente la escena. Las secuencias cinematográficas se lanzan explícitamente con un control y pueden omitirse. El botón de avance puede aplicar una transición breve, sin bloquear la interacción.
- F abre o cierra pantalla completa tras gesto humano; Escape respeta primero el cierre de diálogos y el comportamiento nativo del navegador. Si Fullscreen API falla, la presentación sigue en ventana.
- Menú con foco contenido, cierre Escape y retorno al disparador. Escenas inactivas desmontadas o inert; ninguna captura de teclado oculta.
- Reinicio de demo actúa solo sobre la actual, con estado inicial determinista; un control distinto permite reiniciar toda la presentación. Saltar escena no exige completar una demo. El estado pequeño de las demos se conserva en el árbol de presentación durante la sesión aunque la escena/canvas se desmonte; no guardar instancias GPU ni documentos en un store global. En errores, mostrar resumen conceptual estático y controles de reintentar/continuar.
- Progreso discreto con capítulo actual/total y nombre. No usar cuenta regresiva ni avance automático por defecto.
- Movimiento reducido respeta preferencia del sistema y permite activar una variante más restrictiva durante la reunión. No mover cámara ni distribuir entradas secuenciales en ese modo.

Modo presentador opcional fuera del MVP: segunda ventana, selección explícita de monitor y sincronización local. Las notas no se pintan en la ventana de audiencia. Una aplicación estática no protege secretos: cualquier nota incluida en el paquete será accesible desde archivos o DevTools. Para notas sensibles, usar un documento externo local controlado, no el bundle. Verificar ventanas emergentes y pantalla compartida en ensayo real.

## Demostradores y separación científica

SHIELD reproduce una lista de eventos escritos previamente: evento sintético → pendiente de revisión → revisado. El cambio de estado responde al guion o al expositor. No analizar señales, estimar posiciones, detectar objetos, interpolar trayectorias ni dar alarmas operativas. El entorno 3D es ficticio, sin coordenadas reales, radios, alcances ni georreferencia. El rótulo de simulación permanece visible también en pantalla completa y fallback.

INTELLIGENCE contiene un corpus pequeño ficticio, consultas sugeridas y respuestas preparadas vinculadas a fragmentos identificables. Una consulta no contemplada produce un estado honesto de demostración limitada, sin respuesta inventada. El grafo expresa relaciones editoriales predefinidas, no inferencias descubiertas por OSRF. No subir documentos ni llamar a modelos externos.

Simulation Lab compara visualmente capacidad y demanda en una escala ilustrativa y usa una diferencia aritmética declarada para explicar excedente/déficit. El cálculo es independiente de OSRF, no constituye predicción ni optimización. Las cifras, límites y unidades sintéticas se describen junto al control. La fórmula aritmética se documentará como recurso pedagógico, nunca como fundamento de OSRF.

## Contenidos y publicación local

Usar objetos TypeScript para registro de escenas y contenidos editados por desarrollo; JSON para escenarios sintéticos y corpus pequeño. No añadir parser Markdown ni Content Collections al MVP. Si la edición frecuente por personal no técnico lo justifica, Markdown se transformará en build, sin introducir CMS ni backend.

Cada pieza mantiene id, título, tipo, estado editorial, procedencia, fecha, responsable, referencia fuente, licencia/permiso de uso y autorización de exhibición. Estados posibles: pendiente, conceptual, ilustrativo, documentado, validado por responsable científico. Mantener autorización de exhibición como dato independiente: tener un estado científico no concede permiso para mostrarlo.

Separar contenido institucional, científico y sintético por directorio y manifiesto. Un resultado científico exige referencia y aprobación nominativa con fecha para mostrarse como validado. Una revisión de contenido previa al build falla si un supuesto resultado carece de procedencia o aprobación. El validador verifica metadatos; el responsable científico determina validez. Los pendientes se muestran como “Información pendiente de entrega”, nunca como una gráfica con valores de relleno.

El build solo incluye una lista explícita de recursos autorizados. No guardar secretos en public/, variables VITE_ ni archivos servidos. No basta ocultar un panel para retirar información del paquete. No incluir resultados o documentos reservados hasta aprobación expresa del destino y audiencia.

## Estructura de referencia

En V0.1 el volumen de código permite mantener el motor, los contenidos y las vistas como archivos separados directamente bajo `src/`. Mantener esta estructura hasta que el volumen de contenido justifique subdividirla. La estructura real figura en [README.md](README.md). El árbol siguiente conserva la propuesta de crecimiento.

```text
/
├─ PRODUCT.md
├─ DESIGN.md
├─ ARCHITECTURE.md
├─ STORYBOARD.md
├─ IMPLEMENTATION_PLAN.md
├─ CONTENT_INVENTORY.md
├─ SCIENTIFIC_DEPENDENCIES.md
├─ RISKS.md
├─ AGENTS.md
├─ src/
│  ├─ app/                 # shell, navegación y manejo de errores
│  ├─ scenes/              # capítulos; composiciones específicas
│  ├─ demos/               # shield, intelligence, simulation-lab
│  ├─ components/          # controles compartidos que realmente se repiten
│  ├─ content/
│  │  ├─ institutional/
│  │  ├─ scientific/       # solo referencias y piezas autorizadas
│  │  └─ synthetic/        # corpus y guiones ficticios
│  ├─ types/               # contratos de contenido y escenas
│  └─ styles/              # tokens, base y composición
├─ public/
│  └─ assets/              # fuentes, imágenes y modelos autorizados
├─ tests/                  # flujos críticos y capturas de escenas clave
└─ dist/                   # salida generada, no editar
```

No crear carpetas vacías preventivamente, plugin system, repositorios múltiples, buses de eventos, motor de widgets, API científica ficticia ni adaptadores a computación inexistente. La incorporación posterior de investigación requiere primero revisar formatos y permisos; la separación contenido/vista permite añadir documentos y gráficos sin rehacer el motor.

## Offline y entrega

Entregar build estático completo y procedimiento de arranque en localhost con servidor estático mínimo, enlazado a loopback. No prometer doble clic sobre index.html: los módulos y rutas de recursos requieren un origen HTTP fiable. Incluir runtime/servidor portable si el equipo autorizado no dispone de él; validar instalación y permisos antes del ensayo.

Todas las fuentes, iconos, imágenes, JSON, modelos y medios se incluyen localmente con sus licencias. Nada de analítica, telemetría de producto, iframes, fuentes remotas ni CDN. No se necesita service worker: el servidor local sirve los recursos sin internet y evita errores de caché de versiones. La instalación y compilación se realizan antes del evento; no usar npx ni descargas al arrancar la reunión.

Prueba offline: desconectar internet físicamente o deshabilitar interfaces externas manteniendo loopback; arrancar con caché limpia; recorrer los doce capítulos, recargar y reiniciar demos. En pruebas automatizadas permitir únicamente el origen localhost y fallar ante cualquier otra solicitud. `setOffline(true)` también puede bloquear localhost; no usarlo como único criterio de aceptación de esta modalidad. [Emulación de Playwright](https://playwright.dev/docs/api/class-testoptions).

## Rendimiento y compatibilidad: objetivos para validar

Estos son presupuestos propuestos, no resultados ni capacidades medidas de JICHOC u OSRF. Confirmar equipo, GPU, navegador y proyector en Discovery.

| Área | Objetivo inicial | Validación y degradación |
| --- | --- | --- |
| Carga inicial | JS inicial ≤250 kB gzip, excluyendo chunk 3D diferido | Informe del build, con revisión de cualquier exceso |
| Entrada al deck | Escena inicial utilizable ≤2 s desde localhost en equipo acordado | Cinco arranques con caché fría; reportar mediana y máximo |
| Interacción | Respuesta visual al control ≤100 ms salvo secuencia expresamente iniciada | Performance trace y ensayo, no bloquear con loaders ficticios |
| Fluidez UI | Objetivo 60 fps, presupuesto aproximado 16,7 ms por frame | Trazas en dispositivo de reunión; reducir efectos al degradar |
| Escena 3D | Objetivo ≥30 fps, DPR máximo 1,5; reducir a 1 si es necesario | Render por demanda, detener al ocultar escena; fallback 2D siempre accesible |
| Resolución | Layout 1920×1080 y 3840×2160; render GPU desacoplado de resolución CSS | Capturas y proyección física; no duplicar sin límite el coste de píxeles |
| Medios | Paquete de recursos inicial objetivo ≤30 MB, sin video pesado en MVP | Inventario de archivos y tamaños; reevaluar al aprobar fotografía |
| Resiliencia GPU | Recuperar navegación tras fallo WebGL o pérdida de contexto | Forzar fallo y verificar imagen/diagrama alternativo |

Preferir transform/opacity para UI; no animar filtros, tamaños ni sombras a gran escala. La cámara 3D exige render GPU explícito y su coste se mide por separado. Liberar geometrías, texturas, materiales y listeners al desmontar; no mantener tres canvas invisibles. El diseño sigue siendo completo sin WebGL.

Objetivo de compatibilidad: versiones estables instaladas de Edge y Chrome en Windows para exposición, más Firefox como comprobación secundaria. Registrar las versiones exactas durante QA. No prometer Safari, dispositivos móviles o navegadores antiguos sin ampliar la matriz; la audiencia principal es proyección 16:9. Para una ventana reducida ofrecer índice y lectura accesible sin recortar controles.

## Trail Code: verificación real y uso futuro

Verificado localmente: `trail` está disponible globalmente y reporta **0.29.0**; su launcher apunta al paquete `@trailhq/trail-code`. Solo se consultaron versión y ayuda; no se inicializó ni creó grafo. El directorio comenzó vacío.

La [guía oficial](https://trailhq.com/trail-code) indica `npm install -g @trailhq/trail-code`; no fue necesario ejecutarlo. La ayuda local identifica `agents` para agentes que usan AGENTS.md, no un id `codex`. Antes de integrar, consultar otra vez ayuda y usar vista previa, ámbito del proyecto y sin cambios globales.

Usarlo cuando existan motor, escenas y dependencias: construir mapa estructural y consultar responsabilidades/callers antes de cambios transversales. No generar un mapa de código inexistente. Evitar análisis profundo LLM, conexión de workspace y lectura de historiales sin autorización. El [README](https://github.com/trailhq/trail-code) documenta inicialización, posibles escrituras globales y envío de datos según configuración; `DO_NOT_TRACK=1` desactiva telemetría y consulta de versión. Revisar privacidad y configuración local antes de cualquier indexación.

## Revisión de aceptación técnica

El plan de QA deberá comprobar navegación rápida y al escribir consultas, reset determinista, hash inválido, regreso del menú, modo reducido, pérdida WebGL, referencias del corpus, ausencia de red externa y build sin contenido reservado. La prueba de contención científica verifica que ninguna métrica simulada cambie de etiqueta ni aparezca como salida real al navegar, reiniciar o usar fallback. La aprobación de este documento no valida OSRF ni autoriza publicación.
