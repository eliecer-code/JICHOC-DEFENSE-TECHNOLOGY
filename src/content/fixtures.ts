export interface LandscapeLayer {
  id: 'territory' | 'civilInfra' | 'abstractInfo' | 'environment';
  label: string;
  description: string;
}

export const landscapeLayers: LandscapeLayer[] = [
  {
    id: 'territory',
    label: 'Territorio',
    description: 'Relieve abstracto ficticio que contextualiza topografía compleja sin coordenadas reales.',
  },
  {
    id: 'civilInfra',
    label: 'Infraestructura civil ficticia',
    description: 'Edificaciones y nodos civiles genéricos de referencia para explicar organización espacial.',
  },
  {
    id: 'abstractInfo',
    label: 'Información abstracta',
    description: 'Planos y vectores conceptuales de vinculación documental y temporal, sin señales reales.',
  },
  {
    id: 'environment',
    label: 'Contexto ambiental',
    description: 'Atmósfera y retícula de escala que ordenan la lectura sin introducir vigilancia operativa.',
  },
];

export type FlipCategory = 'documentos' | 'cronologias' | 'relaciones' | 'preguntas';

export interface ScatteredRecord {
  id: string;
  code: string;
  title: string;
  category: FlipCategory;
  categoryLabel: string;
  note: string;
  tilt: string;
}

export const scatteredRecords: ScatteredRecord[] = [
  {
    id: 'REC-01',
    code: 'DOC-A',
    title: 'Bitácora de disponibilidad de enlace',
    category: 'documentos',
    categoryLabel: 'Documentos',
    note: 'Fuente primaria ficticia con ventanas de registro heterogéneas.',
    tilt: '-2.5deg',
  },
  {
    id: 'REC-02',
    code: 'CRON-01',
    title: 'Secuencia temporal 08:00–14:30',
    category: 'cronologias',
    categoryLabel: 'Cronologías',
    note: 'Ordenamiento horario ilustrativo para detectar huecos de registro.',
    tilt: '1.8deg',
  },
  {
    id: 'REC-03',
    code: 'REL-04',
    title: 'Cruce mantenimiento ↔ demanda',
    category: 'relaciones',
    categoryLabel: 'Relaciones',
    note: 'Coincidencia temporal entre ventana de revisión y pico sintético.',
    tilt: '-1.2deg',
  },
  {
    id: 'REC-04',
    code: 'PREG-02',
    title: '¿Existen registros faltantes entre 10:00 y 11:00?',
    category: 'preguntas',
    categoryLabel: 'Preguntas de investigación',
    note: 'Pregunta abierta dirigida al investigador antes de concluir.',
    tilt: '2.2deg',
  },
  {
    id: 'REC-05',
    code: 'DOC-B',
    title: 'Registro ficticio de intervención técnica',
    category: 'documentos',
    categoryLabel: 'Documentos',
    note: 'Anotación parcial pendiente de firma de verificación.',
    tilt: '-1.7deg',
  },
  {
    id: 'REC-06',
    code: 'REL-07',
    title: 'Dependencia de respaldo eléctrico civil',
    category: 'relaciones',
    categoryLabel: 'Relaciones',
    note: 'Vínculo documental explícito que exige contraste adicional.',
    tilt: '1.4deg',
  },
];

export interface OsrfConcept {
  id: string;
  label: string;
  explanation: string;
  nodeIndex: number;
}

export const osrfConcepts: OsrfConcept[] = [
  {
    id: 'matematicas',
    label: 'Matemáticas',
    explanation: 'Fundamento propuesto para la investigación de patrones y relaciones en la información.',
    nodeIndex: 0,
  },
  {
    id: 'informacion',
    label: 'Información',
    explanation: 'Materia prima para la interpretación y la representación de acontecimientos.',
    nodeIndex: 1,
  },
  {
    id: 'ia',
    label: 'Inteligencia artificial',
    explanation: 'Herramientas propuestas para complementar la interpretación contextual y apoyar la consulta.',
    nodeIndex: 2,
  },
  {
    id: 'patrones',
    label: 'Patrones',
    explanation: 'Objeto de investigación que deberá evaluarse mediante métodos comparativos y experimentales.',
    nodeIndex: 3,
  },
  {
    id: 'visualizacion',
    label: 'Visualización',
    explanation: 'Representación comprensible de datos, acontecimientos y relaciones.',
    nodeIndex: 4,
  },
  {
    id: 'investigacion',
    label: 'Investigación',
    explanation: 'Proceso de formulación, contraste y evaluación de hipótesis.',
    nodeIndex: 5,
  },
];

