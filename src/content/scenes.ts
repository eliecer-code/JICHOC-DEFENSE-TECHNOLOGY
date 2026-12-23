import type { BlockDef, SceneDef } from './types';

export const blocks: BlockDef[] = [
  { id: '01', title: 'Apertura y Núcleo OSRF + IA', sceneStart: 0, sceneEnd: 1 },
  { id: '02', title: 'Arquitectura OSRF SHIELD', sceneStart: 2, sceneEnd: 5 },
  { id: '03', title: 'Hoja de Ruta', sceneStart: 6, sceneEnd: 6 },
  { id: '04', title: 'Siguiente Paso', sceneStart: 7, sceneEnd: 7 },
];

export const scenes: SceneDef[] = [
  {
    id: '01',
    index: 0,
    blockId: '01',
    blockTitle: 'JICHOC DEFENSE TECHNOLOGY',
    title: 'JICHOC DEFENSE TECHNOLOGY',
    subtitle: 'OSRF SHIELD · Arquitectura proyectada de radar pasivo y protección aérea frente a drones.',
    lead: 'JICHOC CONSULTORÍA S.A.S.',
    motionIdentity: 'hero-reveal',
    interactive: true,
    presenterNotes:
      'Presentar la identidad de JICHOC CONSULTORÍA S.A.S. e introducir OSRF SHIELD como plataforma especializada en observación aérea mediante radar pasivo híbrido y protección progresiva frente a vehículos aéreos no tripulados. Avanzar hacia el núcleo tecnológico OSRF + IA.',
  },
  {
    id: '02',
    index: 1,
    blockId: '01',
    blockTitle: 'Núcleo OSRF + IA',
    title: 'Un núcleo matemático para la protección del espacio aéreo',
    lead: 'OSRF y la inteligencia artificial conforman la base tecnológica sobre la cual se articula OSRF SHIELD en sus tres etapas.',
    motionIdentity: 'core-radiate',
    interactive: true,
    presenterNotes:
      'Explicar cómo el núcleo matemático OSRF integrado con inteligencia artificial sustenta las tres etapas de OSRF SHIELD: observación por radar pasivo y entorno virtual, tecnología de radiofrecuencia y plataformas UAV bajo supervisión humana.',
  },
  {
    id: '03',
    index: 2,
    blockId: '02',
    blockTitle: 'OSRF SHIELD',
    title: 'OSRF SHIELD',
    subtitle: 'Arquitectura tecnológica de tres etapas frente a amenazas aéreas no tripuladas.',
    motionIdentity: 'shield-map-sync',
    interactive: true,
    presenterNotes:
      'Recorrer el mapa interactivo de tres etapas bajo el Centro de Coordinación y supervisión humana: Etapa 01 (radar pasivo y representación virtual 3D), Etapa 02 (tecnología de radiofrecuencia) y Etapa 03 (plataformas UAV). Seleccionar cada etapa para inspeccionar su vista previa o abrir su escena dedicada.',
  },
  {
    id: '04',
    index: 3,
    blockId: '02',
    blockTitle: 'Etapa 01 · Radar Pasivo',
    title: 'Observación aérea y representación virtual del entorno',
    subtitle: 'Radar pasivo híbrido, triangulación y entorno tridimensional interactivo.',
    motionIdentity: 'terrain-ascend',
    interactive: true,
    presenterNotes:
      'Explorar directamente la maqueta topográfica con las tres torres de radar pasivo, ondas expansivas y triangulación 3D en tiempo real sobre aeronaves no tripuladas en vuelo. Usar las cuatro perspectivas y la rotación libre con zoom para detallar la cobertura espacial.',
  },
  {
    id: '05',
    index: 4,
    blockId: '02',
    blockTitle: 'Etapa 02 · Radiofrecuencia',
    title: 'Tecnología de radiofrecuencia frente a drones',
    subtitle: 'Protección direccional en el dominio electromagnético bajo supervisión humana.',
    motionIdentity: 'rf-focus',
    interactive: true,
    presenterNotes:
      'Mostrar la escena de la Etapa 02: operador empleando un inhibidor portátil direccional de radiofrecuencia hacia drones en vuelo para su reducción controlada. Alternar entre las tres perspectivas para detallar el emisor y la zona aérea.',
  },
  {
    id: '06',
    index: 5,
    blockId: '02',
    blockTitle: 'Etapa 03 · Plataformas UAV',
    title: 'Plataformas UAV y supervisión humana',
    subtitle: 'Centro de mando multipantalla con control humano permanente sobre aeronaves UAV.',
    motionIdentity: 'uav-command',
    interactive: true,
    presenterNotes:
      'Presentar la Etapa 03: centro de mando tridimensional donde el operador supervisa cinco pantallas activas de monitoreo y enlaces con plataformas UAV en vuelo, garantizando criterio humano en cada decisión.',
  },
  {
    id: '07',
    index: 6,
    blockId: '03',
    blockTitle: 'Hoja de Ruta',
    title: 'Hoja de ruta de OSRF SHIELD',
    subtitle: 'Despliegue progresivo desde el radar pasivo virtual hasta la protección perimetral integrada.',
    motionIdentity: 'roadmap-ascend',
    interactive: true,
    presenterNotes:
      'Recorrer las cuatro fases proyectadas de maduración de OSRF SHIELD: entorno virtual y radar pasivo híbrido, capacidades en radiofrecuencia, integración de plataformas UAV con centro de mando y consolidación de la protección perimetral supervisada.',
  },
  {
    id: '08',
    index: 7,
    blockId: '04',
    blockTitle: 'Siguiente Paso',
    title: 'Construyamos el siguiente paso',
    subtitle: 'Hoja de conversación para evaluar y avanzar con OSRF SHIELD.',
    lead: 'De la arquitectura proyectada de radar pasivo y protección antidron a una ruta de trabajo conjunta.',
    motionIdentity: 'closing-beacon',
    interactive: true,
    presenterNotes:
      'Cerrar con llamado concreto a la acción enfocado exclusivamente en OSRF SHIELD: agendar una sesión técnica dedicada al sistema radar y antidron, evaluar escenarios y cobertura de interés o definir una ruta de adopción progresiva por etapas con JICHOC CONSULTORÍA S.A.S.',
  },
];
