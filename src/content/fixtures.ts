// Datos documentales y fixtures sintéticos fieles al Anteproyecto (13 págs.)
// y al documento conceptual OSRF+IA SHIELD INTELLIGENCE (49 págs.).

export interface ProblemRecord {
  id: string;
  label: string;
  category: 'entorno' | 'fuentes' | 'incertidumbre';
  categoryLabel: string;
  detail: string;
}

export const problemRecords: ProblemRecord[] = [
  {
    id: 'REC-01',
    label: 'Orografía andina y corredores dispersos',
    category: 'entorno',
    categoryLabel: 'Entorno aéreo',
    detail: 'La diversidad geográfica colombiana exige herramientas de representación comprensible.',
  },
  {
    id: 'REC-02',
    label: 'Dependencia de enlaces de comunicaciones',
    category: 'entorno',
    categoryLabel: 'Entorno aéreo',
    detail: 'La continuidad del servicio requiere observabilidad sin interferir comunicaciones legítimas.',
  },
  {
    id: 'REC-03',
    label: 'Creciente disponibilidad de vehículos UAV',
    category: 'entorno',
    categoryLabel: 'Entorno aéreo',
    detail: 'Plantea retos de observación experimental bajo regulación aeronáutica y del espectro.',
  },
  {
    id: 'REC-04',
    label: 'Informes técnicos y actas heterogéneas',
    category: 'fuentes',
    categoryLabel: 'Fuentes documentales',
    detail: 'Formatos distintos dificultan cruzar tiempos y eventos entre dependencias.',
  },
  {
    id: 'REC-05',
    label: 'Series históricas y bitácoras de mantenimiento',
    category: 'fuentes',
    categoryLabel: 'Fuentes documentales',
    detail: 'Requieren trazabilidad para distinguir coincidencias temporales de relaciones causales.',
  },
  {
    id: 'REC-06',
    label: 'Registros incompletos y brechas sin verificación',
    category: 'incertidumbre',
    categoryLabel: 'Incertidumbres',
    detail: 'Sin estadísticas institucionales previas; exige explicitar lo pendiente antes de concluir.',
  },
];

export const researchFramework = {
  question:
    '¿En qué medida la integración experimental de OSRF e IA puede mejorar la interpretación de información aérea y documental, la visualización de acontecimientos y la evaluación de hipótesis, bajo condiciones controladas y supervisión humana?',
  justification:
    'Fortalecer capacidades nacionales de investigación aplicada y reducir la distancia entre datos complejos y decisiones comprensibles. La conveniencia de invertir deberá establecerse mediante evidencia comparativa, costos verificables y revisión de riesgos, no mediante afirmaciones anticipadas de superioridad.',
  generalObjective:
    'Evaluar la viabilidad científica y tecnológica de una plataforma OSRF+IA para monitoreo aéreo experimental y consultoría inteligente de investigación institucional.',
  specificObjectives: [
    {
      id: 'OE-01',
      title: 'Visualización aérea ficticia',
      detail: 'Desarrollar un demostrador de visualización de eventos aéreos ficticios y evaluar su claridad y consistencia.',
      line: 'OSRF SHIELD',
    },
    {
      id: 'OE-02',
      title: 'Alcance y límites de protección',
      detail: 'Estudiar el alcance general y las restricciones de las futuras líneas de protección aérea, sin desarrollar mecanismos de neutralización en el alcance inicial.',
      line: 'OSRF SHIELD',
    },
    {
      id: 'OE-03',
      title: 'Agente consultor trazable',
      detail: 'Diseñar un agente consultor que analice fuentes autorizadas, formule hipótesis contrastables y documente incertidumbres.',
      line: 'OSRF INTELLIGENCE',
    },
    {
      id: 'OE-04',
      title: 'Simulación 3D y 4D',
      detail: 'Construir simulaciones 3D y 4D de situaciones no operacionales y comparar sus resultados con referencias conocidas.',
      line: 'OSRF INTELLIGENCE',
    },
    {
      id: 'OE-05',
      title: 'Criterios y gobernanza',
      detail: 'Definir criterios de validación, gobernanza y cooperación institucional para decidir la continuidad del proyecto.',
      line: 'Cooperación CEDE6',
    },
  ],
  references: [
    'Skolnik (2008) — Radar handbook',
    'Russell & Norvig (2021) — Artificial intelligence: A modern approach',
    'NIST (2023) — AI Risk Management Framework (AI RMF 1.0)',
  ],
};

