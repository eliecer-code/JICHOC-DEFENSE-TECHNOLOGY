# JICHOC DEFENSE TECHNOLOGY — producto

<!-- impeccable:product-schema 1 -->

Estado de producto al 30 de noviembre de 2026. El usuario autorizó la implementación local de JICHOC Technology Center — Concept Prototype V0.1.

## Platform

web

## Stack

React, TypeScript, Vite, CSS/WAAPI, SVG, Three.js diferido y Playwright. Decisiones y alternativas en ARCHITECTURE.md.

## Usuarios y propósito

Expositor de JICHOC CONSULTORÍA S.A.S. frente a una audiencia institucional del Departamento de Comunicaciones CEDE6 del Ejército Nacional de Colombia. La experiencia debe explicar la propuesta empresarial, sus dos líneas de investigación y los siguientes pasos de cooperación. No se afirma patrocinio, aval, alianza existente ni una necesidad oficial de esa institución.

Nombre provisional: **JICHOC DEFENSE TECHNOLOGY**. Subtítulo: **Centro virtual de investigación y demostración tecnológica**. Interfaz y exposición propuestas en español; nombres de producto preservados. La duración del encuentro y el equipo de presentación aún no están confirmados.

## Alcance y resultado esperado

Pitch deck web local, controlado por escenas, con narrativa institucional y demostradores conceptuales. El público debe distinguir lo propuesto, lo pendiente de evidencia y lo demostrado de manera ilustrativa. Éxito: completar el recorrido ensayado sin conexión, entender las dos líneas y acordar una conversación sobre documentación y validación futura, sin inferir capacidades científicas verificadas.

OSRF SHIELD representa una propuesta experimental de monitoreo, detección pasiva y alerta de vehículos aéreos no tripulados. En el producto solo se mostrarán un entorno ficticio, eventos preparados y revisión humana conceptual. OSRF INTELLIGENCE representa una propuesta de análisis documental e investigación; su demostrador será un corpus local ficticio o público, consultas preparadas y respuestas ilustrativas con referencias.

## Contexto de uso

Presentación presencial, navegador de escritorio, pantalla 16:9 a 1920 × 1080 y 3840 × 2160. Navegación por teclado, capítulos, acceso directo, pantalla completa, reinicio y omisión. No hay scroll global infinito. La aplicación debe funcionar desde un servidor estático local sin acceso a internet; el procedimiento concreto se verificará en implementación. Abrir directamente mediante file:// no es un requisito.

## Evidencia disponible y análisis del documento

La presentación se apoya en el anteproyecto de JICHOC y en el documento complementario «OSRF+IA SHIELD INTELLIGENCE». El anteproyecto define el alcance de los demostradores y documenta una propuesta de investigación. La especificación matemática, el código del modelo y los resultados experimentales siguen pendientes. [Inventario de fuentes](CONTENT_INVENTORY.md)

Confirmado por el brief: empresa y destinatario de la presentación; dos líneas propuestas; carácter conceptual de la primera versión; necesidad de funcionar offline y mantener trazabilidad. Desconocido: fundamento OSRF, implementación existente, madurez, variables, restricciones, resultados y capacidades verificadas. No hay base para atribuir precisión, latencia, alcance, ventajas comparativas, validación científica o un TRL.

## Restricciones obligatorias

- No ecuaciones, algoritmos, métricas o resultados inventados atribuidos a OSRF.
- No detección, seguimiento, interceptación, neutralización, sensores ni instalaciones reales. Sin telemetría o coordenadas operativas.
- No backend, autenticación, base de datos, IA remota ni subida de documentos en el MVP.
- No información confidencial en servicios externos, repositorio, bundle o notas. Offline no equivale a confidencial: los archivos distribuidos son inspeccionables.
- Ninguna publicación automática. Recursos, fuentes y modelos empaquetados localmente con autorización y licencia.
- Toda demostración e informe derivado conserva una identificación visible de su carácter conceptual/sintético.

## Principios de producto

1. La evidencia tiene procedencia y estado explícitos; la apariencia nunca suplanta la evidencia.
2. El expositor controla el ritmo; no hay avances automáticos que le quiten el control.
3. Las escenas siguen siendo comprensibles con movimiento reducido y sin WebGL.
4. Se separa el contenido científico de las vistas para actualizarlo sin rehacer el motor.
5. Cada dependencia resuelve una necesidad concreta y medible.

## Accesibilidad

Requisitos confirmados: teclado y movimiento reducido. Meta propuesta: WCAG 2.2 AA para la interfaz DOM, gráficos con equivalentes textuales y legibilidad en proyección; no se declara conformidad antes de probar. El canvas no contiene controles ni evidencia exclusiva.

## Insumos pendientes de JICHOC

La identidad de V0.1 es provisional. Quedan pendientes el logo y manual de marca, la reseña empresarial, la duración de reunión, el equipo y proyector, los contactos autorizados y la documentación científica. Estos insumos condicionan la preparación de sala y cualquier afirmación institucional o científica adicional.

## Mapa de documentación

Cada dato tiene un dueño documental para evitar duplicación: PRODUCT.md (alcance), DESIGN.md (sistema visual y movimiento), ARCHITECTURE.md (stack, contenidos y carpetas), STORYBOARD.md (12 escenas), IMPLEMENTATION_PLAN.md (fases y aprobación), CONTENT_INVENTORY.md (activos), SCIENTIFIC_DEPENDENCIES.md (evidencia), RISKS.md (riesgos y aceptación), AGENTS.md (reglas de ejecución). Se conservan los nueve documentos solicitados porque sus responsabilidades son distintas; las tablas detalladas se enlazan, no se replican.
