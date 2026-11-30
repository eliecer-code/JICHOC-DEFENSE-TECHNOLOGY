# Plan de implementación — JICHOC DEFENSE TECHNOLOGY

30 de noviembre de 2026 · Rama `feature/immersive-jichoc-experience`: implementación integral completada sobre la base V0.1, alineada con el anteproyecto de 13 páginas y verificada con `tsc --noEmit`, `vite build`, Trail Code y `36/36` pruebas Playwright en 4 resoluciones.

| Fase | Estado actual (`feature/immersive-jichoc-experience`) |
|---|---|
| A. Auditoría | Completada: revisión de codebase V0.1, grafo Trail Code, anteproyecto de 13 págs. y clasificación de 64 imágenes de la referencia de 49 págs. |
| B. Dirección artística y referencias | Completada: exploración en navegador de `gsap.com/showcase`, `format.obys.agency`, `scroll-driven-animations.style` y `sloshseltzer.com`; diseño editorial con paleta `#070D16` / `#142436` / `#326D93` / `#83B8D8` / `#A5B9CA` / `#F1F5F9` y fuentes locales `Space Grotesk`, `Inter` e `IBM Plex Mono`. |
| C. Infraestructura y contenidos | Completada: motor dual (Presentación y Exploración), control por teclado con guardas, índice de 28 escenas, notas de ensayo ocultas por defecto y contenido centralizado en `src/content/`. |
| D. Experiencias 3D y movimiento | Completada: `Stage3D.tsx` diferido bajo demanda, 6 módulos procedurales Three.js con equivalentes SVG 2D completos y sistema GSAP (`Flip`, `ScrollTrigger`, trazado SVG). |
| E. Integración narrativa (28 escenas) | Completada: Capítulos 01–09 (Escenas 01–28) y demostradores conceptuales (SHIELD, INTELLIGENCE, Simulation Lab, Technology Center). |
| F. Auditoría QA, Trail y revisión visual | Completada: 36/36 pruebas Playwright en `1920×1080`, `1366×768`, `1280×720` y `390×844`; auditoría de capturas reales con Impeccable y correcciones aplicadas. |
| G. Información científica autorizada | Pendiente de entrega por JICHOC (formulación matemática OSRF, código reproducible, datasets y TRL). Ver [SCIENTIFIC_DEPENDENCIES.md](SCIENTIFIC_DEPENDENCIES.md). |

## Resumen ejecutivo

Se recomienda una presentación local de doce escenas, controlada por un expositor, con tres demostradores pequeños: revisión de eventos sintéticos SHIELD, exploración de documentos ficticios INTELLIGENCE y comparación didáctica de capacidad/demanda independiente de OSRF. La experiencia combina composición editorial sobria, lectura documental clara y un único entorno tridimensional ficticio con alternativa 2D.

La arquitectura separa motor, contenido, procedencia y fixtures. Así se podrá reemplazar texto pendiente por información autorizada sin reconstruir navegación y escenas. Esto no presupone una implementación matemática de OSRF ni promete que futuras integraciones computacionales no requieran ingeniería adicional.

Recomendación tecnológica: Vite + React + TypeScript, CSS y Web Animations API cuando aporte control, SVG para gráficos sencillos, estado React y Three.js directo cargado por escena; Playwright para recorridos críticos. La comparación y condiciones de adopción se mantienen en [ARCHITECTURE.md](ARCHITECTURE.md). Nada de backend ni servicios de IA en el MVP.

## Decisiones aprobadas y límites

1. Mantener los doce capítulos y los tres demostradores acotados del [storyboard](STORYBOARD.md).
2. Adoptar la dirección editorial como base, con precisión documental y profundidad 3D puntual; las tres alternativas se evalúan en [DESIGN.md](DESIGN.md). La identidad es provisional.
3. Priorizar teclado, legibilidad de sala, offline y recuperación antes de profundizar efectos audiovisuales.
4. Mantener documentación científica y TRL pendientes hasta evidencia autorizada. La fase 6 es condicional y no bloquea una entrega conceptual correctamente rotulada.
5. El usuario autorizó el desarrollo local de V0.1. Publicar, compartir datos, contratar servicios o ampliar capacidades queda fuera de esa autorización.