export interface OsrfNodeInfo {
  id: 'osrf' | 'ia' | 'shield' | 'intelligence' | 'pending';
  label: string;
  role: string;
  detail: string;
  status: string;
}

export const osrfNodes: OsrfNodeInfo[] = [
  {
    id: 'osrf',
    label: 'Núcleo OSRF',
    role: 'Propuesta matemática propia',
    detail: 'Planteado para estudiar patrones, regularidades y reconstrucción de información en fenómenos complejos.',
    status: 'Pendiente de entrega técnica',
  },
  {
    id: 'ia',
    label: 'Inteligencia Artificial',
    role: 'Interpretación contextual',
    detail: 'Aporta métodos de inferencia, organización documental y explicación comprensible para el operador o investigador.',
    status: 'En diseño conceptual',
  },
  {
    id: 'shield',
    label: 'OSRF SHIELD',
    role: 'Línea 01 · Observación aérea',
    detail: 'Representación virtual de eventos sintéticos y estudio de restricciones futuras de protección. Criterios de validación independientes.',
    status: 'Demostrador sintético (Etapa 1)',
  },
  {
    id: 'intelligence',
    label: 'OSRF INTELLIGENCE',
    role: 'Línea 02 · Consultoría investigativa',
    detail: 'Análisis de fuentes autorizadas, contraste de hipótesis A/B/C y simulación 4D. Pruebas independientes de SHIELD.',
    status: 'Corpus civil ficticio',
  },
  {
    id: 'pending',
    label: 'Pendiente científico',
    role: 'Rigurosidad y transparencia',
    detail: 'La formulación matemática exacta, supuestos, código y pruebas de reproducibilidad permanecen pendientes de entrega por el titular.',
    status: 'Sin ecuaciones ni métricas inventadas',
  },
];

export interface ShieldStageDef {
  id: 'etapa-1' | 'etapa-2' | 'etapa-3';
  number: string;
  title: string;
  scopeBadge: string;
  summary: string;
  details: string;
}

export const shieldStages: ShieldStageDef[] = [
  {
    id: 'etapa-1',
    number: 'Etapa 01',
    title: 'Observación aérea y representación virtual',
    scopeBadge: 'Alcance del demostrador inicial',
    summary: 'Estudio de radar como línea de observación y traducción a un entorno virtual tridimensional comprensible.',
    details: 'Distingue dato observado sintético, simulado y desconocido con revisión humana auditable. No afirma precisión ni alcance de radar en campo.',
  },
  {
    id: 'etapa-2',
    number: 'Etapa 02',
    title: 'Investigación en protección por radiofrecuencia',
    scopeBadge: 'Línea futura · fuera del prototipo inicial',
    summary: 'Estudio de viabilidad, seguridad electromagnética y restricciones legales para proteger comunicaciones legítimas.',
    details: 'Sin diseño ni pruebas de interferencia dirigida. Que un UAV no responda a RF no demuestra por sí sola control por fibra óptica ni autonomía.',
  },
  {
    id: 'etapa-3',
    number: 'Etapa 03',
    title: 'Investigación en plataformas UAV',
    scopeBadge: 'Línea futura condicionada',
    summary: 'Evaluación conceptual y normativa de plataformas aéreas propias bajo supervisión humana permanente.',
    details: 'Condicionada a evaluación científica, jurídica y aeronáutica. Excluye algoritmos de interceptación, neutralización o coordinación autónoma.',
  },
];

