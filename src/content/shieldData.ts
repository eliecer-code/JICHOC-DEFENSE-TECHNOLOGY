// Contenido institucional orientado exclusivamente a OSRF SHIELD (radar pasivo y protección frente a drones).

export interface OsrfCoreFocus {
  id: 'core' | 'radar' | 'rf' | 'uav';
  label: string;
  summary: string;
  targetSceneIndex?: number;
  ctaLabel?: string;
}

export const osrfShieldCoreFocuses: OsrfCoreFocus[] = [
  {
    id: 'core',
    label: 'Núcleo OSRF + IA',
    summary:
      'Integrará modelado matemático e inteligencia artificial como base común para la lectura del espacio aéreo y la coordinación de OSRF SHIELD.',
  },
  {
    id: 'radar',
    label: 'Radar pasivo',
    summary:
      'Articulará observación electromagnética pasiva híbrida, triangulación espacial y representación virtual tridimensional del entorno.',
    targetSceneIndex: 3, // Lámina 04
    ctaLabel: 'Ir a radar pasivo 3D →',
  },
  {
    id: 'rf',
    label: 'Radiofrecuencia',
    summary:
      'Proyectará capacidades direccionales en el dominio de radiofrecuencia orientadas a la reducción controlada de aeronaves no tripuladas.',
    targetSceneIndex: 4, // Lámina 05
    ctaLabel: 'Ir a Etapa 02 RF →',
  },
  {
    id: 'uav',
    label: 'Plataformas UAV',
    summary:
      'Integrará plataformas aéreas propias coordinadas desde un centro de mando multipantalla bajo supervisión humana permanente.',
    targetSceneIndex: 5, // Lámina 06
    ctaLabel: 'Ir a Etapa 03 UAV →',
  },
];

export interface ShieldStageItem {
  id: 'etapa-1' | 'etapa-2' | 'etapa-3';
  code: string;
  shortLabel1: string;
  shortLabel2: string;
  stageTag: string;
  title: string;
  caption: string;
  detailSceneIndex: number;
  detailCta: string;
}

export const shieldStageItems: ShieldStageItem[] = [
  {
    id: 'etapa-1',
    code: 'ETAPA 01',
    shortLabel1: 'Observación aérea y',
    shortLabel2: 'representación virtual',
    stageTag: 'RADAR PASIVO 3D',
    title: 'Etapa 01 — Observación aérea y representación virtual',
    caption:
      'La plataforma integrará radar pasivo híbrido y representación tridimensional del entorno con triangulación bajo supervisión humana.',
    detailSceneIndex: 3, // Lámina 04
    detailCta: 'Abrir entorno radar 3D →',
  },
  {
    id: 'etapa-2',
    code: 'ETAPA 02',
    shortLabel1: 'Tecnología de',
    shortLabel2: 'radiofrecuencia',
    stageTag: 'DESARROLLO RF',
    title: 'Etapa 02 — Tecnología de radiofrecuencia',
    caption:
      'La arquitectura contemplará el desarrollo de capacidades direccionales en radiofrecuencia con criterios de seguridad electromagnética.',
    detailSceneIndex: 4, // Lámina 05
    detailCta: 'Ver escena de radiofrecuencia →',
  },
  {
    id: 'etapa-3',
    code: 'ETAPA 03',
    shortLabel1: 'Plataformas',
    shortLabel2: 'UAV',
    stageTag: 'PLATAFORMAS AÉREAS',
    title: 'Etapa 03 — Plataformas UAV',
    caption:
      'El sistema proyectará la integración futura de plataformas aéreas propias coordinadas desde consola bajo control humano permanente.',
    detailSceneIndex: 5, // Lámina 06
    detailCta: 'Ver centro de mando UAV →',
  },
];

export interface CameraViewInfo<Id extends string = string> {
  id: Id;
  label: string;
  caption: string;
}

export const virtualEnvViews: CameraViewInfo<'overview' | 'central' | 'corridor' | 'elevated'>[] = [
  {
    id: 'overview',
    label: 'Vista panorámica',
    caption: 'Cobertura integral de las tres torres de radar pasivo, ondas expansivas, drones en vuelo y triangulación 3D sobre el entorno virtual.',
  },
  {
    id: 'central',
    label: 'Complejo principal',
    caption: 'Acercamiento al complejo arquitectónico bajo el área triangulada por las antenas de observación aérea.',
  },
  {
    id: 'corridor',
    label: 'Corredor topográfico',
    caption: 'Perspectiva lateral de las líneas de cota, terrazas escalonadas y elevación relativa de las aeronaves.',
  },
  {
    id: 'elevated',
    label: 'Perspectiva cenital',
    caption: 'Lectura superior del triángulo formado por las tres antenas y la proyección vertical sobre el terreno.',
  },
];

