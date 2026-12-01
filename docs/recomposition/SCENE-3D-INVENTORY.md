# Inventario de escenas y recursos Three.js (`SCENE-3D-INVENTORY.md`)

Todas las representaciones visuales protagonistas se renderizan en tiempo real mediante **Three.js `0.187.0`** y se coordinan con **GSAP `3.15.1`** dentro de un único contexto WebGL activo por lámina (`src/three/Stage3D.tsx`), con respaldo vectorial de emergencia (`src/components/Fallbacks2D.tsx`) exclusivamente para dispositivos sin soporte WebGL.

---

## 1. Biblioteca compartida de primitivas y subensamblajes (`src/three/shared/builders.ts`)

| Constructor reutilizable | Geometrías y materiales | Láminas donde se reutiliza |
|---|---|---|
| `setupStudioLighting` | `DirectionalLight` principal con sombras suaves (`PCFSoftShadowMap`), luz de recorte azul tecnológica (`#3185B9`), luz cenital fría (`#83B8D8`) y `AmbientLight` calibrada sobre niebla exponencial `#080F1C`. | `01`–`09` |
| `createParticleField` | `BufferGeometry` + `PointsMaterial` con atenuación de tamaño y distribución esférica/cilíndrica determinista. | `01`, `02`, `03`, `06`, `07`, `09` |
| `createArchitecturalCompound` | Relieve topográfico continuo por malla paramétrica (`PlaneGeometry` desplazada por armónicos suaves + curvas de nivel luminosas), terraza escalonada, 7 edificaciones detalladas con fachadas acristaladas (`MeshPhysicalMaterial`), torre de observación, red de caminos iluminados y vegetación estilizada mediante `InstancedMesh`. | `02` (SHIELD), `04` (Etapa 01), `05` (Protagonista), `09` (SHIELD) |
| `createRfWaveField` | Recreación tridimensional en tiempo real inspirada en la figura de ondas de la pág. 4 del PDF: matriz `InstancedMesh` de barras prismáticas verticales moduladas en paquetes envolventes + cintas de ondas sinusoidales y `ShaderMaterial` de anillos electromagnéticos abstractos. Sin frecuencias ni señales reales. | `04` (Etapa 02), `06` (Escena A) |
| `createGenericUavAssembly` | Plataforma aérea cuatrirrotor industrial genérica y autorizada: cuerpo central esculpido (`CylinderGeometry` / `ExtrudeGeometry` biselada), cúpula óptica superior, 4 brazos estructurales en carbono metálico, góndolas motoras, 4 rotores animados de doble pala con estelas anulares translúcidas y tren de apoyo sobre pedestal circular de producto. Sin armamento ni simbología táctica. | `04` (Etapa 03), `06` (Escena B) |
| `createIntelligenceKnowledgeCluster` | Núcleo poliédrico luminoso rodeado de folios/documentos digitales 3D translúcidos, nodos de datos (`InstancedMesh`) y enlaces curvos (`CatmullRomCurve3` + `TubeGeometry`). | `02` (INTELLIGENCE), `03` (Rama derecha), `09` (INTELLIGENCE) |
| `createLayered4DStructure` | Complejo arquitectónico multinivel de 5 estratos transparentes (`MeshPhysicalMaterial`), columnas estructurales, volúmenes internos diferenciados, retícula espacial `X · Y · Z` y plano lumínico de barrido temporal `T` parametrizable por fase de apertura y pulso temporal. | `07` (Capacidad 05), `08` (Protagonista 6 fases), `09` (Simulation Lab) |
| `createResearchCenterHub` | Estación circular de desarrollo tecnológico con anillo laboratorio, 4 módulos periféricos de trabajo, arcos geodésicos y núcleo cristalino central. | `09` (Research Center + Ecosistema integrado) |

---

## 2. Escenas Three.js por lámina (`src/three/worlds/`)

| Lámina | Módulo de escena | Protagonismo visual | Interacción y movimiento |
|---|---|---|---|
| **01** | `heroCoreWorld.ts` | ~80 % (pantalla completa inmersiva) | Núcleo icosaédrico metálico facetado, superficies cintiformes curvas, 4 anillos orbitales giroscópicos, líneas espaciales 3D y campo de partículas; rotación continua serena + paralaje suave al cursor; transición expansiva hacia el portafolio. |
| **02** | `portfolioWorld.ts` | ~75 % | Dos mundos suspendidos en equilibrio espacial: `OSRF SHIELD` a la izquierda y `OSRF INTELLIGENCE` a la derecha, unidos por un arco sutil del núcleo común. Hover modifica iluminación puntual, escala y encuadre de cámara; clic navega a la plataforma elegida. |
| **03** | `osrfCoreWorld.ts` | ~78 % | Núcleo geométrico central OSRF + envolvente geodésica IA con anillos orbitales, pulsaciones lumínicas y corrientes de partículas que alimentan las estructuras secundarias 3D de SHIELD e INTELLIGENCE. Rotación orbital e inspección interactiva. |
| **04** | `shieldStagesWorld.ts` | ~68 % (visor derecho de gran formato) | Conmuta con transición GSAP (escala, posición, opacidad e inclinación de cámara) entre Etapa 01 (maqueta arquitectónica), Etapa 02 (ondas RF 3D) y Etapa 03 (plataforma UAV 3D) al pulsar el mapa conceptual. |
| **05** | `virtualEnvironmentWorld.ts` | ~82 % | Maqueta topográfica-arquitectónica completa con sombras suaves, aparición progresiva inicial, barrido lumínico ambiental, rotación orbital libre, zoom con rueda (`wheel`), selección de 3 encuadres arquitectónicos y restablecimiento de cámara. |
| **06** | `rfAndUavWorld.ts` | ~80 % | Transformación fluida con GSAP entre Escena A (trenes de barras 3D moduladas en tiempo real + superficies de onda con shader luminoso) y Escena B (presentación de producto UAV genérico con rotores en giro e iluminación de estudio), ambas explorables en 3D. |
| **07** | `intelligenceCycleWorld.ts` | ~68 % (visor protagonista acoplado al ciclo) | Sistema único de escena que transforma suavemente entre 6 composiciones 3D distintas: (01) folios digitales alineándose, (02) agrupación progresiva de partículas/poliedros, (03) grafo analítico tridimensional, (04) ramificación arbórea de hipótesis, (05) capas arquitectónicas espacio-temporales, (06) convergencia hacia prisma documental de síntesis humana. |
| **08** | `simulation4DWorld.ts` | ~84 % | Secuencia coreografiada automática e interactiva en 6 etapas continuas (integrado → separación vertical de niveles → revelación estructural → barrido temporal `T` → reorganización → reintegración), con exploración directa orbital/zoom y pausa/reanudación discreta. |
| **09** | `techCenterWorld.ts` | ~68 %–75 % | Conmuta entre las 4 estaciones 3D (`OSRF SHIELD`, `OSRF INTELLIGENCE`, `Simulation Lab`, `Research Center`) y culmina en la vista unificada del ecosistema donde las 4 estructuras orbitan conectadas al núcleo central `OSRF + IA`. |