export interface ShieldMarker {
  id: 'EV-01' | 'EV-02' | 'EV-03';
  title: string;
  category: 'Observado sintético' | 'Simulado ilustrativo' | 'Segmento desconocido';
  summary: string;
  provenance: string;
  cameraPreset: string;
}

export const shieldMarkers: ShieldMarker[] = [
  {
    id: 'EV-01',
    title: 'Sector Norte · Mástil de referencia',
    category: 'Observado sintético',
    summary: 'Registro preparado en el guion conceptual para ilustrar cómo un punto observado ficticio conserva fecha, procedencia y verificación humana.',
    provenance: 'Guion sintético §8 · Marca temporal ficticia 09:12 · Sin coordenadas reales',
    cameraPreset: 'north',
  },
  {
    id: 'EV-02',
    title: 'Corredor Valle · Trayecto ilustrativo',
    category: 'Simulado ilustrativo',
    summary: 'Trayectoria conceptual predefinida para evaluar si técnicos no especialistas comprenden la elevación y el contexto espacial en el relieve.',
    provenance: 'Simulación ficticia §9 · No proviene de sensores ni seguimiento real',
    cameraPreset: 'valley',
  },
  {
    id: 'EV-03',
    title: 'Flanco Sur · Zona de incertidumbre',
    category: 'Segmento desconocido',
    summary: 'Señala explícitamente un área sin cobertura demostrativa para recordar al revisor dónde faltan registros antes de emitir observaciones.',
    provenance: 'Regla de trazabilidad §8 · Dato faltante marcado al operador',
    cameraPreset: 'south',
  },
];

export const shieldValidation = {
  criteria: [
    'Consistencia de la representación virtual frente a datos de referencia sintéticos.',
    'Latencia de actualización de la interfaz durante la revisión humana.',
    'Proporción de eventos sintéticos representados con origen y fecha trazables.',
    'Comprensión real de la escena y sus limitaciones por usuarios no técnicos.',
  ],
  oversight: [
    'Responsabilidades definidas por operador y revisor.',
    'Registros auditables de observaciones y cambios de estado.',
    'Revisión sistemática de errores e incertidumbres.',
    'Separación estricta entre observación y cualquier actuación futura.',
  ],
};

export interface CapabilityStep {
  id: string;
  index: string;
  title: string;
  summary: string;
  roleInCase: string;
}

export const intelligenceCapabilities: CapabilityStep[] = [
  {
    id: 'cap-1',
    index: '01',
    title: 'Observación inteligente',
    summary: 'Organiza fuentes autorizadas, fechas y hechos verificables, señalando vacíos documentales.',
    roleInCase: 'Reúne DOC-01, DOC-02 y DOC-03 identificando la caída 09:18–10:00 y sus faltantes.',
  },
  {
    id: 'cap-2',
    index: '02',
    title: 'Reconocimiento de patrones',
    summary: 'Estudia regularidades, coincidencias temporales e inconsistencias (con OSRF sujeto a especificación).',
    roleInCase: 'Detecta la coincidencia entre ventana técnica (08:40–09:10) y ascenso de demanda (09:05–09:17).',
  },
  {
    id: 'cap-3',
    index: '03',
    title: 'Razonamiento analítico',
    summary: 'Relaciona acontecimientos, fuentes y contradicciones manteniendo el contexto completo del caso.',
    roleInCase: 'Contrasta ausencia de alarma hardware en DOC-01 frente al cierre sin firma en DOC-02.',
  },
  {
    id: 'cap-4',
    index: '04',
    title: 'Formulación de hipótesis',
    summary: 'Construye explicaciones alternativas contrastables sin ocultar cuando la evidencia es insuficiente.',
    roleInCase: 'Estructura Fallo técnico (A), Sobrecarga (B) e Información insuficiente (C).',
  },
  {
    id: 'cap-5',
    index: '05',
    title: 'Simulación espacio-temporal',
    summary: 'Proyecta escenarios en 3D y 4D (X, Y, Z, T) diferenciando hechos conocidos, interpolaciones y brechas.',
    roleInCase: 'Visualiza T0–T4 y el segmento desconocido 09:17–09:35 junto al ejercicio de capacidad/demanda.',
  },
  {
    id: 'cap-6',
    index: '06',
    title: 'Asesoramiento inteligente',
    summary: 'Propone preguntas de verificación y preserva la decisión final en el investigador humano.',
    roleInCase: 'Sugiere recopilar el acta firmada y la serie completa antes de establecer una conclusión.',
  },
];

