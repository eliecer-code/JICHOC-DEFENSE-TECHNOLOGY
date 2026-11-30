# Dirección artística y movimiento

Estado actualizado al 30 de noviembre de 2026 (`feature/immersive-jichoc-experience`). Identidad provisional de JICHOC DEFENSE TECHNOLOGY hasta recibir manual de marca definitivo. Sistema implementado mediante design tokens en `src/styles/tokens.css`: `#070D16` (fondo principal), `#142436` (fondo secundario), `#326D93` (azul tecnológico), `#83B8D8` (azul claro), `#A5B9CA` (gris acero), `#F1F5F9` (blanco editorial en escenas claras de contraste) y fuentes locales `Space Grotesk`, `Inter` e `IBM Plex Mono` (`SIL OFL 1.1`).

### Inspección visual en navegador de referencias de movimiento (30 de noviembre de 2026)

Se exploraron interactivamente en el navegador `https://gsap.com/showcase/` (incluyendo `https://format.obys.agency`), `https://scroll-driven-animations.style/` y `https://sloshseltzer.com/`, transfiriendo únicamente principios de composición y movimiento (sin copiar código, marcas ni activos):
- **Alternancia tonal de capítulos y divisores editoriales** (`gsap.com/showcase`): contraste deliberado entre escenas oscuras de inmersión (`#070D16` / `#142436`) y escenas claras de lectura analítica (`#F1F5F9`).
- **Determinismo 1:1 y riel sticky en modo Exploración** (`scroll-driven-animations.style`, `format.obys.agency`): el usuario conserva control total del ritmo sin secuencias bloqueantes; el riel sticky mantiene orientación constante y las notas del expositor permanecen en un cajón opcional fuera de escena.
- **Foco 3D con tipografía y controles en DOM accesible** (`sloshseltzer.com` reinterpretado con rigor de accesibilidad): los objetos tridimensionales protagonizan la escena mientras titulares, datos y controles permanecen en DOM nítido y navegable por teclado.

## Tesis de diseño

Una investigación colombiana se presenta con claridad editorial, evidencia identificable y demostraciones controladas por el expositor. El rasgo propio será la relación entre una gran idea en pantalla y una franja de procedencia: qué se propone, qué puede verse y qué permanece pendiente. Esta franja se convierte en parte de la composición, sin disfrazarse de certificación.

El brief de la superficie será una experiencia expositiva; los demostradores tienen comportamiento de herramienta. La audiencia debe comprender una propuesta, no aprender a operar una consola. No se emplearán escudos, insignias, mapas militares, retículas de puntería ni marcas institucionales para sugerir avales. La identidad colombiana se comunicará mediante el origen empresarial confirmado y recursos autorizados de investigación local; no mediante decoración nacionalista.

## Investigación y moodboard documental

Este es un moodboard textual y una lectura crítica de referencias, no una auditoría de sitios renderizados. Se consultaron páginas oficiales y materiales accesibles. El lector web no expone todas sus imágenes y scripts; no se han medido colores, tipografías, velocidades ni recorridos de las referencias. Un intento de captura con Chrome fue rechazado por la política de herramientas; no se generaron capturas. Las ideas de transferencia siguientes son inferencias de dirección artística, no propiedades verificadas de cada implementación actual. La validación visual de las composiciones propias pertenece a la fase de prototipado.

