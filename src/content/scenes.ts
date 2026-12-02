import type { BlockDef, SceneDef } from './types';

export const blocks: BlockDef[] = [
  { id: '01', title: 'Visión e Identidad', sceneStart: 0, sceneEnd: 2 },
  { id: '02', title: 'OSRF SHIELD', sceneStart: 3, sceneEnd: 5 },
  { id: '03', title: 'OSRF INTELLIGENCE', sceneStart: 6, sceneEnd: 7 },
  { id: '04', title: 'Ecosistema y Despliegue', sceneStart: 8, sceneEnd: 10 },
  { id: '05', title: 'Siguiente Paso', sceneStart: 11, sceneEnd: 11 },
];

export const scenes: SceneDef[] = [
  {
    id: '01',
    index: 0,
    blockId: '01',
    blockTitle: 'JICHOC DEFENSE TECHNOLOGY',
    title: 'JICHOC DEFENSE TECHNOLOGY',
    subtitle: 'Dos productos. Un núcleo matemático. Una visión tecnológica.',
    lead: 'JICHOC CONSULTORÍA S.A.S.',
    motionIdentity: 'hero-reveal',
    interactive: true,
    presenterNotes:
      'Presentar la identidad tecnológica de JICHOC CONSULTORÍA S.A.S. e introducir la visión que articula un núcleo matemático común con dos plataformas especializadas. Avanzar hacia el portafolio para presentar OSRF SHIELD y OSRF INTELLIGENCE.',
  },
  {
    id: '02',
    index: 1,
    blockId: '01',
    blockTitle: 'Portafolio tecnológico',
    title: 'Nuestro portafolio tecnológico',
    subtitle: 'Dos plataformas proyectadas sobre una arquitectura común.',
    motionIdentity: 'portfolio-converge',
    interactive: true,
    presenterNotes:
      'Presentar las dos soluciones que JICHOC desarrollará: OSRF SHIELD, orientada al monitoreo aéreo y al desarrollo progresivo de capacidades de protección, y OSRF INTELLIGENCE, orientada al análisis de información, razonamiento, simulación y asesoramiento. Pasar el cursor para destacar cada composición 3D o seleccionar cualquiera para ir directamente a su sección.',
  },
  {
    id: '03',
    index: 2,
    blockId: '01',
    blockTitle: 'Núcleo matemático OSRF + IA',
    title: 'Un núcleo matemático. Dos plataformas tecnológicas.',
    lead: 'OSRF y la inteligencia artificial conformarán el núcleo tecnológico sobre el cual se desarrollarán OSRF SHIELD y OSRF INTELLIGENCE.',
    motionIdentity: 'core-radiate',
    interactive: true,
    presenterNotes:
      'Explicar cómo el núcleo matemático OSRF se integrará con capacidades de inteligencia artificial para nutrir tanto a OSRF SHIELD como a OSRF INTELLIGENCE. La composición tridimensional ilustra artísticamente esta convergencia tecnológica.',
  },
  {
    id: '04',
    index: 3,
    blockId: '02',
    blockTitle: 'OSRF SHIELD',
    title: 'OSRF SHIELD',
    subtitle: 'Arquitectura tecnológica de tres etapas.',
    motionIdentity: 'shield-map-sync',
    interactive: true,
    presenterNotes:
      'Utilizar el mapa de tres etapas a la izquierda para transformar en tiempo real la composición tridimensional: Etapa 01 (observación aérea y representación virtual), Etapa 02 (tecnología de radiofrecuencia) y Etapa 03 (plataformas UAV), coordinadas bajo supervisión humana.',
  },
  {
    id: '05',
    index: 4,
    blockId: '02',
    blockTitle: 'OSRF SHIELD',
    title: 'Observación aérea y representación virtual del entorno',
    subtitle: 'Entorno tridimensional interactivo de monitoreo espacial.',
    motionIdentity: 'terrain-ascend',
    interactive: true,
    presenterNotes:
      'Explorar directamente la maqueta arquitectónica y topográfica rotando o acercando la cámara. Mostrar cómo la plataforma permitirá traducir información espacial compleja en una representación tridimensional clara sobre un entorno virtual.',
  },
  {
    id: '06',
    index: 5,
    blockId: '02',
    blockTitle: 'OSRF SHIELD',
    title: 'Etapas de desarrollo tecnológico',
    subtitle: 'Evolución proyectada en radiofrecuencia y plataformas aéreas.',
    motionIdentity: 'stage-morph',
    interactive: true,
    presenterNotes:
      'Alternar entre Tecnología de radiofrecuencia (representación artística tridimensional de ondas y envolventes moduladas en tiempo real) y Plataformas UAV (presentación de producto aéreo genérico bajo supervisión humana).',
  },
  {
    id: '07',
    index: 6,
    blockId: '03',
    blockTitle: 'OSRF INTELLIGENCE',
    title: 'OSRF INTELLIGENCE',
    subtitle: 'Seis capacidades. Una plataforma inteligente.',
    motionIdentity: 'cycle-orchestrate',
    interactive: true,
    presenterNotes:
      'Seleccionar cada una de las seis capacidades del ciclo para mostrar su visualización tridimensional correspondiente: observación inteligente, reconocimiento de patrones, razonamiento analítico, formulación de hipótesis, simulación espacio-temporal y asesoramiento inteligente.',
  },
  {
    id: '08',
    index: 7,
    blockId: '03',
    blockTitle: 'OSRF INTELLIGENCE',
    title: 'Simulación y reconstrucción espacio-temporal 4D',
    subtitle: 'X · Y · Z · T',
    motionIdentity: 'spacetime-unfold',
    interactive: true,
    presenterNotes:
      'Dejar que la secuencia tridimensional muestre cómo el sistema integrará las tres dimensiones espaciales (X, Y, Z) con la evolución temporal (T), separando progresivamente niveles arquitectónicos y reintegrándolos en una vista unificada.',
  },
  {
    id: '09',
    index: 8,
    blockId: '04',
    blockTitle: 'JICHOC TECHNOLOGY CENTER',
    title: 'JICHOC TECHNOLOGY CENTER',
    subtitle: 'Un ecosistema tecnológico integrado.',
    motionIdentity: 'ecosystem-unite',
    interactive: true,
    presenterNotes:
      'Recorrer los cuatro nodos del ecosistema (OSRF SHIELD, OSRF INTELLIGENCE, Simulation Lab y Research Center) y finalizar seleccionando el núcleo central OSRF + IA para integrar visualmente los cuatro componentes como unidad tecnológica.',
  },
  {
    id: '10',
    index: 9,
    blockId: '04',
    blockTitle: 'Integración y Supervisión Humana',
    title: 'Integración del ecosistema y supervisión humana',
    subtitle: 'Arquitectura modular que articulará OSRF SHIELD y OSRF INTELLIGENCE bajo control humano.',
    motionIdentity: 'bridge-align',
    interactive: true,
    presenterNotes:
      'Mostrar cómo ambas plataformas compartirán el núcleo OSRF + IA con total trazabilidad y criterio humano en las decisiones críticas, permitiendo adopción modular y escalabilidad institucional progresiva.',
  },
  {
    id: '11',
    index: 10,
    blockId: '04',
    blockTitle: 'Hoja de Ruta Tecnológica',
    title: 'Hoja de ruta tecnológica',
    subtitle: 'Despliegue progresivo de capacidades desde el entorno virtual hasta el centro tecnológico.',
    motionIdentity: 'roadmap-ascend',
    interactive: true,
    presenterNotes:
      'Recorrer las cuatro fases de maduración tecnológica proyectadas: entorno virtual interactivo apoyado en la base OSRF + IA, capacidades RF y ciclo analítico, plataformas UAV y simulación 4D, hasta la consolidación del JICHOC Technology Center.',
  },
  {
    id: '12',
    index: 11,
    blockId: '05',
    blockTitle: 'Siguiente Paso',
    title: 'Construyamos el siguiente paso',
    subtitle: 'Tecnología proyectada para aliados estratégicos e instituciones visionarias.',
    lead: 'De la arquitectura tecnológica a la adopción conjunta de soluciones OSRF.',
    motionIdentity: 'closing-beacon',
    interactive: true,
    presenterNotes:
      'Cerrar con visión de futuro y llamado directo a la acción: invitar a los interesados a agendar una sesión técnica privada sobre OSRF SHIELD u OSRF INTELLIGENCE, explorar alianzas de desarrollo o sumarse a la hoja de ruta de JICHOC CONSULTORÍA S.A.S.',
  },
];