export const transversalPillars = [
  'Visualización',
  'Trazabilidad',
  'Investigación experimental',
  'Inteligencia artificial',
  'Supervisión humana',
] as const;

export const shieldStages = [
  {
    id: 'etapa-01',
    code: 'Etapa 01',
    title: 'Observación y representación virtual',
    description: 'El radar se plantea como línea de estudio para la observación aérea. El prototipo representa la experiencia del revisor mediante una maqueta 3D, fichas sintéticas con procedencia y una bitácora de observaciones.',
    scopeNote: 'Alcance inicial: representación virtual y revisión humana en un entorno ficticio. Las prestaciones de campo están pendientes de evaluación.',
    hasExperience: true,
  },
  {
    id: 'etapa-02',
    code: 'Etapa 02',
    title: 'Investigación en protección por radiofrecuencia',
    description: 'Línea futura de estudio sobre viabilidad, seguridad electromagnética y protección de las comunicaciones legítimas.',
    scopeNote: 'Fuera del demostrador inicial. Sujeta a revisión especializada y a las autorizaciones correspondientes.',
    hasExperience: false,
  },
  {
    id: 'etapa-03',
    code: 'Etapa 03',
    title: 'Investigación en plataformas UAV',
    description: 'Línea futura de evaluación conceptual y normativa de plataformas aéreas bajo supervisión humana.',
    scopeNote: 'Fuera del demostrador inicial. Alcance, responsabilidades y viabilidad por definir.',
    hasExperience: false,
  },
] as const;

export const intelligenceStages = [
  {
    title: 'Organizar las fuentes',
    description: 'La propuesta reúne documentos autorizados en un contexto de caso. Organiza fechas y hechos, conserva la procedencia y hace visibles las inconsistencias y vacíos. El análisis de patrones con OSRF queda sujeto a especificación y evaluación.',
    action: 'Abrir caso documental',
    sceneIndex: 14,
  },
  {
    title: 'Contrastar hipótesis',
    description: 'El agente consultor propuesto mantendría el contexto entre consultas y revisaría explicaciones al recibir nueva evidencia. Cada alternativa explicita sus supuestos, respaldo, contradicciones y datos faltantes para la revisión del investigador.',
    action: 'Comparar hipótesis',
    sceneIndex: 17,
  },
  {
    title: 'Reconstruir y simular',
    description: 'La reconstrucción 4D incorpora tiempo a una representación espacial. El laboratorio ficticio diferencia registros conocidos, interpolaciones y tramos sin información. La reconstrucción sirve para explorar supuestos y orientar verificaciones.',
    action: 'Explorar reconstrucción 4D',
    sceneIndex: 18,
  },
] as const;

export interface CampusBuildingInfo {
  id: string;
  name: string;
  summary: string;
}

export const campusBuildings: CampusBuildingInfo[] = [
  { id: 'PAB-NORTE', name: 'Pabellón Norte (Ficticio)', summary: 'Volumen de referencia arquitectónica empleado para orientar vistas de planta y alzado.' },
  { id: 'TORRE-OBS', name: 'Torre Central de Estudio (Ficticia)', summary: 'Elemento de altura intermedia que ilustra contraste de escala en la maqueta.' },
  { id: 'ALA-DOC', name: 'Ala Documental (Ficticia)', summary: 'Bloque horizontal vinculado al registro de anotaciones ilustrativas de revisión.' },
  { id: 'PATIO-TEC', name: 'Patio de Referencia (Ficticio)', summary: 'Espacio abierto central para ejemplificar separación entre zonas civiles genéricas.' },
];

export interface ShieldAnnotation {
  id: string;
  title: string;
  buildingId: string;
  origin: string;
  verificationState: 'Pendiente de revisión' | 'Revisado en demostración';
  referenceDoc: string;
  description: string;
}

