# Riesgos y aceptación — JICHOC DEFENSE TECHNOLOGY

Estado: propuesta para aprobación. Fecha: 30 de noviembre de 2026. No se han ejecutado pruebas de una aplicación: este documento define las que deberán superarse tras aprobar e implementar el plan.

## Matriz de riesgos

Probabilidad e impacto son valoraciones cualitativas de planificación: baja, media o alta. Los responsables indican funciones propuestas, no personas asignadas ni compromisos asumidos por terceros.

| Riesgo | Probabilidad | Impacto | Medida propuesta y señal de cierre | Responsable propuesto |
|---|---|---|---|---|
| Confundir un demostrador con una capacidad verificada | Alta | Alto | Rótulo persistente; procedencia visible; ninguna métrica OSRF sin evidencia y autorización. Revisión editorial de todas las escenas y capturas. | Responsable científico JICHOC + dirección de producto |
| No recibir documentación matemática o técnica | Alta | Alto | Campos pendientes y demostradores independientes; arquitectura de contenido sustituible. No bloquear el MVP conceptual; bloquear afirmaciones científicas. | Responsable científico JICHOC |
| Exponer información científica confidencial | Media | Alto | Recursos locales; sin IA remota, telemetría o carga externa; revisión antes de compartir o incorporar material. Ningún dato reservado en el repositorio. | Custodio de información JICHOC |
| Atribuir aval, necesidad o financiación a CEDE6 | Media | Alto | Redacción como propuesta para conversación; aprobación de logos, nombres de aliados y términos de cooperación. | Representante institucional JICHOC |
| No poder iniciar la presentación sin internet | Media | Alto | Entrega con runtime y servidor local acordados o empaquetado aprobado; ensayo desde inicio en frío con red externa desconectada. | Frontend + QA |
| GPU limitada, bloqueo de WebGL o pérdida de contexto | Alta | Medio | Carga 3D diferida, calidad limitada, pausa fuera de escena, alternativa 2D siempre local. Ensayo en el portátil de la reunión. | Frontend 3D + QA |
| Diferencias de navegador, fullscreen o control remoto | Media | Alto | Definir navegador de entrega; probar dispositivo de avance; fullscreen bajo gesto y alternativa maximizada. | Frontend + expositor |
| Menú o atajos interfieren con consultas y controles | Media | Alto | Guardas de foco, semántica nativa, foco restaurado y prueba completa por teclado. | Frontend + QA de accesibilidad |
| Texto ilegible en proyección o en 4K | Media | Alto | Tipografía por jerarquía y densidad limitada; ensayo a distancia en pantalla real, con contraste y escalado del sistema documentados. | Diseño + expositor |
| Notas privadas visibles a la audiencia | Media | Alto | Función opcional fuera del MVP; ventana separada y ensayo de pantalla extendida. No usar en escritorio completo compartido. | Expositor + QA |
| Recursos visuales o fuentes sin derechos suficientes | Media | Medio | Registro de licencia y atribución; fuentes empaquetadas legalmente; referencias usadas como estudio, no copias. | Dirección artística |
| Tamaño de paquetes o dependencias crece sin beneficio | Media | Medio | Un solo motor 3D; CSS primero; SVG para gráficos simples; aprobar librerías por necesidad y medir compilación. | Arquitectura |
| Cambiar contenidos rompe composición o evidencia | Media | Alto | Campos obligatorios de procedencia; pruebas con textos extensos y revisión científica; estados pendientes explícitos. | Contenidos + QA |
| Solicitar capacidades operativas durante el desarrollo | Media | Alto | Registrar cambio de alcance; detener esa ampliación y volver a aprobación. El producto aprobado sigue siendo conceptual. | Dirección de proyecto |
| Antivirús, permisos o rutas locales impiden ejecutar | Media | Alto | Ensayo del paquete exacto con la cuenta y equipo de destino; rutas con espacios; guía breve de inicio y recuperación. | Frontend + QA |
| Cronograma condicionado por revisiones y recursos corporativos | Alta | Medio | Separar esfuerzo de calendario; acordar disponibilidad de revisores; placeholders aprobados para la versión conceptual. | Dirección de proyecto |

## Criterios de aceptación del MVP

Todos los valores siguientes son objetivos de aceptación propuestos, no resultados medidos. Los presupuestos técnicos precisos se consolidan en ARCHITECTURE.md y DESIGN.md para no mantener tres versiones de la misma cifra.