## Fases y esfuerzo propuesto

Las horas son esfuerzo humano equivalente de planificación, diseño, ingeniería y revisión; no tiempo de ejecución del agente ni cotización. Una jornada equivale a ocho horas. Rango sujeto a alcance estable, un entorno 3D sencillo, una ronda de corrección por fase y recursos locales. Las esperas de aprobación y entrega científica no están incluidas. Los responsables son funciones, no personal confirmado.

| Fase | Objetivo y tareas | Dependencias y qué puede iniciar | Entregable | Criterio de aceptación | Riesgo principal | Esfuerzo | Skills/herramientas previstas |
|---|---|---|---|---|---|---|---|
| 0 — Discovery | Examinar brief y archivos; verificar herramientas; inventariar evidencia y restricciones; estudiar fuentes oficiales. | Autorizada ahora. Realizada en esta ejecución como propuesta documental; faltan activos de JICHOC. | Nueve documentos de planificación, inventario y registro de pendientes. | Quince entregables del brief cubiertos; ninguna afirmación científica inventada; revisión del plan por usuario. | Confundir brief con evidencia científica. | 6–10 h para el alcance de discovery, no horas medidas de esta sesión. | Ponytail, Impeccable context, Emil Design Engineering; CLI Trail solo lectura. |
| 1 — Dirección artística | Confirmar propuesta entre A/B/C; consolidar moodboard, tokens, tipografía, contraste, reglas de imagen y movimiento. | Recomendaciones ya documentadas. Refinamiento de diseño tras aprobación; logo oficial pendiente no impide propuesta provisional. | DESIGN.md confirmado; moodboard visual de recursos autorizados; exploración de apertura/lectura/demo. | Un lenguaje coherente en tres tipos de escena; legibilidad de sala; derechos registrados; sin estética de juego. | Referencias inaccesibles o identidad oficial tardía. | 12–18 h | Impeccable como principal; Emil para criterios de interacción. |
| 2 — Prototipado | Wireframes de 12 escenas; composiciones de 01, 04, 06, 07, 08 y 12; guion de demo; mapa de foco y errores. | Tras aprobar plan y base artística. Usa solo material ficticio explícito. | Wireframes, storyboard refinado y prototipo revisable sin OSRF computacional. | Expositor puede explicar recorrido y saltos; no confusión entre evidencia, hipótesis y demostración. | Densidad excesiva o demos demasiado complejas. | 14–20 h | Impeccable; Emil Design Engineering. |
| 3 — Arquitectura y estructura | Confirmar stack; crear proyecto y contenidos tipados; navegación/hash; reglas de estado y revisión; pipeline local. | **Solo después de aprobación.** Diseño suficiente y navegador objetivo acordado o baseline provisional identificado. | Esqueleto mínimo y contrato de contenidos. | Navegación entre escenas, acceso directo, guardas de teclado, build local y rechazo de piezas mal clasificadas. | Elegir dependencias antes de justificar necesidad. | 10–16 h | Ponytail; Trail Code cuando exista código y tras revisar privacidad/configuración. |
| 4 — Desarrollo conceptual | Construir escenas y fixtures; tres demos, citas, relaciones, reinicios, menú y estados de fallo. | Fase 3, guiones ficticios revisados. No depende de matemática OSRF. | MVP funcional de doce capítulos. | Cumplir alcance de STORYBOARD y controles de contenido de RISKS; datos preparados reproducibles. | Introducir inferencia aparente o acciones operativas. | 28–42 h | Ponytail, Impeccable, Emil. |
| 5 — Experiencia audiovisual | Un entorno 3D ficticio, encuadres prefijados, transiciones deliberadas, apertura/cierre breves, calidad adaptada. | Fase 4 estable y diseño aprobado; recursos locales con licencia. | Presentación visual afinada y alternativa estática equivalente. | Presupuestos técnicos cumplidos en equipo acordado; teclado inmediato; reduced motion; ninguna espera obligatoria. | GPU/proyector limitados y exceso de efectos. | 18–28 h | Emil; animate/choreograph/animation-performance a leer al aplicarlas; Impeccable para inspección visual. |
| 6 — Información autorizada | Recibir extractos, clasificar permisos/estado, revisar afirmaciones e incorporar contenido aprobado. No integrar código científico automáticamente. | **Bloqueada por evidencia de JICHOC** y designación de responsables. Puede ir después del MVP conceptual. | Contenidos trazables y revisión científica identificada, o campos pendientes conservados. | Cada afirmación nueva tiene fuente, versión, autorización y límites; TRL solo con respaldo. | Material reservado o insuficiente; cambios de alcance. | 8–24 h condicionales para un lote pequeño; volumen real por estimar al recibirlo. | Ponytail para cambios; Impeccable para reflujo visual. La validación corresponde a JICHOC. |
| 7 — QA y reunión | Pruebas críticas, capturas 1080p/4K, revisión de teclado/contraste, perfil de rendimiento, offline en frío, fallos, ensayo y respaldo. | Fases 4–5 completas; material distribuible aprobado; equipo/proyector necesarios para cerrar aceptación de sala. | Paquete local versionado, guía de arranque/recuperación, copia estática y reporte QA. | Criterios de RISKS cumplidos; ensayo con expositor; cero solicitudes externas de la aplicación; aprobación de textos. | Entorno final distinto al probado. | 16–24 h | Playwright; Impeccable; review-animations a leer al aplicarla; Ponytail. |