export const shieldAnnotations: ShieldAnnotation[] = [
  {
    id: 'AN-01',
    title: 'Anotación ilustrativa A — Sector Norte',
    buildingId: 'PAB-NORTE',
    origin: 'Guion sintético precargado · Ficha S-01',
    verificationState: 'Pendiente de revisión',
    referenceDoc: 'Nota de entorno ficticio v0.1 (sin sensores)',
    description: 'Registro de ejemplo sobre la cubierta norte para demostrar cómo un revisor humano abre, contrasta y documenta una ficha.',
  },
  {
    id: 'AN-02',
    title: 'Anotación ilustrativa B — Volumen Central',
    buildingId: 'TORRE-OBS',
    origin: 'Guion sintético precargado · Ficha S-02',
    verificationState: 'Pendiente de revisión',
    referenceDoc: 'Bitácora conceptual de interfaz v0.1',
    description: 'Marca espacial ficticia destinada a ilustrar incertidumbre documental y distinción entre dato conocido y supuesto.',
  },
  {
    id: 'AN-03',
    title: 'Anotación ilustrativa C — Ala Documental',
    buildingId: 'ALA-DOC',
    origin: 'Guion sintético precargado · Ficha S-03',
    verificationState: 'Pendiente de revisión',
    referenceDoc: 'Protocolo ilustrativo de trazabilidad v0.1',
    description: 'Ejemplo de vinculación entre un punto del modelo arquitectónico y su ficha textual de respaldo ficticio.',
  },
  {
    id: 'AN-04',
    title: 'Anotación ilustrativa D — Patio de Referencia',
    buildingId: 'PATIO-TEC',
    origin: 'Guion sintético precargado · Ficha S-04',
    verificationState: 'Pendiente de revisión',
    referenceDoc: 'Cierre de recorrido demostrativo v0.1',
    description: 'Cierre de secuencia para validar legibilidad del rótulo conceptual y registro manual de observaciones.',
  },
];

export const shieldValidationIndicators = [
  { name: 'Consistencia de representación', status: 'Pendiente de evaluación' },
  { name: 'Latencia de actualización de la interfaz', status: 'Pendiente de evaluación' },
  { name: 'Correspondencia con eventos sintéticos de referencia', status: 'Pendiente de evaluación' },
  { name: 'Comprensión del usuario', status: 'Pendiente de evaluación' },
  { name: 'Trazabilidad de la información', status: 'Pendiente de evaluación' },
] as const;

export const intelligenceCapabilities = [
  {
    id: 'organizacion',
    title: 'Organización documental',
    description: 'Integrar y consultar fuentes autorizadas.',
    detail: 'Estructura corpus autorizados conservando metadatos de origen, versión y fecha antes de formular cualquier interpretación.',
  },
  {
    id: 'razonamiento',
    title: 'Razonamiento contextual',
    description: 'Mantener el contexto de una investigación.',
    detail: 'Conserva la continuidad entre preguntas sucesivas y permite revisar hipótesis cuando se incorporan nuevos documentos.',
  },
  {
    id: 'hipotesis',
    title: 'Hipótesis contrastables',
    description: 'Presentar explicaciones alternativas y sus supuestos.',
    detail: 'Expone múltiples explicaciones en paralelo para evitar sesgos de confirmación y señalar qué evidencia falta.',
  },
  {
    id: 'relaciones',
    title: 'Análisis de relaciones',
    description: 'Explorar acontecimientos e inconsistencias documentales.',
    detail: 'Mapea vínculos explícitos entre documentos, cronologías e interrogantes abiertas sin inferir causalidad automática.',
  },
  {
    id: 'simulacion',
    title: 'Simulación',
    description: 'Representar escenarios ficticios multidimensionales.',
    detail: 'Visualiza configuraciones espaciales y secuencias temporales diferenciando hechos registrados de interpolaciones.',
  },
  {
    id: 'trazabilidad',
    title: 'Trazabilidad',
    description: 'Relacionar afirmaciones con fuentes e incertidumbres.',
    detail: 'Cada respuesta enlaza con extractos identificables e informa explícitamente cuando la evidencia resulta insuficiente.',
  },
] as const;

export interface SyntheticDocument {
  id: 'DOC-01' | 'DOC-02' | 'DOC-03';
  title: string;
  date: string;
  tag: string;
  summary: string;
  excerpt: string;
  missingData: string;
}