| Referencia oficial | Material accesible y límite | Principio que se propone estudiar/transferir | Aplicación original y límite |
| --- | --- | --- | --- |
| [Anduril](https://www.anduril.com/) | La portada requiere JavaScript; su composición actual no se verificó | Encuadre de ingeniería y objeto protagonista; contrastar con piezas oficiales antes de producir el moodboard visual | Una maqueta abstracta como protagonista, sin copiar productos, fotografías ni capacidades |
| [Palantir Foundry](https://www.palantir.com/platforms/foundry/) | Contenido principal no expuesto por el lector; inspección visual pendiente | Relaciones documentales y recorrido entre vista general y detalle | Documento seleccionado → cita → relación explícita; sin promesa de análisis automatizado real |
| [Lockheed Martin](https://www.lockheedmartin.com/) | Portada devuelve 403; [publicación institucional oficial](https://www.lockheedmartin.com/content/dam/lockheed-martin/eo/documents/ebook/Innovation-with-Purpose.pdf) localizada, sin revisión visual completa | Jerarquía institucional y secuencia editorial de ingeniería | Títulos sobrios, hitos con procedencia y fotografías autorizadas; sin marcas o avales prestados |
| [NASA](https://www.nasa.gov/) | Estructura editorial, temas, misiones y referencias multimedia accesibles | Información organizada por tema y acceso explícito a fuentes | Cada visualización científica futura tendrá autor, fuente, fecha, limitación y equivalente textual |
| [Linear](https://linear.app/) | Jerarquía de producto, muestras de interfaz y figuras accesibles; movimiento no inspeccionado | Controles discretos y demostración de una tarea concreta | Interfaz del expositor secundaria y estados claros en los demostradores; evitar repetir una cuadrícula de tarjetas |
| [Stripe](https://stripe.com/) | Narrativa de producto y muestras ilustrativas accesibles; portada redirige según región | Explicar un sistema complejo por fragmentos de interacción | La consulta documental se construye con selección, referencia y respuesta; no trasladar gradientes comerciales |
| [Vercel](https://vercel.com/) | Narrativa modular e imágenes de producto expuestas; no se verificaron sus efectos | Una idea dominante y separación precisa entre argumento y detalle | Monocromía por escena con un solo acento funcional; evitar copiar retículas o motivos de marca |
| [Apple Keynote](https://www.apple.com/sg/keynote/) y [Magic Move](https://support.apple.com/en-il/guide/keynote/tanff5ae749e/mac) | Página regional y documentación oficiales accesibles | Continuidad de un objeto entre estados, ensayo y separación de vista del público/presentador | Conservar el documento o el bloque principal al cambiar de contexto; notas privadas opcionales, sujetas a prueba en doble pantalla |

No se importan activos de estas marcas. Las referencias aportan criterios de calidad, no pruebas científicas, algoritmos ni capacidades de JICHOC.

## Tres direcciones propuestas

### A. Defense Editorial — cuaderno institucional de investigación

Tesis: autoridad mediante composición y lenguaje preciso. Fondo azul profundo, grandes titulares alineados a una retícula editorial, imágenes de ingeniería con recorte deliberado y pies descriptivos. Primera pantalla: nombre JICHOC a la izquierda y una maqueta abstracta de planos constructivos a la derecha; el subtítulo explica la naturaleza del centro. Sin cifras ornamentales.

Recorrido: apertura amplia → investigación en fondo claro → demostradores → cierre sobrio. Interacción distintiva: revelar un detalle documental sin perder la ubicación del capítulo. Se extiende con facilidad a agenda, roadmap y cooperación. Riesgo: parecer un catálogo corporativo si cada escena repite título más imagen. Corrección: alternar apertura, lámina, díptico documental, demostrador y cronología.

### B. Scientific Intelligence — atlas de evidencia

Tesis: el centro visual es cómo se construye una pregunta y qué fuente la respalda. Fondo blanco frío, azul tinta, márgenes de anotación y relaciones documentales legibles. Primera pantalla: una pregunta de investigación acompañada por tres espacios claramente pendientes de documentación, nunca por ecuaciones de relleno.

Recorrido: pregunta → material disponible → relaciones → límites → validación futura. Interacción distintiva: seleccionar una relación y mostrar su razón y procedencia. Se extiende a Research Core, Intelligence y validación. Riesgo: demasiada lectura para una reunión. Corrección: una idea por vista y lectura detallada solo al abrir un panel.

### C. Immersive Technology — maqueta espacial de investigación

Tesis: una maqueta ficticia ofrece profundidad y orientación para explicar escenarios preparados. Azul oscuro, planos sólidos y luces amplias; materiales mates, sin neón ni hologramas. Primera pantalla: objeto abstracto fijo y título editorial, con un paso explícito para explorar.

Recorrido: vista general → selección de escena preparada → evento sintético → revisión humana → vista de conjunto. Interacción distintiva: selección discreta de encuadres, sin vuelo libre. Se extiende al entorno SHIELD y a una apertura/cierre discretos. Riesgo: que la audiencia atribuya capacidad operativa o que la GPU limite la presentación. Corrección: leyenda persistente de simulación y una lámina 2D equivalente.

### Evaluación con los criterios de Impeccable

Valoración cualitativa de propuestas, no puntuación de una UI existente. Se aplican jerarquía, claridad, economía de controles, especificidad del contenido, legibilidad, coherencia y viabilidad. No se ejecutó una auditoría visual de interfaz: todavía no existe una.

| Criterio | A. Defense Editorial | B. Scientific Intelligence | C. Immersive Technology |
| --- | --- | --- | --- |
| Lectura en una sala | Alta si se mantiene poco texto | Alta en figuras; limitada en tablas densas | Alta en la maqueta; exige apoyo textual |
| Rigor sin documentación OSRF | Bueno si el lenguaje mantiene límites | Muy bueno al hacer visible lo pendiente | Riesgo alto de sobrerrepresentar capacidades |
| Distinción propia | Requiere ritmo y autoría fotográfica | Fuerte si la procedencia estructura la composición | Fuerte, pero costosa si domina todo |
| Riesgo de plantilla | Medio | Bajo con diagramas específicos | Alto con partículas y HUD; se excluyen |
| Accesibilidad y fallback | Sencillos | Sencillos con equivalentes textuales | Necesita alternativa 2D completa |
| Coste de mantenimiento | Bajo | Bajo a medio | Medio a alto |

**Recomendación para aprobación: A como gramática visual, B como disciplina de evidencia y C como recurso puntual.** No son tres temas mezclados: comparten tipografía, retícula, paleta y controles. A aporta ritmo de exposición; B obliga a que toda afirmación encuentre su fuente; C solo explica un entorno ficticio cuando aporta comprensión. No se fija una proporción numérica arbitraria ni se selecciona una dirección en nombre del usuario.

## Sistema visual provisional

### Color y contraste

| Función | Propuesta | Uso |
| --- | --- | --- |
| Azul profundo | `#0B1727` | Apertura, cierre y escenario espacial |
| Azul tinta | `#17334D` | Texto y líneas principales en láminas claras |
| Azul acero | `#4F6980` | Figuras secundarias y ejes; comprobar contraste según fondo |
| Blanco frío | `#F5F7FA` | Superficie de investigación y texto principal en oscuro |
| Gris plata | `#C7D0DA` | Separadores y superficies secundarias; no texto tenue sobre blanco |
| Acento técnico | `#78B8CF` | Selección y relación destacada en fondo oscuro |
| Ámbar moderado | `#E6BA73` | Dato sintético o atención, siempre con palabra y forma |

Un acento por figura. La condición documental se comunica con texto explícito, no solamente con color. Paleta pendiente de prueba de contraste WCAG 2.2 AA y del proyector real; estos valores no constituyen certificación de contraste. En fondo claro, las etiquetas usarán tinta oscura, no el acento pálido. El foco de teclado será un contorno visible con separación del elemento.

### Tipografía

Propuesta: IBM Plex Sans para titulares y lectura; IBM Plex Mono únicamente para identificadores, fechas y unidades autorizadas. Pesos 400 y 600 como punto de partida. Ver [familia oficial y licencia](https://github.com/IBM/plex) antes de descargar y empaquetar WOFF2 locales; no se han descargado fuentes. La elección evita depender de tipografías propietarias de las referencias. Respaldo del sistema: Segoe UI/sans-serif y Consolas/monospace.

Escala sobre un lienzo lógico de 1920 × 1080: apertura 88–104 px, título de capítulo 60–72 px, subtítulo 36–40 px, cuerpo 28–32 px, etiquetas y procedencia visible 22–24 px. Interlineado aproximado 1.1 en titulares y 1.4 en texto. Nunca convertir todo a mayúsculas; reservarlas para nombres cortos o identificadores. Ancho de lectura de 45–65 caracteres; títulos de máximo tres líneas y una sola idea. La escala se calibrará frente al tamaño y distancia de la sala.

### Espacio y retícula

Módulo base 8 px; escala 8, 16, 24, 32, 48, 64, 96 y 128 px en el lienzo lógico. Retícula de 12 columnas con márgenes de 96 px y calles de 24 px. Zona segura de 64 px desde cualquier borde para controles; el contenido principal conserva los márgenes mayores. Línea de capítulo, título y procedencia comparten anclas entre escenas.

En 4K se conserva el campo visual y se duplica la resolución física cuando el espacio CSS equivalente lo permita; no se confunde resolución de pantalla con viewport CSS ni se fuerza doble densidad del canvas. Probar 3840 × 2160 con escalas del sistema 100 %, 150 % y 200 %. Para otras relaciones de aspecto, conservar composición centrada con bandas discretas o redistribuir; no recortar datos. Con zoom de navegador o pantalla pequeña, permitir desplazamiento local del contenido necesario y un modo legible, sin scroll infinito global.

### Iconografía, imágenes y gráficos

- Iconos lineales de una misma familia, 1.5–2 px y 24–28 px en controles. Texto visible cuando la acción sea ambigua. Lucide solo si su uso resulta suficiente para justificarlo; no asignar iconos a cada título.
- Imágenes: ingeniería, materiales, investigación y equipo real autorizado. Hasta disponer de activos, se planifican áreas y pies, sin inventar personal, instalaciones ni prototipos de la empresa. Maquetas genéricas rotuladas como conceptuales.
- Tratamiento: iluminación neutra, textura mate, encuadres amplios, saturación contenida. Sin filtros que oculten una evidencia ni fotografía de instalaciones militares. Sin imágenes externas en el runtime.
- Gráficos: SVG 2D con ejes, unidades y procedencia visibles cuando correspondan. No usar gráficos de precisión, alcance o confianza que parezcan métricas OSRF. Las relaciones entre documentos solo indican relaciones explícitas del corpus; no causalidad inferida.
- Sin ecuaciones decorativas. Research Core debe mostrar espacios editoriales pendientes y el proceso de documentación, no falsas fórmulas.
- Las visualizaciones de continuidad de servicios se titulan “Escenario ilustrativo independiente de OSRF”. Las variables y reglas aritméticas se explican junto al control, con valores ficticios, sin reclamar poder predictivo.

## Composición y lenguaje de interfaz

Las rutas de producto usan un selector de tres filas y una sola explicación visible. El expositor puede profundizar cambiando de etapa o abrir el demostrador correspondiente. La procedencia y el estado aparecen juntos al pie de cada escena. Los avisos relevantes se mantienen como notas de texto y las barras de navegación reservan el énfasis para el control activo.

Una tesis dominante por vista. Alternar fondo y topología cuando cambia la función narrativa, manteniendo anclas comunes. Separar por espacio y filetes antes que por tarjetas. Solo usar una caja cuando represente un objeto manipulable, documento o panel de tarea.

SHIELD mantiene un rótulo persistente: “Demostración conceptual · entorno ficticio · eventos sintéticos”. Intelligence distingue evidencia documental, hipótesis del guion y respuesta ilustrativa en secciones con títulos escritos. No emplear “validado” como decoración. En un resultado científico futuro, la indicación de revisión remite a nombre, fecha, versión y autorización; nunca implica validación independiente.

La maqueta SHIELD no tendrá barridos de radar, trayectorias de seguimiento, rangos de detección, coordenadas reales, clasificación de blancos ni controles de neutralización. Los eventos son objetos de un guion expositivo: abrir, revisar y cerrar. El guion permite repetir una historia, no ejecutar vigilancia.

## Sistema de movimiento propuesto

Principios derivados de Emil Design Engineering: propósito identificable, respuesta inmediata, transiciones interrumpibles, propiedades transform/opacity en DOM, ausencia de rebotes institucionales y revisión a cámara lenta. Evitar blur de pantalla completa, animar dimensiones y movimiento persistente sin propósito.

El brief pide transiciones cinematográficas y navegación de teclado. Se adopta una prioridad clara: **las flechas y atajos cambian de escena inmediatamente**. El carácter cinematográfico se reserva a una secuencia explicativa activada de forma explícita por “Reproducir introducción” o un control equivalente, también accesible por teclado. No se anima cada pulsación ni se obliga al expositor a esperar una transición. Una secuencia narrativa solicitada explícitamente puede reproducirse desde un botón enfocado; no es una animación automática del atajo.

| Clase | Propósito | Duración inicial propuesta | Regla |
| --- | --- | --- | --- |
| Microinteracción con puntero | Confirmar acción o selección | 100–160 ms | Color/opacity; escala sutil solo donde tenga sentido; sin rebote |
| Menú de capítulos con puntero | Mostrar origen y destino | Entrada 180 ms; salida 120 ms | Menú junto a su activador; teclado inmediato; foco conservado |
| Navegación por flechas, acceso directo o reinicio | Controlar el discurso | 0 ms | Saltos previsibles; cancelar movimiento anterior; sin cola de acciones |
| Revelación dentro de una secuencia explicativa | Guiar lectura de una relación | 180–240 ms | Un grupo por idea, no una cascada de palabras; texto disponible sin espera |
| Gráfico al cambiar un control | Mostrar valor nuevo con claridad | 0 ms para valores; hasta 200 ms para énfasis | Sin interpolación de resultados que fabrique estados inexistentes |
| Encuadre de maqueta por reproducción explícita | Orientar espacialmente | 600–900 ms | Un desplazamiento corto; sin órbita continua ni mareo; salto inmediato disponible |
| Apertura/cierre cinematográfico opcional | Dar entrada o cierre al argumento | Hasta 3 s total por secuencia en MVP | Pausar, omitir y repetir; ninguna información exclusiva del vídeo o movimiento |

Curva de entrada/énfasis: `cubic-bezier(0.23, 1, 0.32, 1)`. Desplazamiento explicativo: `cubic-bezier(0.77, 0, 0.175, 1)`. No crear curvas diferentes por capítulo. El tiempo de estas propuestas se ajustará al ensayo y no representa una medición de rendimiento.

Reduced motion: respetar preferencia del sistema y ofrecer ajuste manual. Navegación inmediata; cámara fija; sin parallax, zoom, escalado ni secuencias automáticas. Se permite un cambio de opacidad de hasta 100 ms si ayuda a comprender, con posibilidad de hacerlo instantáneo. La misma evidencia y controles existen en este modo. Pausar animación y render cuando la pestaña queda oculta o la escena no está activa.

## Presupuesto visual y degradación

Objetivos propuestos, no resultados medidos. El equipo real y el navegador se confirmarán antes de aceptar cifras definitivas; el presupuesto técnico canónico pertenece a ARCHITECTURE.md.

- Objetivo DOM: respuesta al control menor de 100 ms y 60 fps en transiciones aprobadas sobre el equipo acordado; medir antes de afirmar cumplimiento.
- Un solo canvas 3D activo; cargar al entrar o preparar durante una pausa del expositor. No montar doce escenas WebGL simultáneas. Renderizar bajo demanda en vistas estáticas.
- Calidad normal: geometría sencilla y materiales mates. Sin postprocesado, sombras dinámicas complejas ni vídeo obligatorio. Límite inicial de DPR 1.5; 4K no obliga a renderizar WebGL a 4K nativo.
- Calidad reducida: bajar DPR a 1, eliminar sombras y fijar encuadre. Si la GPU no sostiene el objetivo acordado, cambiar a lámina 2D; sin depender exclusivamente de una detección automática imperfecta. El expositor tendrá selector manual.
- Sin WebGL o con pérdida de contexto: sustituir por imagen/diagrama 2D local, conservar acciones conceptuales y registro DOM. El capítulo debe poder terminar.
- Los gráficos y textos permanecen en DOM/SVG para lectura, foco y nitidez. Toda figura tiene una descripción equivalente; la cámara no contiene información exclusiva.
- Ensayar dos recorridos completos: calidad normal y movimiento reducido con fallback 2D, a 1080p y 4K, además de proyección real.

## Skills verificadas y uso real

Impeccable local: `C:/Users/Eliecer Diaz/.agents/skills/impeccable/SKILL.md`, versión declarada 4.9.0. Leídos skill, `reference/new-work.md` y `reference/shape.md`. Utilizados para evaluación de propuestas, propósito de la superficie, criterio de jerarquía y documentación. El contexto fue ejecutado por el agente principal. No se ejecutaron comandos de construcción, concurso visual, auditoría renderizada ni hooks; no hay UI final que auditar. El usuario solicita recomendaciones sin elección ni implementación, por lo que no se sustituye su aprobación por una selección automática de estilo.

Emil local: `C:/Users/Eliecer Diaz/.agents/skills/emil-design-eng/SKILL.md`, leído para propósito, frecuencia, curvas, duración, teclado, interrupción y reduced motion. Las skills adicionales del catálogo no se declaran utilizadas: no hubo implementación de animación, gestos ni auditoría de código.

Instrucciones oficiales consultadas, **no ejecutadas**:

- [Impeccable, instalación](https://impeccable.style/#install): CLI `npx impeccable install`; alternativa de skill compartida `npx skills add pbakaus/impeccable`. La página distingue también instalación por Plugins. Al estar disponible localmente, no se reinstala ni se activan hooks durante esta planificación.
- [Emil Kowalski, README oficial](https://github.com/emilkowalski/skills#install): `npx skills@latest add emilkowalski/skills`. Ya está disponible el skill solicitado; no se instala el catálogo entero.

## Entregable y aprobación visual posterior

Este documento entrega la dirección provisional, las tres alternativas y el moodboard documental. Tras aprobar el plan, Fase 1 debe producir un moodboard visual con activos autorizados y muestras reales; Fase 2, composiciones a 1080p de Opening, Research Core, SHIELD e Intelligence y sus versiones reduced motion/2D. Revisar lectura, jerarquía, foco y honestidad del contenido antes de implementar las doce escenas. Las composiciones visuales deberán ser aprobadas sin dar por confirmados marca, recursos o evidencia pendientes.