export const mentalistAnalogy = [
  { human: 'Observa detalles que otros pasan por alto', system: 'Procesa fuentes autorizadas preservando fechas y vacíos' },
  { human: 'Identifica patrones desde su experiencia', system: 'Estudia regularidades mediante OSRF (pendiente) e IA' },
  { human: 'Relaciona acontecimientos y detecta contradicciones', system: 'Construye trazabilidad entre documentos, supuestos y brechas' },
  { human: 'Reconstruye mentalmente la situación y ajusta hipótesis', system: 'Simula escenarios 3D/4D y actualiza hipótesis ante nuevos datos' },
];

export interface SyntheticDocument {
  id: 'DOC-01' | 'DOC-02' | 'DOC-03';
  title: string;
  date: string;
  summary: string;
  gap: string;
}

export const syntheticDocuments: SyntheticDocument[] = [
  {
    id: 'DOC-01',
    title: 'Informe de disponibilidad del servicio',
    date: '2026-10-14 · Registro ficticio',
    summary: 'Reporta interrupción de continuidad entre 09:18 y 10:00 en nodo civil de pruebas. No consigna diagnóstico definitivo de causa raíz ni alarma de hardware.',
    gap: 'Falta verificación cruzada con bitácora eléctrica y telemetría de carga local.',
  },
  {
    id: 'DOC-02',
    title: 'Bitácora técnica de mantenimiento',
    date: '2026-10-14 · Registro ficticio',
    summary: 'Consigna ventana preventiva entre 08:40 y 09:10 sobre componentes auxiliares del nodo civil antes del incidente.',
    gap: 'Carece de firma de cierre técnico y lista de verificación posterior a las 09:10.',
  },
  {
    id: 'DOC-03',
    title: 'Registro horario de demanda',
    date: '2026-10-14 · Registro ficticio',
    summary: 'Muestra tendencia ascendente de solicitudes concurrentes entre 09:05 y 09:17 previa a la caída del servicio.',
    gap: 'Pérdida de muestreo durante 18 minutos críticos (09:17–09:35) y sin umbral certificado.',
  },
];

export interface AgentQueryItem {
  id: string;
  question: string;
  answer: string;
  citations: ('DOC-01' | 'DOC-02' | 'DOC-03')[];
  missingData: string;
}

export const agentQueries: AgentQueryItem[] = [
  {
    id: 'Q1',
    question: '¿Qué información tenemos disponible?',
    answer: 'Se dispone de tres registros ficticios del 2026-10-14: la caída 09:18–10:00 (DOC-01), una ventana preventiva 08:40–09:10 (DOC-02) y un incremento de demanda 09:05–09:17 (DOC-03).',
    citations: ['DOC-01', 'DOC-02', 'DOC-03'],
    missingData: 'Cierre técnico firmado y serie continua entre 09:17 y 09:35.',
  },
  {
    id: 'Q2',
    question: '¿Qué hipótesis pueden formularse?',
    answer: 'Se contrastan tres explicaciones sin probabilidades inventadas: Hipótesis A (fallo técnico tras intervención), Hipótesis B (sobrecarga de demanda) e Hipótesis C (información insuficiente para concluir).',
    citations: ['DOC-01', 'DOC-02', 'DOC-03'],
    missingData: 'Ninguna hipótesis queda demostrada con las fuentes actuales.',
  },
  {
    id: 'Q3',
    question: '¿Qué información hace falta?',
    answer: 'Faltan tres soportes antes de decidir: acta firmada de cierre de mantenimiento posterior a las 09:10, bitácora eléctrica local y telemetría completa de 09:17 a 09:35.',
    citations: ['DOC-02', 'DOC-03'],
    missingData: 'Ventana crítica 09:17–09:35 sin muestreo verificado.',
  },
  {
    id: 'Q4',
    question: '¿Cuál es la recomendación del agente?',
    answer: 'Mantener abiertas las hipótesis A y B bajo Hipótesis C, contrastar los registros originales y recopilar la evidencia faltante bajo supervisión del investigador responsable.',
    citations: ['DOC-01', 'DOC-02', 'DOC-03'],
    missingData: 'La aceptación final corresponde exclusivamente al investigador humano.',
  },
];