export const syntheticDocuments: SyntheticDocument[] = [
  {
    id: 'DOC-01',
    title: 'Informe de disponibilidad del servicio',
    date: 'Registro ficticio · 2026-10-14',
    tag: 'Disponibilidad civil (sintético)',
    summary: 'Registra una interrupción de 42 minutos en un enlace civil ficticio de comunicaciones.',
    excerpt: 'Entre las 09:18 y las 10:00 se reportó caída de continuidad en el nodo civil de pruebas. No se consigna diagnóstico definitivo de causa raíz en el acta inicial.',
    missingData: 'Falta verificación cruzada de bitácora eléctrica y telemetría de carga local.',
  },
  {
    id: 'DOC-02',
    title: 'Registro ficticio de mantenimiento',
    date: 'Registro ficticio · 2026-10-14',
    tag: 'Mantenimiento (sintético)',
    summary: 'Documenta una intervención programada incompleta en un módulo de conmutación de ejemplo.',
    excerpt: 'A las 08:40 se inició reemplazo preventivo de módulo auxiliar. El cierre técnico entre las 09:10 y las 09:45 figura sin firma de verificación ni lista de chequeo.',
    missingData: 'Ausencia de registro firmado posterior a la ventana de intervención técnica.',
  },
  {
    id: 'DOC-03',
    title: 'Registro ficticio de demanda',
    date: 'Registro ficticio · 2026-10-14',
    tag: 'Demanda del servicio (sintético)',
    summary: 'Reporta un incremento atípico de solicitudes concurrentes previo al corte simulado.',
    excerpt: 'Entre las 09:05 y las 09:17 el volumen ilustrativo de solicitudes aumentó por encima de la línea base habitual del ejercicio. El tramo 09:17–09:35 quedó sin muestreo.',
    missingData: 'Vacío de muestreo durante los 18 minutos críticos de la interrupción.',
  },
];

export interface AgentQueryItem {
  id: string;
  question: string;
  answer: string;
  relatedDocs: ('DOC-01' | 'DOC-02' | 'DOC-03')[];
  relatedHypotheses: string[];
  pendingItems: string[];
}

export const agentQueries: AgentQueryItem[] = [
  {
    id: 'Q01',
    question: '¿Qué información tenemos disponible?',
    answer: 'El expediente ficticio contiene registros de disponibilidad, mantenimiento y demanda. La información deberá contrastarse antes de establecer una explicación concluyente.',
    relatedDocs: ['DOC-01', 'DOC-02', 'DOC-03'],
    relatedHypotheses: ['A', 'B', 'C'],
    pendingItems: ['Validación cruzada de marcas de tiempo entre DOC-01 y DOC-02.'],
  },
  {
    id: 'Q02',
    question: '¿Qué hipótesis pueden formularse?',
    answer: 'Se plantean tres posibilidades de análisis: fallo técnico, sobrecarga del servicio o información insuficiente para establecer una causa.',
    relatedDocs: ['DOC-02', 'DOC-03'],
    relatedHypotheses: ['A', 'B', 'C'],
    pendingItems: ['Confirmar si la ventana de mantenimiento coincidió con el pico de demanda.'],
  },
  {
    id: 'Q03',
    question: '¿Qué información hace falta?',
    answer: 'Se requiere ampliar la revisión de los registros de mantenimiento y demanda, documentar sus inconsistencias y verificar los datos faltantes.',
    relatedDocs: ['DOC-02', 'DOC-03'],
    relatedHypotheses: ['C'],
    pendingItems: [
      'Firma y acta de cierre técnico en DOC-02 (09:10–09:45).',
      'Serie de muestreo faltante en DOC-03 (09:17–09:35).',
    ],
  },
  {
    id: 'Q04',
    question: '¿Cuál es la conclusión?',
    answer: 'La información disponible no permite establecer una causa definitiva. Las hipótesis deberán mantenerse abiertas hasta que exista evidencia suficiente.',
    relatedDocs: ['DOC-01', 'DOC-02', 'DOC-03'],
    relatedHypotheses: ['C'],
    pendingItems: ['La decisión y eventual cierre corresponden exclusivamente al investigador responsable.'],
  },
];

export interface GraphNodeDef {
  id: string;
  kind: 'Documento' | 'Registro' | 'Acontecimiento' | 'Pregunta' | 'Hipótesis' | 'Dato pendiente';
  label: string;
  x: number;
  y: number;
  docRef?: 'DOC-01' | 'DOC-02' | 'DOC-03';
  summary: string;
}

