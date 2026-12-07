// Contenido institucional orientado a los productos y capacidades proyectadas por JICHOC CONSULTORÍA S.A.S.

export interface PortfolioProduct {
  id: 'shield' | 'intelligence';
  name: string;
  domain: string;
  description: string;
  targetSceneIndex: number;
  ctaLabel: string;
}

export const portfolioProducts: PortfolioProduct[] = [
  {
    id: 'shield',
    name: 'OSRF SHIELD',
    domain: 'Monitoreo espacial y etapas de protección',
    description:
      'Plataforma tecnológica orientada al monitoreo aéreo y al desarrollo progresivo de capacidades de protección.',
    targetSceneIndex: 3, // Lámina 04
    ctaLabel: 'Explorar OSRF SHIELD →',
  },
  {
    id: 'intelligence',
    name: 'OSRF INTELLIGENCE',
    domain: 'Análisis, razonamiento y simulación',
    description:
      'Plataforma de inteligencia orientada al análisis de información, razonamiento, simulación y asesoramiento.',
    targetSceneIndex: 6, // Lámina 07
    ctaLabel: 'Explorar OSRF INTELLIGENCE →',
  },
];

export interface OsrfCoreFocus {
  id: 'core' | 'shield' | 'intelligence';
  label: string;
  summary: string;
}