Base de fases 0–5 y 7: **104–158 h**, aproximadamente 13–20 jornadas. Reserva de planificación del 20%: **125–190 h**, aproximadamente 16–24 jornadas. Fase 6 aparte: 8–24 h por lote acotado, sin plazo de espera científica. Como la fase 0 ya tiene entregables, el remanente se recalcula al aprobar; no se suma dos veces. El calendario se acuerda según dedicación y tiempos de revisión; no se promete una fecha de reunión no suministrada.

## Alcance mínimo y ampliaciones

El MVP incluye doce escenas; SHIELD con un escenario abstracto y tres eventos; INTELLIGENCE con tres documentos y tres consultas preparadas, citas y relaciones editoriales; Lab con dos controles y un gráfico; teclado, fullscreen, menú, hash, progreso, reinicios, omisión, reduced motion y fallback sin 3D. No requiere documentos científicos para demostrar su interfaz.

Se difieren ventana de notas privadas, reproducción audiovisual extensa, escenarios adicionales, corpus grande, exportación de informes descargables y editor de contenido. Un informe conceptual puede mostrarse como vista local preparada; la exportación es una ampliación. Notas privadas: estimación adicional inicial 6–10 h, condicionada a ensayo en pantalla extendida. No se compromete ese esfuerzo sin aprobación.

## Verificación real de skills y herramientas

Se revisaron las instrucciones locales y las páginas oficiales indicadas. La existencia de una skill no prueba que el plugin comercial ni todas sus funciones estén instalados. No se actualizaron ni reinstalaron herramientas.