export interface GraphEdgeDef {
  from: string;
  to: string;
  label: string;
}

export const documentGraphNodes: GraphNodeDef[] = [
  { id: 'N-EV', kind: 'Acontecimiento', label: 'Corte simulado 09:18', x: 360, y: 175, summary: 'Acontecimiento civil ficticio registrado en el expediente.' },
  { id: 'N-D1', kind: 'Documento', label: 'DOC-01 Disponibilidad', x: 115, y: 72, docRef: 'DOC-01', summary: 'Documenta la duración del corte sin causa raíz confirmada.' },
  { id: 'N-D2', kind: 'Registro', label: 'DOC-02 Mantenimiento', x: 115, y: 185, docRef: 'DOC-02', summary: 'Registra intervención técnica previa sin firma de cierre.' },
  { id: 'N-D3', kind: 'Registro', label: 'DOC-03 Demanda', x: 115, y: 298, docRef: 'DOC-03', summary: 'Muestra aumento de demanda y vacío de muestreo de 18 min.' },
  { id: 'N-HA', kind: 'Hipótesis', label: 'Hipótesis A · Fallo técnico', x: 605, y: 72, summary: 'Plantea revisar la intervención incompleta de mantenimiento.' },
  { id: 'N-HB', kind: 'Hipótesis', label: 'Hipótesis B · Sobrecarga', x: 605, y: 185, summary: 'Plantea contrastar el pico de solicitudes previo al corte.' },
  { id: 'N-HC', kind: 'Pregunta', label: '¿Evidencia suficiente?', x: 605, y: 298, summary: 'Pregunta de verificación abierta por vacíos en ambos registros.' },
  { id: 'N-GAP', kind: 'Dato pendiente', label: 'Vacío 09:17–09:35', x: 360, y: 315, summary: 'Tramo sin datos verificables ni firma técnica.' },
];

export const documentGraphEdges: GraphEdgeDef[] = [
  { from: 'N-D1', to: 'N-EV', label: 'reporta' },
  { from: 'N-D2', to: 'N-EV', label: 'antecede' },
  { from: 'N-D3', to: 'N-EV', label: 'coincide' },
  { from: 'N-EV', to: 'N-HA', label: 'sugiere revisar' },
  { from: 'N-EV', to: 'N-HB', label: 'sugiere revisar' },
  { from: 'N-D2', to: 'N-GAP', label: 'presenta vacío' },
  { from: 'N-D3', to: 'N-GAP', label: 'presenta vacío' },
  { from: 'N-GAP', to: 'N-HC', label: 'mantiene abierta' },
];

export interface HypothesisDef {
  id: 'A' | 'B' | 'C';
  title: string;
  subtitle: string;
  assumptions: string;
  illustrativeEvidence: string;
  contradictions: string;
  missingInfo: string;
  verificationQuestions: string;
}

export const hypothesisMatrix: HypothesisDef[] = [
  {
    id: 'A',
    title: 'Hipótesis A — Fallo técnico',
    subtitle: 'Requiere contrastar los registros ficticios de mantenimiento.',
    assumptions: 'La intervención iniciada a las 08:40 habría dejado un componente auxiliar inestable.',
    illustrativeEvidence: 'DOC-02 registra ventana técnica 08:40–09:10 previa al corte de 09:18.',
    contradictions: 'DOC-01 no consigna alarma de hardware y DOC-03 muestra pico simultáneo de carga.',
    missingInfo: 'Acta firmada de cierre técnico y lista de verificación posterior a las 09:10.',
    verificationQuestions: '¿Se restableció la redundancia antes de las 09:18? ¿Hubo prueba de carga posterior?',
  },
  {
    id: 'B',
    title: 'Hipótesis B — Sobrecarga del servicio',
    subtitle: 'Requiere contrastar los registros ficticios de demanda.',
    assumptions: 'El incremento de solicitudes concurrentes habría superado la capacidad nominal civil.',
    illustrativeEvidence: 'DOC-03 registra tendencia ascendente entre 09:05 y 09:17 antes de la interrupción.',
    contradictions: 'El umbral exacto de saturación no está acreditado y falta el registro del tramo crítico.',
    missingInfo: 'Serie completa de demanda entre 09:17 y 09:35 y capacidad nominal certificada.',
    verificationQuestions: '¿El volumen registrado superó la capacidad nominal o coincidió con la ventana técnica?',
  },
  {
    id: 'C',
    title: 'Estado alternativo C — Información insuficiente',
    subtitle: 'La evidencia disponible no permite establecer una explicación.',
    assumptions: 'Los registros disponibles presentan vacíos documentales que impiden descartar A o B.',
    illustrativeEvidence: 'Coexisten ausencia de firma en DOC-02 y pérdida de muestreo de 18 minutos en DOC-03.',
    contradictions: 'No contradice las hipótesis A y B; exige mantenerlas abiertas hasta completar la evidencia.',
    missingInfo: 'Registros primarios completos, auditoría de relojes y verificación independiente.',
    verificationQuestions: '¿Qué fuente autorizada adicional permite cerrar la brecha temporal antes de concluir?',
  },
];

