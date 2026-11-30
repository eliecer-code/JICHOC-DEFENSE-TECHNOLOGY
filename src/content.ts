export const titles = [
  'JICHOC Technology Center', 'JICHOC CONSULTORÍA S.A.S.', 'Contexto institucional', 'OSRF',
  'Portafolio tecnológico', 'OSRF SHIELD', 'OSRF INTELLIGENCE', 'Simulation Lab',
  'Investigación y validación', 'Ruta de desarrollo', 'Cooperación institucional',
  'Conversemos sobre investigación',
] as const;

export const chapterId = (index: number) => String(index + 1).padStart(2, '0');
export type ContentStatus = 'Pending' | 'Conceptual' | 'Illustrative' | 'Documented' | 'Approved';
export const pending = 'Pendiente de confirmación';
export const company = {
  name: titles[1], source: 'Brief de JICHOC', status: 'Documented' as ContentStatus,
  mission: pending, vision: pending, capabilities: pending,
};
export const scientific = {
  status: 'Pending' as ContentStatus, source: 'Documentación científica de JICHOC pendiente',
  topics: ['Fundamentos matemáticos', 'Publicaciones', 'Visualizaciones autorizadas', 'Resultados experimentales', 'Limitaciones científicas', 'Nivel TRL'],
};
export const leads: Record<number, string> = {
  0: 'Centro virtual de investigación y demostración tecnológica.',
  1: 'Una propuesta empresarial para explorar líneas de investigación, desarrollo e innovación.',
  2: 'Punto de partida para una conversación con el Departamento de Comunicaciones CEDE6.',
  3: 'Núcleo de investigación de las dos líneas propuestas por JICHOC.',
  4: 'Dos líneas de investigación vinculadas a OSRF en la propuesta empresarial.',
  5: 'Una maqueta ficticia para recorrer la revisión humana de eventos preparados.',
  6: 'Exploración de fuentes, respuestas preparadas y relaciones documentales.',
  7: 'Explora la relación entre capacidad y demanda en un servicio genérico.',
  8: 'Qué documentación hace falta para respaldar las afirmaciones científicas.',
  9: 'Secuencia preliminar sujeta a documentación, revisión y acuerdos.',
  10: 'Vías de conversación para definir un alcance conjunto.',
  11: 'Documentar la propuesta, acordar sus límites y definir un proceso de validación.',
};
export const editorial: Record<number, [string, string][]> = {
  1: [['Misión', company.mission], ['Visión', company.vision], ['Capacidades', company.capabilities]],
  2: [['Necesidades institucionales', 'Por confirmar con los interlocutores institucionales.'], ['Justificación', 'Explorar preguntas de investigación y posibles formas de cooperación.'], ['Objetivo de la conversación', 'Presentar dos líneas propuestas y acordar qué evidencia se requiere.']],
  8: [['Metodología', 'Protocolo y criterios pendientes de definición científica.'], ['Evidencia y publicaciones', 'Fuentes, versiones y permisos pendientes de entrega.'], ['Resultados y limitaciones', 'Documentación experimental pendiente.'], ['Nivel TRL', pending]],
  9: [['Presentación conceptual', 'V0.1 del centro virtual de demostración.'], ['Documentación científica', 'Fase propuesta, condicionada a la entrega de evidencia.'], ['Revisión y validación', 'Fase propuesta, con criterios y responsables por acordar.']],
  10: [['Cooperación institucional', 'Delimitar preguntas y alcance de una conversación técnica.'], ['Investigación conjunta', 'Definir qué aportes y responsabilidades se podrían acordar.'], ['Validación científica', 'Identificar responsables y condiciones de revisión.'], ['Alternativas de financiación', 'Por evaluar y aprobar por JICHOC.'], ['Próximo paso', 'Acordar una revisión documental y un punto de contacto.']],
};

export const events = [
  { title: 'Evento 01', description: 'Apertura de una ficha de ejemplo para revisión.', reference: 'Guion sintético · ficha A' },
  { title: 'Evento 02', description: 'Verificación del contenido de una ficha preparada.', reference: 'Guion sintético · ficha B' },
  { title: 'Evento 03', description: 'Cierre del recorrido de demostración.', reference: 'Guion sintético · ficha C' },
] as const;

export const documents = [
  { id: 'D01', title: 'Nota de alcance', excerpt: 'La revisión inicial se limita a documentar supuestos y preguntas abiertas.', relation: 'Define el alcance de la revisión.' },
  { id: 'D02', title: 'Minuta de revisión', excerpt: 'Se propone contrastar los supuestos de la nota antes de programar una revisión formal.', relation: 'Cita la nota de alcance.' },
  { id: 'D03', title: 'Ficha de evidencias', excerpt: 'Cada afirmación debe registrar fuente, versión y responsable de revisión.', relation: 'Describe cómo registrar evidencia.' },
] as const;

export const queries = [
  { question: '¿Cuál es el alcance?', answer: 'La revisión inicial registra supuestos y preguntas abiertas.', source: 0 },
  { question: '¿Qué se propone revisar?', answer: 'Contrastar los supuestos antes de programar una revisión formal.', source: 1 },
  { question: '¿Cómo se registra una evidencia?', answer: 'Registrar la fuente, la versión y el responsable de revisión.', source: 2 },
] as const;
