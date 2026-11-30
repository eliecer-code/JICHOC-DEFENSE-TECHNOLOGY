# Instrucciones de trabajo — JICHOC

## Estado y autorización

El usuario aprobó la implementación local del prototipo conceptual V0.1. Mantener el alcance aprobado y limitar los cambios a este directorio. Cualquier publicación, integración científica u operación real requiere autorización separada.

## Fuentes de verdad

Leer PRODUCT.md y el documento correspondiente a la tarea: DESIGN.md, ARCHITECTURE.md, STORYBOARD.md, IMPLEMENTATION_PLAN.md, CONTENT_INVENTORY.md, SCIENTIFIC_DEPENDENCIES.md o RISKS.md. Son propuestas hasta aprobación. Mantener cada decisión en su documento dueño y enlazarla desde otros.

## Integridad de contenido

- No inventar fundamentos, ecuaciones, algoritmos, métricas, resultados, TRL, capacidades, clientes, avales ni acuerdos.
- No crear funciones operativas de detección, seguimiento, interceptación o neutralización; no sensores, coordenadas ni instalaciones militares reales.
- Fixtures preparados y documentos ficticios deben llevar marcas visibles conceptuales/sintéticas, también en capturas e informes.
- Todo contenido científico exige fuente, estado y autorización de distribución. «Documentado» no significa validado; la validación identifica responsable y alcance.
- No integrar OSRF a partir de supuestos. La integración científica futura requiere alcance y autorización propios.

## Ingeniería y diseño

Aplicar Ponytail: resolver con plataforma y dependencias mínimas, sin abstracciones anticipadas. Impeccable gobierna evaluación visual; Emil Design Engineering orienta propósito, respuesta inmediata y movimiento reducido. No instalar todas las skills/dependencias ni asumir que están disponibles en una nueva sesión: verificar.

El expositor controla las escenas; no scroll global infinito ni avance automático. Teclado no interfiere con consultas, sliders o controles enfocados. Movimiento reducido y fallback sin WebGL conservan información y acciones. Las referencias comerciales inspiran principios, nunca se copian como identidad JICHOC.

## Privacidad y operación

No credenciales, documentos reservados o notas sensibles en repositorio, bundle, logs o servicios externos. Los originales científicos restringidos se mantienen fuera del proyecto. Sin CDN, fuentes remotas, analítica, IA remota, backend ni telemetría de la aplicación. Documentar licencias y revisar scripts/telemetría de herramientas antes de activarlos. Trail Code solo se configura cuando exista código; no inicializarlo globalmente como efecto secundario.

## Verificación y entrega tras aprobación

Ejecutar pruebas pertinentes de navegación, contenido, fixtures, accesibilidad, offline, errores y 1080p/4K según RISKS.md. Verificar visualmente en equipo/proyector real cuando estén disponibles. No declarar resultados de pruebas no ejecutadas ni usar presupuestos de rendimiento como mediciones. Informar cambios, evidencia y límites. Delegar solo tareas aisladas cuando lo autorice el usuario o la skill aplicable, sin duplicar trabajo ni modificar el mismo documento simultáneamente.