export interface Building4DTimeStep {
  id: string;
  timeLabel: string;
  summary: string;
  statusByLevel: [
    'known' | 'interpolated' | 'unknown',
    'known' | 'interpolated' | 'unknown',
    'known' | 'interpolated' | 'unknown',
  ];
}

export const building4DTimeSteps: Building4DTimeStep[] = [
  {
    id: 'T0',
    timeLabel: 'T0 · 08:30 (Base)',
    summary: 'Estado inicial documentado en los tres niveles del edificio civil ficticio.',
    statusByLevel: ['known', 'known', 'known'],
  },
  {
    id: 'T1',
    timeLabel: 'T1 · 09:00 (Transición)',
    summary: 'Nivel 1 con registro conocido; Nivel 2 interpolado ilustrativamente; Nivel 3 sin muestreo.',
    statusByLevel: ['known', 'interpolated', 'unknown'],
  },
  {
    id: 'T2',
    timeLabel: 'T2 · 09:18 (Evento)',
    summary: 'Cambio de estado ilustrativo en Nivel 2; Nivel 1 y Nivel 3 permanecen con datos parciales o desconocidos.',
    statusByLevel: ['interpolated', 'known', 'unknown'],
  },
  {
    id: 'T3',
    timeLabel: 'T3 · 09:40 (Revisión)',
    summary: 'Niveles 1 y 2 en interpolación ilustrativa; Nivel 3 documentado en cierre.',
    statusByLevel: ['interpolated', 'interpolated', 'known'],
  },
  {
    id: 'T4',
    timeLabel: 'T4 · 10:00 (Estabilización)',
    summary: 'Los tres niveles retornan a condición base documentada dentro del ejercicio.',
    statusByLevel: ['known', 'known', 'known'],
  },
];

export const techCenterStations = [
  { id: 'shield', title: 'OSRF SHIELD', targetScene: 7, summary: 'Observación aérea conceptual y maqueta arquitectónica ficticia.' },
  { id: 'intelligence', title: 'OSRF INTELLIGENCE', targetScene: 12, summary: 'Agente consultor, corpus sintético, grafo e hipótesis.' },
  { id: 'lab', title: 'Simulation Lab', targetScene: 18, summary: 'Visualización 4D y laboratorio aritmético de continuidad.' },
  { id: 'research', title: 'Research Center', targetScene: 21, summary: 'Metodología científica, criterios, estado pendiente y roadmap.' },
] as const;

export const methodologyPhases = [
  { step: 1, title: 'Definir requisitos y riesgos', detail: 'Establecer necesidades institucionales, límites normativos, criterios éticos y riesgos iniciales.' },
  { step: 2, title: 'Obtener la especificación matemática', detail: 'Recibir del titular la formulación formal de OSRF, sus supuestos, variables y unidades.' },
  { step: 3, title: 'Diseñar demostradores', detail: 'Estructurar interfaces comprensibles, conjuntos de datos sintéticos y protocolos de prueba.' },
  { step: 4, title: 'Ejecutar pruebas controladas', detail: 'Correr experimentos reproducibles con conjuntos separados de desarrollo y evaluación.' },
  { step: 5, title: 'Comparar resultados', detail: 'Contrastar OSRF+IA con métodos estadísticos y documentales de referencia bajo condiciones equivalentes.' },
  { step: 6, title: 'Documentar limitaciones', detail: 'Registrar errores, sensibilidad al ruido, tasas de incertidumbre y casos donde no aporta mejora.' },
  { step: 7, title: 'Evaluar la continuidad institucional', detail: 'Decidir con evidencia técnica, jurídica y presupuestal si procede una fase posterior.' },
] as const;