export interface HypothesisDef {
  id: 'A' | 'B' | 'C';
  title: string;
  assumption: string;
  evidence: string;
  contradiction: string;
  pending: string;
  question: string;
}

export const hypothesesData: HypothesisDef[] = [
  {
    id: 'A',
    title: 'Hipótesis A — Fallo técnico',
    assumption: 'La intervención preventiva 08:40–09:10 habría dejado un componente auxiliar inestable.',
    evidence: 'DOC-02 registra ventana técnica previa al corte reportado en DOC-01 a las 09:18.',
    contradiction: 'DOC-01 no consigna alarma de hardware y DOC-03 muestra pico simultáneo de carga.',
    pending: 'Acta firmada de cierre técnico y verificación posterior a las 09:10.',
    question: '¿Se restableció la redundancia antes de las 09:18?',
  },
  {
    id: 'B',
    title: 'Hipótesis B — Sobrecarga del servicio',
    assumption: 'El ascenso de solicitudes concurrentes habría superado la capacidad nominal del nodo.',
    evidence: 'DOC-03 registra tendencia ascendente entre 09:05 y 09:17 antes de la interrupción.',
    contradiction: 'El umbral exacto de saturación no está acreditado y falta el tramo crítico.',
    pending: 'Serie completa de demanda entre 09:17 y 09:35 y capacidad certificada.',
    question: '¿Superó el volumen la capacidad nominal o coincidió con la ventana técnica?',
  },
  {
    id: 'C',
    title: 'Hipótesis C — Información insuficiente',
    assumption: 'Los vacíos documentales impiden descartar A o B o atribuir causa única.',
    evidence: 'Coexisten ausencia de firma en DOC-02 y pérdida de muestreo de 18 minutos en DOC-03.',
    contradiction: 'No contradice A ni B; exige mantenerlas abiertas hasta completar la evidencia.',
    pending: 'Registros primarios completos y verificación independiente.',
    question: '¿Qué fuente autorizada cierra la brecha temporal 09:17–09:35?',
  },
];

export interface Building4DStep {
  id: string;
  time: string;
  label: string;
  stateKind: 'Conocido' | 'Interpolado' | 'Desconocido';
  detail: string;
}

export const building4DSteps: Building4DStep[] = [
  { id: 'T0', time: '08:30', label: 'Base', stateKind: 'Conocido', detail: 'Operación nominal registrada en los tres niveles espaciales (X, Y, Z).' },
  { id: 'T1', time: '09:00', label: 'Transición', stateKind: 'Interpolado', detail: 'Ventana de mantenimiento en curso; estados intermedios estimados para el ejercicio.' },
  { id: 'T2', time: '09:18', label: 'Evento', stateKind: 'Desconocido', detail: 'Inicio de caída y pérdida de muestreo 09:17–09:35 en DOC-03.' },
  { id: 'T3', time: '09:40', label: 'Revisión', stateKind: 'Interpolado', detail: 'Verificación técnica en curso y recuperación gradual ilustrativa.' },
  { id: 'T4', time: '10:00', label: 'Cierre', stateKind: 'Conocido', detail: 'Restablecimiento reportado en DOC-01; brecha previa sigue abierta.' },
];