| Área | Criterio comprobable | Método y evidencia de aceptación |
|---|---|---|
| Alcance | Están presentes los doce capítulos y los tres demostradores acotados en STORYBOARD.md. | Recorrido grabado o checklist firmado contra storyboard aprobado. |
| Integridad científica | No existen ecuaciones, resultados, precisión, alcance, TRL o capacidades OSRF sin fuente autorizada. Los campos faltantes muestran «Pendiente». | Revisión de textos, recursos y datos por responsable de contenido; inventario de afirmaciones. |
| Simulación inequívoca | Las escenas de demostración conservan un rótulo legible y persistente; documentos ficticios identificados en su propia vista. | Captura de cada estado de SHIELD, INTELLIGENCE y laboratorio; revisión a distancia. |
| SHIELD | Tres eventos preparados pueden mostrarse, abrirse, marcarse revisados y reiniciarse. No existe entrada de sensores o equipos, algoritmo de detección, tracking o conexión operativa. | Prueba funcional y revisión de código, dependencias, red y contratos de datos. |
| INTELLIGENCE | Tres consultas preparadas muestran referencias locales correctas; cada cita abre el documento y extracto correspondiente; una consulta desconocida no genera una respuesta inventada. | Casos de prueba de tres consultas conocidas, consulta desconocida, fuente ausente y referencia incorrecta. |
| Simulation Lab | Ambos controles actualizan el ejemplo didáctico dentro de límites declarados; restaurar devuelve valores iniciales; ninguna salida se atribuye a OSRF. | Casos de valores mínimos, máximos, iguales y capacidad o demanda cero; revisión de unidades y supuestos. |
| Navegación | Se llega a cualquier capítulo desde el menú y por acceso directo; flechas y controles visuales avanzan/retroceden; se puede omitir cualquier escena y reiniciar. | Playwright para flujo principal y prueba manual del mando del expositor. |
| Foco y teclado | Todas las acciones del MVP son accesibles por teclado; no hay trampas de foco; las flechas no secuestran inputs o sliders; Escape cierra el elemento activo. | Prueba manual de teclado, lector de pantalla básico y comprobaciones semánticas automatizadas. |
| Accesibilidad visual | Texto normal cumple contraste 4.5:1, texto grande 3:1, controles y elementos gráficos esenciales 3:1; estados diferenciados por texto o forma además del color. | Medición de combinaciones reales y revisión visual; no implica certificación automática de WCAG. |
| Movimiento reducido | La preferencia del sistema y el control explícito eliminan desplazamientos, parallax y movimientos de cámara. El contenido sigue completo y utilizable. | Prueba con preferencia emulada y configuración del sistema; capturas de equivalencia de información. |
| Resolución | Sin recortes de contenido o controles esenciales a 1920 × 1080 y 3840 × 2160. El tamaño físico de lectura se verifica en el equipo y proyector de destino. | Capturas en ambas resoluciones, comprobación de escalado del sistema/DPR y ensayo a distancia. |
| Rendimiento | Cumple presupuestos aprobados de carga, interacción y gráficos en el equipo de entrega; no se adopta 4K como obligación de renderizar canvas 3D a DPR nativo. | Perfil de build de producción, medición local y registro del equipo/navegador; revisar también calidad degradada. |
| Offline | Desde inicio en frío, con internet desconectado y caché de navegador limpia, se abren todos los capítulos y recursos mediante el servidor local de entrega. Cero solicitudes HTTP externas iniciadas por la aplicación. | Registro de red y recorrido completo del paquete entregado; sin depender de una visita online previa. |
| Recuperación | Perder contexto WebGL o fallar un recurso no impide navegar; la alternativa local y el reinicio están disponibles. | Inyección controlada de fallo de canvas y recurso; registro de recuperación. |
| Estabilidad | Un recorrido completo y 30 minutos de navegación repetida no producen error sin manejar, bloqueo de navegación o crecimiento sostenido e injustificado de recursos gráficos. | Consola, perfil de memoria/recursos y reporte de ensayo. |
| Confidencialidad | Sin credenciales, instalaciones reales, datos reservados, telemetría, fuentes remotas ni llamadas a servicios de IA. | Inspección del paquete, repositorio, configuración y tráfico de red. |
| Entrega | El paquete inicia con instrucciones probadas; existe copia de respaldo y alternativa estática de los contenidos principales. No se publica automáticamente. | Ensayo por una persona distinta al desarrollador y acta de conformidad. |

## Ensayo institucional

1. Identificar portátil, GPU, sistema, navegador y versión, proyector/pantalla, resolución, escalado, conexiones y dispositivo de avance.
2. Ejecutar el paquete exacto de entrega sin internet, desde una ruta con espacios y con la cuenta que lo presentará.
3. Recorrer apertura, acceso directo a ambas líneas, cada reinicio, laboratorio, evidencia, cierre y retorno a portafolio.
4. Probar el fallo de 3D, un recurso faltante y una salida inesperada de fullscreen; comprobar continuidad de exposición.
5. Revisar con el expositor ritmo, legibilidad y mensajes conceptuales; confirmar que conoce límites y campos pendientes.
6. Archivar versión del paquete, capturas, lista de incidencias resueltas y aprobación de textos. Si cambia contenido científico o un recurso importante, repetir la revisión afectada.

No se ofrece certificación científica, de seguridad operacional ni de accesibilidad a partir de estas pruebas. Su resultado será la evidencia de calidad de una presentación conceptual local.