export const evaluationCriteria = {
  shield: [
    'Consistencia de representación',
    'Calidad de la interfaz',
    'Correspondencia con datos sintéticos',
    'Comprensión del usuario',
  ],
  intelligence: [
    'Exactitud documental',
    'Cobertura de citas',
    'Identificación de contradicciones',
    'Afirmaciones sin respaldo',
    'Utilidad percibida',
  ],
  osrfNote: 'La contribución del modelo deberá establecerse mediante una implementación reproducible y comparaciones bajo condiciones equivalentes. No se presentan cifras de desempeño inexistentes.',
} as const;

export const scientificStatusComparison = {
  available: [
    'Visión empresarial',
    'Planteamiento científico preliminar',
    'Objetivos',
    'Líneas de investigación',
    'Alcance conceptual',
    'Metodología propuesta',
    'Cronograma preliminar',
  ],
  pending: [
    'Formulación matemática',
    'Especificación computacional',
    'Código reproducible',
    'Conjuntos de datos científicos',
    'Resultados experimentales',
    'Validación comparativa',
    'Nivel de madurez tecnológica verificable',
  ],
} as const;

export const roadmapPhases = [
  { period: 'Meses 1–3', activity: 'Requisitos y riesgos', deliverable: 'Documento de alcance', summary: 'Levantamiento conjunto de necesidades, marco legal y matriz de riesgos.' },
  { period: 'Meses 4–6', activity: 'Especificación y diseño', deliverable: 'Protocolos y datos sintéticos', summary: 'Formalización matemática OSRF, protocolos experimentales y datasets sintéticos.' },
  { period: 'Meses 7–10', activity: 'Construcción de demostradores', deliverable: 'Visor y agente documental', summary: 'Implementación controlada del visor SHIELD y agente documental INTELLIGENCE.' },
  { period: 'Meses 11–14', activity: 'Evaluación controlada', deliverable: 'Informe de pruebas', summary: 'Ejecución comparativa frente a métodos de referencia y pruebas de comprensión.' },
  { period: 'Meses 15–18', activity: 'Revisión y cierre', deliverable: 'Informe de viabilidad', summary: 'Documentación de limitaciones, costos verificables y decisión de continuidad.' },
] as const;

export const governanceData = {
  resources: [
    'Dirección científica',
    'Ingeniería de software y datos',
    'Especialistas en visualización',
    'Evaluación experimental',
    'Asesoría jurídica',
    'Seguridad y cumplimiento',
  ],
  principles: [
    'Supervisión humana',
    'Trazabilidad',
    'Protección de datos (Ley 1581 de 2012)',
    'Reproducibilidad',
    'Evaluación de riesgos (NIST AI RMF)',
    'Uso autorizado de información',
  ],
  budgetNote: 'El presupuesto deberá establecerse mediante cotizaciones, dedicaciones reales y alcance aprobado. No presentar cifras como compromisos económicos existentes.',
} as const;

export const cooperationSteps = [
  { step: '01', title: 'Mesa técnica inicial', detail: 'Encuentro exploratorio entre JICHOC CONSULTORÍA S.A.S. e interlocutores designados.' },
  { step: '02', title: 'Revisión del modelo matemático', detail: 'Entrega y revisión técnica de la especificación OSRF bajo condiciones acordadas.' },
  { step: '03', title: 'Definición de necesidades', detail: 'Delimitar escenarios de estudio no operacionales de interés institucional.' },
  { step: '04', title: 'Evaluación de riesgos', detail: 'Análisis jurídico, ético, de protección de datos y seguridad de información.' },
  { step: '05', title: 'Acuerdo de propiedad intelectual', detail: 'Definir titularidad, licencias y alcance de uso de desarrollos conjuntos.' },
  { step: '06', title: 'Criterios de aceptación', detail: 'Fijar umbrales cuantitativos y protocolos antes de iniciar pruebas.' },
  { step: '07', title: 'Evaluación de recursos y viabilidad', detail: 'Estimar dedicaciones reales, presupuesto y pertinencia de prueba de concepto.' },
] as const;