export const techCenterStations = [
  {
    id: 'shield',
    title: 'OSRF SHIELD',
    summary: 'Maqueta topográfica ficticia de Etapa 1, marcadores sintéticos y revisión humana.',
    targetScene: 5,
  },
  {
    id: 'intelligence',
    title: 'OSRF INTELLIGENCE',
    summary: 'Agente consultor, fuentes sintéticas DOC-01..03 y contraste de hipótesis A/B/C.',
    targetScene: 9,
  },
  {
    id: 'simlab',
    title: 'Simulation Lab',
    summary: 'Reconstrucción espacio-temporal 4D (X, Y, Z, T) y ejercicio de capacidad y demanda.',
    targetScene: 10,
  },
  {
    id: 'research',
    title: 'Research Center',
    summary: 'Diseño experimental, distinción visión/validación, marco normativo y ruta de 18 meses.',
    targetScene: 12,
  },
];

export const methodologyPhases = [
  { id: 'F1', title: 'Requisitos y riesgos', detail: 'Levantamiento conjunto de necesidades, restricciones normativas y matriz de riesgos.' },
  { id: 'F2', title: 'Especificación y diseño', detail: 'Recepción técnica de formulación OSRF, protocolos sintéticos y conjuntos separados de prueba.' },
  { id: 'F3', title: 'Demostradores', detail: 'Construcción controlada de visores 3D/4D y agente documental trazable.' },
  { id: 'F4', title: 'Pruebas comparadas', detail: 'Evaluación con entradas equivalentes frente a métodos de referencia y reporte de dispersiones.' },
  { id: 'F5', title: 'Decisión de continuidad', detail: 'Si no se demuestra mejora atribuible a OSRF, se documenta el resultado y se revisa la hipótesis.' },
];

export const roadmap18Months = [
  { id: 'M1', window: 'Meses 1–3', activity: 'Requisitos y riesgos', deliverable: 'Documento de alcance', note: 'Definición conjunta de requisitos, límites legales y criterios de aceptación.' },
  { id: 'M2', window: 'Meses 4–6', activity: 'Especificación y diseño', deliverable: 'Protocolos y datos sintéticos', note: 'Especificación matemática OSRF y diseño reproducible de demostradores.' },
  { id: 'M3', window: 'Meses 7–10', activity: 'Demostradores', deliverable: 'Visor y agente documental', note: 'Implementación controlada para SHIELD Etapa 1 e INTELLIGENCE.' },
  { id: 'M4', window: 'Meses 11–14', activity: 'Evaluación controlada', deliverable: 'Informe de pruebas', note: 'Comparación con referencias, tasas de trazabilidad y evaluación con usuarios.' },
  { id: 'M5', window: 'Meses 15–18', activity: 'Revisión y cierre', deliverable: 'Informe de viabilidad', note: 'Balance técnico, jurídico y económico para decidir continuidad institucional.' },
];

export const resourcesTable2 = [
  { role: 'Dirección científica', purpose: 'Especificación OSRF y revisión metodológica' },
  { role: 'Ingeniería de software y datos', purpose: 'Demostradores y trazabilidad' },
  { role: 'Especialistas en visualización', purpose: 'Entornos 3D y 4D' },
  { role: 'Evaluadores y asesores', purpose: 'Pruebas, seguridad y cumplimiento' },
];

export const cooperationSteps = [
  { step: '01', title: 'Mesa técnica inicial', detail: 'Encuentro exploratorio entre JICHOC CONSULTORÍA S.A.S. e interlocutores designados de CEDE6.' },
  { step: '02', title: 'Definición de requisitos', detail: 'Acuerdo conjunto sobre necesidades reales y alcance acotado de prueba de concepto.' },
  { step: '03', title: 'Revisión técnica OSRF', detail: 'Entrega y revisión confidencial de la especificación matemática y supuestos del titular.' },
  { step: '04', title: 'Responsabilidades y PI', detail: 'Definición formal de roles, permisos de información y acuerdos de propiedad intelectual.' },
  { step: '05', title: 'Criterios de aceptación', detail: 'Umbrales verificables previos a cada fase experimental sin presuposición de resultados.' },
  { step: '06', title: 'Evaluación de viabilidad', detail: 'Cotizaciones reales, presupuesto verificado y decisión expresa por fases.' },
];