| Herramienta | Evidencia local / disponibilidad | Uso real en esta ejecución | Instalación oficial consultada, **no ejecutada** |
|---|---|---|---|
| Ponytail | SKILL.md legible en C:/Users/Eliecer Diaz/.codex/skills/ponytail; sin versión local declarada. | Reducir dependencias, acotar demos, separar responsabilidades documentales. | Para Codex, la web muestra `codex plugin marketplace add DietrichGebert/ponytail` y `codex plugin add ponytail@ponytail`. No se infiere que esta skill local sea la última versión del plugin. [Fuente oficial](https://ponytail.dev/#install). |
| Impeccable | Skill local, metadata 4.9.0. Launcher `impeccable.cmd context` ejecutado correctamente en el proyecto. | Lectura de init/shape/new-work; criterios de dirección y evaluación A/B/C; contexto del directorio. No auditoría de UI existente. | `npx impeccable install` o distribución de skill `npx skills add pbakaus/impeccable`. [Fuente oficial](https://impeccable.style/). |
| Emil Kowalski Skills | emil-design-eng leído; existen carpetas animate, choreograph, animation-performance y review-animations. | Principios de propósito, duración, teclado, foco y reduced motion de emil-design-eng. Las otras son previstas, no auditorías ya ejecutadas. | `npx skills@latest add emilkowalski/skills`. [Repositorio oficial](https://github.com/emilkowalski/skills). |
| Trail Code | CLI global detectada, `trail --version` devuelve 0.29.0; se consultó ayuda. | Verificación únicamente: sin init, mapa, hooks, aprendizaje o evaluación de un repositorio inexistente. | `npm install -g @trailhq/trail-code`, ya innecesario en este equipo. La configuración futura para este entorno debe seguir README y ayuda local; no copiar el ejemplo Claude para Codex. [Sitio oficial](https://trailhq.com/trail-code). |

Adaptación de workflow: el usuario aportó un brief extenso y pidió aclaraciones solo ante bloqueos. Se documentan hechos explícitos y recomendaciones pendientes de aprobación; no se realiza entrevista redundante, generación de mockups por IA, selección automática de identidad ni implementación. Se aplica Impeccable a la planificación; no se declara completado su ciclo de diseño renderizado ni su auditoría automática. No se habilitan integraciones de proyecto por efecto secundario.

## Investigación, límites y documentación

El análisis visual de las ocho referencias y sus fuentes está en DESIGN.md. Algunas páginas requieren JavaScript o rechazaron el acceso; distinguir principios inferidos de una inspección renderizada pendiente. Las fuentes sirven para aprender composición, jerarquía y comunicación, no para afirmar equivalencia tecnológica con JICHOC. No se copiaron assets comerciales al producto.

Los nueve documentos se conservan porque el usuario los solicita y tienen responsabilidades separadas; no se crean anexos que repitan las tablas. Inventario de activos en CONTENT_INVENTORY; solicitudes científicas en SCIENTIFIC_DEPENDENCIES; matriz de riesgos y aceptación en RISKS. No se crearon carpetas de aplicación, manifiestos de dependencias ni un grafo ficticio.

## Entregables de esta primera ejecución y dónde revisarlos

| Solicitud | Documento dueño |
|---|---|
| 1. Resumen ejecutivo | Este documento, apertura |
| 2. Análisis del documento suministrado | PRODUCT.md, evidencia y límites del brief |
| 3. Evaluación real de skills | Este documento, verificación |
| 4. Comparación y stack | ARCHITECTURE.md |
| 5. Tres direcciones artísticas | DESIGN.md |
| 6. Arquitectura narrativa | STORYBOARD.md, guion y ritmo |
| 7. Storyboard por capítulo | STORYBOARD.md, tabla de doce capítulos |
| 8. Arquitectura técnica | ARCHITECTURE.md |
| 9. Estructura de carpetas propuesta | ARCHITECTURE.md |
| 10. Plan por fases | Este documento, fases 0–7 |
| 11. Esfuerzo | Este documento, estimaciones y supuestos |
| 12. Riesgos | RISKS.md |
| 13. Información pendiente | CONTENT_INVENTORY.md + SCIENTIFIC_DEPENDENCIES.md |
| 14. Aceptación | RISKS.md + criterios por fase de este documento |
| 15. MVP conceptual | Este documento + STORYBOARD.md |

Siguiente trabajo del proyecto: ensayo institucional en el equipo de destino y revisión de la documentación aportada por JICHOC cuando esté disponible.