export const osrfCoreFocuses: OsrfCoreFocus[] = [
  {
    id: 'core',
    label: 'Núcleo OSRF + IA',
    summary:
      'Integrará modelado matemático e inteligencia artificial como base común de procesamiento y representación.',
  },
  {
    id: 'shield',
    label: 'OSRF SHIELD',
    summary:
      'Aplicará el núcleo tecnológico a la observación aérea, representación virtual del entorno y etapas futuras de protección.',
  },
  {
    id: 'intelligence',
    label: 'OSRF INTELLIGENCE',
    summary:
      'Proyectará el núcleo hacia la organización documental, reconocimiento de patrones, simulación 4D y asesoramiento.',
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
  detailMode?: 'rf' | 'uav';
  detailCta: string;
}

export const shieldStageItems: ShieldStageItem[] = [
  {
    id: 'etapa-1',
    code: 'ETAPA 01',
    shortLabel1: 'Observación aérea y',
    shortLabel2: 'representación virtual',
    stageTag: 'ENTORNO VIRTUAL 3D',
    title: 'Etapa 01 — Observación aérea y representación virtual',
    caption:
      'La plataforma integrará observación del espacio aéreo y representación tridimensional del entorno bajo supervisión humana.',
    detailSceneIndex: 4, // Lámina 05
    detailCta: 'Abrir entorno virtual →',
  },
  {
    id: 'etapa-2',
    code: 'ETAPA 02',
    shortLabel1: 'Tecnología de',
    shortLabel2: 'radiofrecuencia',
    stageTag: 'DESARROLLO RF',
    title: 'Etapa 02 — Tecnología de radiofrecuencia',
    caption:
      'La arquitectura contemplará el desarrollo de capacidades en el dominio de radiofrecuencia con criterios de seguridad electromagnética.',
    detailSceneIndex: 5, // Lámina 06
    detailMode: 'rf',
    detailCta: 'Ver etapa de radiofrecuencia →',
  },
  {
    id: 'etapa-3',
    code: 'ETAPA 03',
    shortLabel1: 'Plataformas',
    shortLabel2: 'UAV',
    stageTag: 'PLATAFORMAS AÉREAS',
    title: 'Etapa 03 — Plataformas UAV',
    caption:
      'El sistema proyectará la integración futura de plataformas aéreas propias coordinadas bajo control humano permanente.',
    detailSceneIndex: 5, // Lámina 06
    detailMode: 'uav',
    detailCta: 'Ver plataformas UAV →',
  },
];

export interface VirtualEnvPresetInfo {
  id: 'overview' | 'central' | 'corridor' | 'elevated';
  label: string;
  caption: string;
}

export const virtualEnvViews: VirtualEnvPresetInfo[] = [
  {
    id: 'overview',
    label: 'Vista panorámica',
    caption: 'Composición integral del relieve topográfico, edificaciones, red vial y entorno arquitectónico virtual.',
  },
  {
    id: 'central',
    label: 'Complejo principal',
    caption: 'Acercamiento a las estructuras centrales, niveles acristalados y torre de observación del entorno ficticio.',
  },
  {
    id: 'corridor',
    label: 'Corredor topográfico',
    caption: 'Perspectiva sobre las diferencias de cota, terrazas escalonadas y corredores de circulación.',
  },
  {
    id: 'elevated',
    label: 'Perspectiva cenital',
    caption: 'Lectura espacial superior para inspección global de volúmenes y proporciones del terreno.',
  },
];

export const virtualEnvStage01Brief = {
  title: 'Etapa 01 — Sistema híbrido de radar pasivo e inteligencia espectral OSRF+IA',
  description:
    'En esta etapa OSRF SHIELD contempla la investigación y el desarrollo de una arquitectura híbrida de observación electromagnética pasiva, fundamentada en la integración de dos modalidades complementarias: la observación de emisiones radioeléctricas y el análisis de reflexiones de señales electromagnéticas ambientales.',
} as const;

export interface IntelligenceCapabilityItem {
  id: 'cap-1' | 'cap-2' | 'cap-3' | 'cap-4' | 'cap-5' | 'cap-6';
  index: string;
  shortTitle: string;
  title: string;
  description: string;
}

export const intelligenceCapabilityItems: IntelligenceCapabilityItem[] = [
  {
    id: 'cap-1',
    index: '01',
    shortTitle: 'Observación',
    title: 'Observación inteligente',
    description:
      'La plataforma organizará documentos digitales, registros y fuentes estructuradas dentro de un espacio visual coherente.',
  },
  {
    id: 'cap-2',
    index: '02',
    shortTitle: 'Patrones',
    title: 'Reconocimiento de patrones',
    description:
      'El sistema agrupará progresivamente regularidades, relaciones temporales y estructuras relevantes de información.',
  },
  {
    id: 'cap-3',
    index: '03',
    shortTitle: 'Razonamiento',
    title: 'Razonamiento analítico',
    description:
      'La solución conectará nodos de información y fuentes diversas en un grafo tridimensional trazable.',
  },
  {
    id: 'cap-4',
    index: '04',
    shortTitle: 'Hipótesis',
    title: 'Formulación de hipótesis',
    description:
      'El producto estructurará ramificaciones y explicaciones alternativas para respaldar el criterio especializado.',
  },
  {
    id: 'cap-5',
    index: '05',
    shortTitle: 'Simulación',
    title: 'Simulación espacio-temporal',
    description:
      'La arquitectura permitirá modelar capas espaciales y su evolución progresiva a lo largo del tiempo.',
  },
  {
    id: 'cap-6',
    index: '06',
    shortTitle: 'Asesoramiento',
    title: 'Asesoramiento inteligente',
    description:
      'Las distintas fuentes convergerán en una síntesis documental estructurada destinada a revisión y decisión humana.',
  },
];

export interface Simulation4DPhase {
  id: number;
  code: string;
  label: string;
  caption: string;
}

export const simulation4DPhases: Simulation4DPhase[] = [
  {
    id: 0,
    code: '01',
    label: 'Composición integrada',
    caption: 'Representación arquitectónica completa en las coordenadas espaciales X · Y · Z.',
  },
  {
    id: 1,
    code: '02',
    label: 'Separación de capas',
    caption: 'Despliegue vertical progresivo de los niveles estructurales del modelo.',
  },
  {
    id: 2,
    code: '03',
    label: 'Estructura tridimensional',
    caption: 'Exposición de núcleos interiores, volúmenes transparentes y ejes de referencia.',
  },
  {
    id: 3,
    code: '04',
    label: 'Evolución temporal T',
    caption: 'Transición lumínica a través de los estratos para expresar la cuarta dimensión temporal.',
  },
  {
    id: 4,
    code: '05',
    label: 'Reorganización espacial',
    caption: 'Alineación sincronizada de subestructuras y enlaces verticales entre niveles.',
  },
  {
    id: 5,
    code: '06',
    label: 'Unidad espacio-temporal',
    caption: 'Convergencia hacia el volumen arquitectónico integrado en estado continuo.',
  },
];

export interface TechCenterNode {
  id: 'ecosystem' | 'shield' | 'intelligence' | 'simlab' | 'research';
  label: string;
  subtitle: string;
  targetSceneIndex?: number;
}

export const techCenterNodes: TechCenterNode[] = [
  {
    id: 'ecosystem',
    label: 'OSRF + IA · Ecosistema integrado',
    subtitle: 'Integración armónica de las cuatro capacidades alrededor del núcleo tecnológico común.',
  },
  {
    id: 'shield',
    label: 'OSRF SHIELD',
    subtitle: 'Plataforma proyectada para monitoreo aéreo, representación virtual y etapas de protección.',
    targetSceneIndex: 3,
  },
  {
    id: 'intelligence',
    label: 'OSRF INTELLIGENCE',
    subtitle: 'Plataforma proyectada para análisis documental, razonamiento, hipótesis y asesoramiento.',
    targetSceneIndex: 6,
  },
  {
    id: 'simlab',
    label: 'Simulation Lab',
    subtitle: 'Entorno de modelado arquitectónico multicapa y reconstrucción espacio-temporal 4D.',
    targetSceneIndex: 7,
  },
  {
    id: 'research',
    label: 'Research Center',
    subtitle: 'Centro de desarrollo tecnológico, modelado matemático y evolución del ecosistema JICHOC.',
  },
];

export interface IntegrationPillarItem {
  id: 'modular' | 'human' | 'scale';
  label: string;
  headline: string;
  description: string;
}

export const integrationPillars: IntegrationPillarItem[] = [
  {
    id: 'modular',
    label: 'Arquitectura modular',
    headline: 'Convergencia de dominios sobre OSRF + IA',
    description:
      'La plataforma articulará el monitoreo espacial de OSRF SHIELD con el razonamiento analítico de OSRF INTELLIGENCE sobre un mismo núcleo.',
  },
  {
    id: 'human',
    label: 'Supervisión humana',
    headline: 'Criterio humano en cada nivel de decisión',
    description:
      'El sistema contemplará trazabilidad integral y supervisión humana directa desde la lectura virtual hasta el asesoramiento estratégico.',
  },
  {
    id: 'scale',
    label: 'Escalabilidad institucional',
    headline: 'Despliegue adaptado a cada organización',
    description:
      'La solución permitirá incorporar módulos de forma gradual, integrándose con flujos institucionales y centros de control existentes.',
  },
];

export interface RoadmapPhaseItem {
  id: 'phase-1' | 'phase-2' | 'phase-3' | 'phase-4';
  code: string;
  label: string;
  title: string;
  description: string;
}

export const roadmapPhases: RoadmapPhaseItem[] = [
  {
    id: 'phase-1',
    code: 'FASE 01',
    label: 'Entorno virtual interactivo',
    title: 'Observación aérea y representación virtual 3D',
    description:
      'Apoyada en su base OSRF + IA, JICHOC CONSULTORÍA S.A.S. desplegará la primera capa de observación aérea y representación virtual interactiva del entorno.',
  },
  {
    id: 'phase-2',
    code: 'FASE 02',
    label: 'RF e inteligencia analítica',
    title: 'Radiofrecuencia y ciclo inteligente',
    description:
      'La arquitectura integrará capacidades de radiofrecuencia junto con organización documental, reconocimiento de patrones y razonamiento.',
  },
  {
    id: 'phase-3',
    code: 'FASE 03',
    label: 'UAV y simulación 4D',
    title: 'Plataformas aéreas y reconstrucción temporal',
    description:
      'El ecosistema incorporará plataformas UAV bajo supervisión humana y simulación espacio-temporal 4D para formulación de escenarios.',
  },
  {
    id: 'phase-4',
    code: 'FASE 04',
    label: 'Technology Center',
    title: 'Consolidación del centro tecnológico',
    description:
      'Integración plena de Simulation Lab y Research Center como plataforma institucional de evolución continua para aliados estratégicos.',
  },
];

export interface ClosingActionItem {
  id: 'session' | 'alliance' | 'ecosystem';
  label: string;
  cta: string;
  detail: string;
}

export const closingActions: ClosingActionItem[] = [
  {
    id: 'session',
    label: 'Sesión técnica ejecutiva',
    cta: 'Explorar OSRF SHIELD y OSRF INTELLIGENCE',
    detail:
      'Revisar con el equipo de JICHOC CONSULTORÍA S.A.S. cómo la arquitectura proyectada puede responder a los retos de su organización.',
  },
  {
    id: 'alliance',
    label: 'Alianza de desarrollo',
    cta: 'Participar en la evolución del ecosistema',
    detail:
      'Articular capacidades institucionales, tecnológicas o sectoriales para impulsar el despliegue progresivo de las fases OSRF.',
  },
  {
    id: 'ecosystem',
    label: 'Adopción modular temprana',
    cta: 'Preparar la integración futura',
    detail:
      'Definir rutas de incorporación por etapas desde la representación virtual y análisis inteligente hasta centros de mando integrados.',
  },
];