export const virtualEnvStage01Brief = {
  title: 'Etapa 01 — Sistema híbrido de radar pasivo e inteligencia espectral OSRF+IA',
  description:
    'En esta etapa OSRF SHIELD contempla la investigación y el desarrollo de una arquitectura híbrida de observación electromagnética pasiva, fundamentada en la integración de dos modalidades complementarias: la observación de emisiones radioeléctricas y el análisis de reflexiones de señales electromagnéticas ambientales.',
} as const;

export const rfViewPresets: CameraViewInfo<'tactical' | 'operator' | 'drones'>[] = [
  {
    id: 'tactical',
    label: 'Vista general',
    caption: 'Secuencia completa entre el operador con inhibidor portátil direccional RF, la envolvente de ondas y la zona aérea de drones.',
  },
  {
    id: 'operator',
    label: 'Operador e inhibidor',
    caption: 'Detalle de la ergonomía del emisor direccional RF, mochila de alimentación dorsal y control humano de la emisión.',
  },
  {
    id: 'drones',
    label: 'Zona de drones',
    caption: 'Acercamiento al área aérea donde el haz modulado interactúa con las aeronaves no tripuladas para su reducción controlada.',
  },
];

export const uavViewPresets: CameraViewInfo<'command' | 'screens' | 'fleet'>[] = [
  {
    id: 'command',
    label: 'Vista de mando',
    caption: 'Puesto ergonómico con operador humano supervisando en simultáneo las cinco pantallas y las aeronaves UAV en vuelo.',
  },
  {
    id: 'screens',
    label: 'Muro de pantallas',
    caption: 'Enfoque frontal al arreglo curvo de monitoreo: espacio aéreo, telemetría multidron, enlaces, corredores y canal perimetral.',
  },
  {
    id: 'fleet',
    label: 'Flota UAV',
    caption: 'Perspectiva superior sobre las tres plataformas aéreas en vuelo y sus enlaces continuos de telemetría hacia consola.',
  },
];

export interface RoadmapPhaseItem {
  id: 'phase-1' | 'phase-2' | 'phase-3' | 'phase-4';
  code: string;
  label: string;
  title: string;
  description: string;
}

export const shieldRoadmapPhases: RoadmapPhaseItem[] = [
  {
    id: 'phase-1',
    code: 'FASE 01',
    label: 'Radar pasivo 3D',
    title: 'Observación aérea y representación virtual',
    description:
      'Apoyada en su base OSRF + IA, JICHOC CONSULTORÍA S.A.S. proyecta la arquitectura híbrida de radar pasivo y entorno virtual tridimensional interactivo.',
  },
  {
    id: 'phase-2',
    code: 'FASE 02',
    label: 'Dominio RF',
    title: 'Capacidades de radiofrecuencia frente a UAV',
    description:
      'Evolución hacia mecanismos direccionales en radiofrecuencia diseñados bajo criterios estrictos de seguridad electromagnética y operación supervisada.',
  },
  {
    id: 'phase-3',
    code: 'FASE 03',
    label: 'Flota UAV y mando',
    title: 'Plataformas aéreas y centro de supervisión humana',
    description:
      'Incorporación de aeronaves UAV propias articuladas con un centro de mando multipantalla que preserva el criterio humano en todo momento.',
  },
  {
    id: 'phase-4',
    code: 'FASE 04',
    label: 'Protección perimetral',
    title: 'Integración operativa de las tres etapas SHIELD',
    description:
      'Consolidación de una arquitectura perimetral unificada que articula observación pasiva, radiofrecuencia y plataformas UAV según el entorno institucional.',
  },
];

export interface ClosingActionItem {
  id: 'session' | 'scenario' | 'deployment';
  label: string;
  cta: string;
  detail: string;
}

export const closingActions: ClosingActionItem[] = [
  {
    id: 'session',
    label: 'Sesión técnica OSRF SHIELD',
    cta: 'Revisión profunda de arquitectura radar y antidron',
    detail:
      'Presentar con el equipo de JICHOC CONSULTORÍA S.A.S. el enfoque de las tres etapas de OSRF SHIELD y sus requisitos de desarrollo.',
  },
  {
    id: 'scenario',
    label: 'Evaluación de escenario',
    cta: 'Análisis de cobertura y entorno de protección',
    detail:
      'Definir junto con su equipo las características del perímetro, los retos frente a aeronaves no tripuladas y el alcance de la Etapa 01.',
  },
  {
    id: 'deployment',
    label: 'Ruta por etapas',
    cta: 'Plan de adopción progresiva de OSRF SHIELD',
    detail:
      'Estructurar un esquema modular desde la observación aérea pasiva y representación 3D hasta la incorporación supervisada de etapas RF y UAV.',
  },
];
