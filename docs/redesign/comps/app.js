import {
  renderBuilding4D3D,
  renderOsrfCore3D,
  renderPortada3D,
  renderShieldDiorama3D,
} from './three-scenes.js';

const params = new URLSearchParams(window.location.search);
let currentDir = (params.get('dir') || 'a').toLowerCase();
let currentScene = params.get('scene') || '01';
const captureMode = params.get('capture') === '1';

if (captureMode) {
  document.body.classList.add('capture-mode');
}

let cleanupFn = null;

function microChrome({ chapter, status, counter, pct, provenance, dockText = 'Índice  ·  Centro  ·  Notas' }) {
  return `
    <div class="micro-top-mark">${chapter}</div>
    <div class="micro-top-status">${status}</div>
    <div class="micro-counter">${counter}</div>
    <div class="micro-provenance">${provenance}</div>
    <div class="micro-dock">${dockText}</div>
    <div class="micro-progress" style="width:${pct}%"></div>
  `;
}

// ============================================================================
// DIRECTION A — CINEMATIC DEFENSE EDITORIAL
// ============================================================================
function renderDirA(scene) {
  const root = document.getElementById('comp-root');
  if (scene === '01') {
    root.className = 'comp-stage dir-a theme-dark';
    root.innerHTML = `
      <canvas id="stage-canvas" class="bg-canvas"></canvas>
      <div class="fg-layer" style="display:grid; grid-template-columns: 1.05fr 0.95fr; align-items:end; padding-bottom:112px;">
        <div style="max-width:740px;">
          <p class="eyebrow">JICHOC CONSULTORÍA S.A.S. · PROPUESTA I+D+i PARA CEDE6</p>
          <h1 class="display" style="font-size:88px; margin:0 0 26px;">JICHOC<br/>DEFENSE<br/>TECHNOLOGY</h1>
          <p class="serif-italic" style="font-size:32px; color:var(--accent); margin:0 0 28px; line-height:1.25;">
            Dos productos. Un núcleo matemático. Una visión tecnológica.
          </p>
          <hr class="hairline-rule" style="margin-bottom:24px; max-width:520px;" />
          <p class="lead-copy" style="font-size:19px;">
            Iniciativa colombiana de investigación aplicada en matemáticas, inteligencia artificial, ingeniería y simulación multidimensional. Versión preliminar para evaluación institucional.
          </p>
          <div style="margin-top:34px; display:flex; align-items:center; gap:28px;">
            <span style="font-size:14px; letter-spacing:0.04em; color:#F4F1EA; border-bottom:1px solid var(--accent); padding-bottom:6px;">
              Iniciar recorrido →
            </span>
            <span style="font-family:'JetBrains Mono',monospace; font-size:12px; color:var(--muted);">
              Autor: Jimmy Charles Oviedo Cueto
            </span>
          </div>
        </div>
        <div></div>
      </div>
      ${microChrome({
        chapter: '01 · IDENTIDAD INSTITUCIONAL',
        status: 'PROPUESTA CONCEPTUAL',
        counter: '01 / 15',
        pct: 6.7,
        provenance: 'Anteproyecto p. 1–2 · OSRF+IA',
      })}
    `;
    return renderPortada3D(document.getElementById('stage-canvas'), 'a');
  }

  if (scene === '02') {
    root.className = 'comp-stage dir-a theme-light';
    root.innerHTML = `
      <div class="fg-layer" style="display:grid; grid-template-columns: 44% 56%; gap:56px; align-items:center;">
        <div>
          <p class="eyebrow">BLOQUE 03 · NÚCLEO OSRF + IA</p>
          <h1 class="display" style="font-size:62px; margin:0 0 24px;">Un núcleo matemático.<br/>Dos líneas de investigación.</h1>
          <p class="lead-copy" style="font-size:20px; margin-bottom:32px;">
            OSRF se propone como el fundamento matemático propio para estudiar patrones y reconstrucción de información; la inteligencia artificial aporta interpretación contextual comprensible para el operador o investigador.
          </p>
          <div style="border-top:1px solid var(--rule); padding-top:20px; display:grid; gap:16px;">
            <div>
              <strong style="font-size:15px; display:block; margin-bottom:4px;">Elementos compartidos</strong>
              <span style="color:var(--muted); font-size:15px;">Visualización multidimensional, trazabilidad documental, registro de incertidumbres y supervisión humana transversal.</span>
            </div>
            <div style="border-left:2px solid var(--accent); padding-left:16px;">
              <strong style="font-size:14px; font-family:'JetBrains Mono',monospace; color:var(--accent);">PENDIENTE DE ENTREGA TÉCNICA</strong>
              <span style="display:block; color:var(--muted); font-size:14px; margin-top:4px;">Formulación exacta, supuestos, código y reproducibilidad de OSRF. No se atribuyen ventajas demostradas ni ecuaciones inventadas.</span>
            </div>
          </div>
        </div>
        <div style="height:100%; display:flex; align-items:center; justify-content:center;">
          <svg viewBox="0 0 920 660" width="100%" style="max-height:720px;" role="img" aria-label="Arquitectura conceptual OSRF más IA hacia SHIELD e INTELLIGENCE">
            <line x1="80" y1="330" x2="860" y2="330" stroke="rgba(22,28,36,0.12)" stroke-width="1"/>
            <line x1="410" y1="70" x2="410" y2="590" stroke="rgba(22,28,36,0.12)" stroke-width="1"/>
            <circle cx="215" cy="330" r="142" fill="none" stroke="#8F6A20" stroke-width="1.5"/>
            <circle cx="215" cy="330" r="112" fill="rgba(143,106,32,0.06)" stroke="#8F6A20" stroke-width="1" stroke-dasharray="4 5"/>
            <text x="215" y="316" text-anchor="middle" font-family="Source Serif 4, serif" font-size="30" font-weight="600" fill="#161C24">OSRF</text>
            <text x="215" y="346" text-anchor="middle" font-family="Public Sans, sans-serif" font-size="14" fill="#525D6B">Núcleo matemático propuesto</text>
            <text x="215" y="368" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#8F6A20">PATRONES · RECONSTRUCCIÓN</text>

            <circle cx="375" cy="330" r="102" fill="rgba(22,28,36,0.04)" stroke="#161C24" stroke-width="1.4"/>
            <text x="402" y="322" text-anchor="middle" font-family="Source Serif 4, serif" font-size="25" font-weight="600" fill="#161C24">IA</text>
            <text x="402" y="346" text-anchor="middle" font-family="Public Sans, sans-serif" font-size="13" fill="#525D6B">Interpretación contextual</text>

            <path d="M 477 305 C 555 305, 565 170, 625 170" fill="none" stroke="#161C24" stroke-width="1.6"/>
            <path d="M 477 355 C 555 355, 565 490, 625 490" fill="none" stroke="#8F6A20" stroke-width="1.6"/>
            <circle cx="625" cy="170" r="5" fill="#161C24"/>
            <circle cx="625" cy="490" r="5" fill="#8F6A20"/>

            <rect x="633" y="102" width="265" height="136" fill="rgba(255,255,255,0.45)" stroke="rgba(22,28,36,0.22)" stroke-width="1"/>
            <text x="655" y="136" font-family="JetBrains Mono, monospace" font-size="11" fill="#8F6A20">LÍNEA 01 · ENTORNO</text>
            <text x="655" y="168" font-family="Source Serif 4, serif" font-size="25" font-weight="600" fill="#161C24">OSRF SHIELD</text>
            <text x="655" y="198" font-family="Public Sans, sans-serif" font-size="14" fill="#525D6B">Observación aérea sintética</text>
            <text x="655" y="218" font-family="Public Sans, sans-serif" font-size="14" fill="#525D6B">y representación virtual 3D</text>

            <rect x="633" y="422" width="265" height="136" fill="rgba(255,255,255,0.45)" stroke="rgba(22,28,36,0.22)" stroke-width="1"/>
            <text x="655" y="456" font-family="JetBrains Mono, monospace" font-size="11" fill="#8F6A20">LÍNEA 02 · CONSULTORÍA</text>
            <text x="655" y="488" font-family="Source Serif 4, serif" font-size="24" font-weight="600" fill="#161C24">INTELLIGENCE</text>
            <text x="655" y="518" font-family="Public Sans, sans-serif" font-size="14" fill="#525D6B">Análisis documental, hipótesis</text>
            <text x="655" y="538" font-family="Public Sans, sans-serif" font-size="14" fill="#525D6B">y simulación 4D (X, Y, Z, T)</text>

            <text x="460" y="625" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#525D6B">
              DIAGRAMA CONCEPTUAL · PRUEBAS Y CRITERIOS DE ACEPTACIÓN INDEPENDIENTES POR LÍNEA
            </text>
          </svg>
        </div>
      </div>
      ${microChrome({
        chapter: '03 · MODELO OSRF + IA',
        status: 'ESPECIFICACIÓN PENDIENTE',
        counter: '04 / 15',
        pct: 26.7,
        provenance: 'Anteproyecto §3–4 · Marco conceptual',
      })}
    `;
    return null;
  }

  if (scene === '03') {
    root.className = 'comp-stage dir-a theme-dark';
    root.innerHTML = `
      <canvas id="stage-canvas" class="bg-canvas"></canvas>
      <div class="fg-layer" style="display:grid; grid-template-columns: 38% 62%; align-items:stretch;">
        <div style="display:flex; flex-direction:column; justify-content:space-between; padding-right:24px;">
          <div>
            <p class="eyebrow">BLOQUE 04 · OSRF SHIELD · ETAPA 01</p>
            <h1 class="display" style="font-size:58px; margin:0 0 18px;">Representación virtual para revisión humana.</h1>
            <p class="lead-copy" style="font-size:18px;">
              El radar se estudia como línea de observación para traducir registros complejos a un entorno tridimensional comprensible, separando dato observado sintético, simulado y desconocido.
            </p>
          </div>
          <div style="border-top:1px solid var(--rule); padding-top:20px; display:grid; gap:12px; background:linear-gradient(180deg, rgba(9,13,18,0), rgba(9,13,18,0.86) 35%);">
            <div style="display:flex; justify-content:space-between; font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--accent);">
              <span>SECUENCIA ARQUITECTÓNICA</span>
              <span>ETAPA 1 DE 3 EN FOCO</span>
            </div>
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:12px; font-size:13px;">
              <div style="border-top:2px solid var(--accent); padding-top:8px;">
                <strong>01 · Entorno virtual</strong>
                <span style="display:block; color:var(--muted); font-size:12px; margin-top:3px;">Alcance demostrador inicial</span>
              </div>
              <div style="border-top:1px solid var(--rule); padding-top:8px; opacity:0.68;">
                <strong>02 · Estudio RF</strong>
                <span style="display:block; color:var(--muted); font-size:12px; margin-top:3px;">Viabilidad y marco legal futuro</span>
              </div>
              <div style="border-top:1px solid var(--rule); padding-top:8px; opacity:0.68;">
                <strong>03 · Plataformas UAV</strong>
                <span style="display:block; color:var(--muted); font-size:12px; margin-top:3px;">Línea futura condicionada</span>
              </div>
            </div>
            <p style="margin:6px 0 0; font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--muted);">
              Demostración conceptual · entorno ficticio · sin detección ni seguimiento real
            </p>
          </div>
        </div>
        <div style="position:relative;">
          <div style="position:absolute; top:20px; right:0; width:310px; padding:18px 20px; background:rgba(9,13,18,0.78); border-left:2px solid var(--accent); backdrop-filter:blur(8px);">
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--accent); margin-bottom:6px;">MARCADOR SELECCIONADO · EV-01</div>
            <strong style="font-size:17px; display:block; margin-bottom:6px;">Sector Norte (Sintético)</strong>
            <p style="margin:0 0 12px; font-size:14px; color:var(--muted); line-height:1.45;">
              Evento preparado para validar legibilidad espacial en el relieve. Sujeto a confirmación en bitácora humana.
            </p>
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:#F4F1EA; opacity:0.8;">
              Estado: Observado sintético · Sin coordenadas reales
            </div>
          </div>
        </div>
      </div>
      ${microChrome({
        chapter: '04 · OSRF SHIELD',
        status: 'DEMOSTRACIÓN SINTÉTICA',
        counter: '06 / 15',
        pct: 40,
        provenance: 'Anteproyecto §7–10 · Referencia visual Etapa 1',
      })}
    `;
    return renderShieldDiorama3D(document.getElementById('stage-canvas'), 'a');
  }

  // Scene 04
  root.className = 'comp-stage dir-a theme-light';
  root.innerHTML = `
    <div class="fg-layer" style="display:flex; flex-direction:column; justify-content:space-between;">
      <div style="display:flex; justify-content:space-between; align-items:flex-end; border-bottom:1px solid var(--rule); padding-bottom:20px;">
        <div>
          <p class="eyebrow" style="margin-bottom:8px;">BLOQUE 05 · OSRF INTELLIGENCE · CASO CONTINUO</p>
          <h1 class="display" style="font-size:48px; margin:0;">Interrupción del servicio de comunicaciones</h1>
        </div>
        <div style="text-align:right;">
          <span class="pill-tag"><span class="dot dot-accent"></span>Analogía acotada: observación y razonamiento investigativo</span>
        </div>
      </div>

      <div style="display:flex; justify-content:space-between; padding:12px 0; border-bottom:1px solid var(--rule); font-family:'JetBrains Mono',monospace; font-size:12px;">
        <span style="color:var(--accent); font-weight:500;">01 Observación</span>
        <span style="color:var(--muted);">→</span>
        <span style="color:var(--accent); font-weight:500;">02 Patrones</span>
        <span style="color:var(--muted);">→</span>
        <span style="color:var(--accent); font-weight:500;">03 Razonamiento</span>
        <span style="color:var(--muted);">→</span>
        <span style="color:var(--accent); font-weight:500;">04 Hipótesis A/B/C</span>
        <span style="color:var(--muted);">→</span>
        <span>05 Simulación 4D</span>
        <span style="color:var(--muted);">→</span>
        <span>06 Asesoramiento</span>
      </div>

      <div style="display:grid; grid-template-columns: 1fr 1.2fr 0.95fr; gap:36px; flex:1; padding:24px 0;">
        <div style="border-right:1px solid var(--rule); padding-right:28px; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--accent); margin-bottom:12px;">ETAPA 1 · FUENTES SINTÉTICAS</div>
            <div style="border-top:1px solid var(--rule); padding:12px 0;">
              <strong>DOC-01 · Disponibilidad (09:18–10:00)</strong>
              <p style="margin:4px 0 0; font-size:14px; color:var(--muted);">Caída de continuidad sin diagnóstico raíz definitivo.</p>
            </div>
            <div style="border-top:1px solid var(--rule); padding:12px 0;">
              <strong>DOC-02 · Mantenimiento (08:40–09:10)</strong>
              <p style="margin:4px 0 0; font-size:14px; color:var(--muted);">Ventana preventiva previa; falta firma de cierre técnico.</p>
            </div>
            <div style="border-top:1px solid var(--rule); border-bottom:1px solid var(--rule); padding:12px 0;">
              <strong>DOC-03 · Demanda (09:05–09:17)</strong>
              <p style="margin:4px 0 0; font-size:14px; color:var(--muted);">Ascenso concurrente y pérdida de muestreo 09:17–09:35.</p>
            </div>
          </div>
          <p style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--muted); margin:0;">
            Consulta ilustrativa: «¿Qué información hace falta?» → Acta firmada y serie 09:17–09:35.
          </p>
        </div>

        <div style="border-right:1px solid var(--rule); padding-right:28px; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--accent); margin-bottom:12px;">ETAPA 2 · HIPÓTESIS CONTRASTABLES</div>
            <div style="border-left:2px solid var(--accent); padding:8px 0 8px 16px; margin-bottom:14px; background:rgba(143,106,32,0.06);">
              <strong>Hipótesis A · Fallo técnico</strong>
              <p style="margin:4px 0 0; font-size:14px; color:var(--muted);">Intervención 08:40–09:10 sin verificación posterior. Contradicción: sin alarma hardware en DOC-01.</p>
            </div>
            <div style="border-left:2px solid var(--rule); padding:8px 0 8px 16px; margin-bottom:14px;">
              <strong>Hipótesis B · Sobrecarga del servicio</strong>
              <p style="margin:4px 0 0; font-size:14px; color:var(--muted);">Tendencia previa 09:05–09:17. Pendiente: umbral certificado de saturación.</p>
            </div>
            <div style="border-left:2px solid var(--rule); padding:8px 0 8px 16px;">
              <strong>Hipótesis C · Información insuficiente</strong>
              <p style="margin:4px 0 0; font-size:14px; color:var(--muted);">Los vacíos impiden concluir causa única; el investigador decide verificaciones.</p>
            </div>
          </div>
          <p style="font-size:13px; color:var(--muted); margin:0;">Sin probabilidades artificiales ni atribución de culpabilidad personal.</p>
        </div>

        <div style="display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--accent); margin-bottom:12px;">ETAPA 3 · PROYECCIÓN 4D (X, Y, Z, T)</div>
            <svg viewBox="0 0 360 240" width="100%" role="img" aria-label="Esquema temporal 4D de niveles conocidos y desconocidos">
              <line x1="28" y1="205" x2="336" y2="205" stroke="#161C24" stroke-width="1"/>
              <line x1="28" y1="205" x2="28" y2="24" stroke="#161C24" stroke-width="1"/>
              <rect x="44" y="156" width="276" height="32" fill="rgba(22,28,36,0.1)" stroke="#161C24"/>
              <rect x="44" y="110" width="276" height="32" fill="rgba(143,106,32,0.16)" stroke="#8F6A20" stroke-dasharray="4 3"/>
              <rect x="44" y="64" width="276" height="32" fill="rgba(22,28,36,0.06)" stroke="#161C24"/>
              <text x="54" y="177" font-family="JetBrains Mono,monospace" font-size="11" fill="#161C24">T0–T1 · Registro conocido (08:30–09:00)</text>
              <text x="54" y="131" font-family="JetBrains Mono,monospace" font-size="11" fill="#8F6A20">T2 · Brecha desconocida (09:17–09:35)</text>
              <text x="54" y="85" font-family="JetBrains Mono,monospace" font-size="11" fill="#161C24">T3–T4 · Interpolación y cierre (10:00)</text>
              <text x="180" y="226" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="#525D6B">ESPACIO (X, Y, Z) × TIEMPO (T)</text>
            </svg>
          </div>
          <div style="border-top:1px solid var(--rule); padding-top:12px;">
            <strong style="font-size:13px; display:block;">Ejercicio capacidad/demanda (80 / 50 u)</strong>
            <span style="font-size:13px; color:var(--muted);">100 % cobertura ilustrativa · 30 u excedente. Aritmética convencional independiente de OSRF.</span>
          </div>
        </div>
      </div>
    </div>
    ${microChrome({
      chapter: '05 · OSRF INTELLIGENCE',
      status: 'CASO CIVIL FICTICIO',
      counter: '10 / 15',
      pct: 66.7,
      provenance: 'Anteproyecto §20–26 · VIS image41.png & image50.png',
    })}
  `;
  return null;
}

// ============================================================================
// DIRECTION B — SCIENTIFIC IMMERSIVE EXPERIENCE
// ============================================================================
function renderDirB(scene) {
  const root = document.getElementById('comp-root');
  if (scene === '01') {
    root.className = 'comp-stage dir-b theme-dark';
    root.innerHTML = `
      <canvas id="stage-canvas" class="bg-canvas"></canvas>
      <div class="fg-layer" style="display:flex; align-items:center;">
        <div style="max-width:650px; background:linear-gradient(90deg, rgba(5,12,20,0.92) 60%, rgba(5,12,20,0)); padding:36px 40px 36px 0;">
          <p class="eyebrow">PROPUESTA DE INVESTIGACIÓN APLICADA · COLOMBIA</p>
          <h1 class="display" style="font-size:76px; margin:0 0 22px;">JICHOC DEFENSE<br/>TECHNOLOGY</h1>
          <p style="font-size:26px; font-weight:500; color:var(--accent); margin:0 0 22px; line-height:1.3;">
            Dos productos. Un núcleo matemático. Una visión tecnológica.
          </p>
          <p class="lead-copy" style="font-size:18px; margin-bottom:30px;">
            Plataforma experimental de observación aérea y consultoría investigativa basada en OSRF, inteligencia artificial y visualización espacio-temporal 4D, dirigida a CEDE6.
          </p>
          <div style="display:flex; gap:16px; align-items:center;">
            <span class="pill-tag" style="border-color:var(--accent); color:#ECF3FA;">Explorar propuesta →</span>
            <span style="font-family:'JetBrains Mono',monospace; font-size:12px; color:var(--muted);">Jimmy Charles Oviedo Cueto · JICHOC CONSULTORÍA S.A.S.</span>
          </div>
        </div>
      </div>
      ${microChrome({
        chapter: '01 · APERTURA CIENTÍFICA',
        status: 'VERSIÓN PRELIMINAR',
        counter: '01 / 15',
        pct: 6.7,
        provenance: 'Anteproyecto p. 1–2 · Relieve conceptual 3D',
      })}
    `;
    return renderPortada3D(document.getElementById('stage-canvas'), 'b');
  }

  if (scene === '02') {
    root.className = 'comp-stage dir-b theme-dark';
    root.innerHTML = `
      <canvas id="stage-canvas" class="bg-canvas"></canvas>
      <div class="fg-layer" style="display:flex; flex-direction:column; justify-content:space-between; pointer-events:none;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start;">
          <div style="max-width:560px;">
            <p class="eyebrow">BLOQUE 03 · NÚCLEO OSRF + IA</p>
            <h1 class="display" style="font-size:52px; margin:0 0 14px;">Núcleo matemático común.</h1>
            <p class="lead-copy" style="font-size:17px;">
              OSRF estudia patrones y reconstrucción; la IA organiza el contexto investigativo. Dos ramas independientes bajo supervisión humana.
            </p>
          </div>
          <div style="padding:14px 18px; border:1px solid rgba(222,148,70,0.45); background:rgba(5,12,20,0.82); max-width:360px;">
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--amber); margin-bottom:4px;">ESTADO CIENTÍFICO: PENDIENTE</div>
            <div style="font-size:13px; color:var(--muted); line-height:1.45;">
              Formulación matemática exacta, código y pruebas de reproducibilidad pendientes de entrega técnica. Geometría estrictamente metafórica.
            </div>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:28px; align-items:end; padding-bottom:14px;">
          <div style="background:rgba(5,12,20,0.82); border-top:2px solid var(--accent); padding:16px 18px;">
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--accent);">RAMA 01</div>
            <strong style="font-size:20px; display:block; margin:4px 0;">OSRF SHIELD</strong>
            <span style="font-size:14px; color:var(--muted);">Observación aérea sintética y representación virtual 3D comprensible.</span>
          </div>
          <div style="background:rgba(5,12,20,0.82); border-top:2px solid var(--amber); padding:16px 18px; text-align:center;">
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--amber);">TRANSVERSAL</div>
            <strong style="font-size:17px; display:block; margin:4px 0;">Visualización · Trazabilidad · Control Humano</strong>
            <span style="font-size:13px; color:var(--muted);">Criterios de validación separados por producto.</span>
          </div>
          <div style="background:rgba(5,12,20,0.82); border-top:2px solid var(--accent); padding:16px 18px; text-align:right;">
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--accent);">RAMA 02</div>
            <strong style="font-size:20px; display:block; margin:4px 0;">OSRF INTELLIGENCE</strong>
            <span style="font-size:14px; color:var(--muted);">Agente consultor, hipótesis contrastables y simulación 4D.</span>
          </div>
        </div>
      </div>
      ${microChrome({
        chapter: '03 · MODELO OSRF + IA',
        status: 'METÁFORA VISUAL',
        counter: '04 / 15',
        pct: 26.7,
        provenance: 'Anteproyecto §3–4 · Sin ecuaciones inventadas',
      })}
    `;
    return renderOsrfCore3D(document.getElementById('stage-canvas'));
  }

  if (scene === '03') {
    root.className = 'comp-stage dir-b theme-dark';
    root.innerHTML = `
      <canvas id="stage-canvas" class="bg-canvas"></canvas>
      <div class="fg-layer" style="display:flex; flex-direction:column; justify-content:space-between;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start;">
          <div style="max-width:520px; background:rgba(5,12,20,0.78); padding:20px 24px; border-left:2px solid var(--accent);">
            <p class="eyebrow" style="margin-bottom:8px;">BLOQUE 04 · OSRF SHIELD · ETAPA 1</p>
            <h1 class="display" style="font-size:44px; margin:0 0 10px;">Diorama virtual del entorno ficticio</h1>
            <p style="margin:0; font-size:15.5px; color:var(--muted); line-height:1.45;">
              Modelo topográfico por curvas de nivel con tres marcadores sintéticos para evaluar comprensión humana. Sin radar real ni seguimiento operativo.
            </p>
          </div>
          <div style="display:flex; flex-direction:column; gap:8px; background:rgba(5,12,20,0.82); padding:14px 18px; border:1px solid var(--rule);">
            <span class="pill-tag" style="border:0; padding:0;"><span class="dot dot-accent"></span>EV-01 · Observado sintético (Sector Norte)</span>
            <span class="pill-tag" style="border:0; padding:0;"><span class="dot dot-amber"></span>EV-02 · Simulado ilustrativo (Corredor Valle)</span>
            <span class="pill-tag" style="border:0; padding:0;"><span class="dot dot-muted"></span>EV-03 · Segmento desconocido (Incertidumbre)</span>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:flex-end;">
          <div style="background:rgba(5,12,20,0.86); border:1px solid var(--rule); padding:16px 22px; max-width:560px;">
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--accent); margin-bottom:4px;">REVISIÓN HUMANA · ETAPAS 2 (RF) Y 3 (UAV) FUERA DE ALCANCE INICIAL</div>
            <div style="font-size:14px; color:var(--muted);">Arrastrar para inspeccionar el relieve · Seleccionar marcador para ver procedencia y registrar observación conceptual.</div>
          </div>
        </div>
      </div>
      ${microChrome({
        chapter: '04 · OSRF SHIELD',
        status: 'ENTORNO FICTICIO',
        counter: '06 / 15',
        pct: 40,
        provenance: 'Anteproyecto §7–10 · Inspirado en relieve IMG-14',
      })}
    `;
    return renderShieldDiorama3D(document.getElementById('stage-canvas'), 'b');
  }

  // Scene 04 (Direction B - Intelligence 4D Lab)
  root.className = 'comp-stage dir-b theme-light';
  root.innerHTML = `
    <canvas id="stage-canvas" class="bg-canvas"></canvas>
    <div class="fg-layer" style="display:grid; grid-template-columns: 45% 55%; align-items:stretch;">
      <div style="background:rgba(243,247,251,0.9); padding-right:32px; display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <p class="eyebrow">BLOQUE 05 · OSRF INTELLIGENCE · CASO CONTINUO</p>
          <h1 class="display" style="font-size:44px; margin:0 0 14px;">Análisis, hipótesis y simulación 4D</h1>
          <p class="lead-copy" style="font-size:16px; margin-bottom:20px;">
            Un mismo incidente ficticio de interrupción de comunicaciones recorre las 6 capacidades del agente hasta su reconstrucción en X, Y, Z y T.
          </p>
          <div style="border-top:1px solid var(--rule); padding:12px 0; font-size:14px;">
            <strong style="color:var(--accent);">Fuentes (DOC-01..03):</strong> Caída 09:18–10:00 · Mantenimiento 08:40–09:10 · Pérdida de muestreo 09:17–09:35.
          </div>
          <div style="border-top:1px solid var(--rule); padding:12px 0; display:grid; gap:8px; font-size:13.5px;">
            <div><strong>Hipótesis A · Fallo técnico:</strong> Sin alarma hardware en DOC-01; falta acta firmada.</div>
            <div><strong>Hipótesis B · Sobrecarga:</strong> Tendencia previa 09:05; falta umbral acreditado.</div>
            <div style="color:var(--amber);"><strong>Hipótesis C · Información insuficiente:</strong> Brecha 09:17–09:35 impide concluir.</div>
          </div>
          <div style="border-top:1px solid var(--rule); padding:12px 0; font-size:13.5px;">
            <strong>Ejercicio aritmético (independiente de OSRF):</strong> Capacidad <code>80 u</code> · Demanda <code>50 u</code> → Cobertura ilustrativa <code>100 %</code> · Excedente <code>30 u</code>.
          </div>
        </div>
        <div style="border-top:1px solid var(--rule); padding-top:14px;">
          <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--accent); margin-bottom:8px;">LÍNEA TEMPORAL 4D ACTIVA</div>
          <div style="display:flex; justify-content:space-between; font-family:'JetBrains Mono',monospace; font-size:11px;">
            <span>T0 08:30</span><span>T1 09:00</span><strong style="color:var(--amber);">[T2 09:18 EVENTO]</strong><span>T3 09:40</span><span>T4 10:00</span>
          </div>
        </div>
      </div>
      <div style="position:relative;">
        <div style="position:absolute; top:0; right:0; background:rgba(255,255,255,0.92); border:1px solid var(--rule); padding:14px 18px; display:grid; gap:6px; font-size:12px;">
          <span class="pill-tag" style="border:0; padding:0;"><span class="dot dot-accent"></span>Registro conocido (ej. T0–T1)</span>
          <span class="pill-tag" style="border:0; padding:0;"><span class="dot" style="background:#4A89B0;"></span>Interpolación ilustrativa</span>
          <span class="pill-tag" style="border:0; padding:0;"><span class="dot dot-amber"></span>Segmento desconocido (09:17–09:35)</span>
        </div>
      </div>
    </div>
    ${microChrome({
      chapter: '05 · OSRF INTELLIGENCE',
      status: 'RECONSTRUCCIÓN 4D (X,Y,Z,T)',
      counter: '11 / 15',
      pct: 73.3,
      provenance: 'Anteproyecto §24–26 · La visualización no es prueba independiente',
    })}
  `;
  return renderBuilding4D3D(document.getElementById('stage-canvas'));
}

// ============================================================================
// DIRECTION C — TECHNOLOGY PRODUCT STORYTELLING
// ============================================================================
function renderDirC(scene) {
  const root = document.getElementById('comp-root');
  if (scene === '01') {
    root.className = 'comp-stage dir-c theme-dark';
    root.innerHTML = `
      <canvas id="stage-canvas" class="bg-canvas"></canvas>
      <div class="fg-layer" style="display:flex; flex-direction:column; justify-content:space-between;">
        <div style="display:flex; justify-content:flex-end;">
          <div style="max-width:440px; text-align:right; background:rgba(10,13,19,0.68); padding:16px 20px; border-right:2px solid var(--accent);">
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--accent); margin-bottom:6px;">CEDE6 · EJÉRCITO NACIONAL DE COLOMBIA</div>
            <div style="font-size:15px; color:var(--muted); line-height:1.45;">Propuesta preliminar de I+D+i en matemáticas, inteligencia artificial, ingeniería y simulación multidimensional.</div>
          </div>
        </div>
        <div style="max-width:960px;">
          <p class="eyebrow">JICHOC CONSULTORÍA S.A.S. · JIMMY CHARLES OVIEDO CUETO</p>
          <h1 class="display" style="font-size:104px; margin:0 0 20px;">JICHOC DEFENSE<br/>TECHNOLOGY</h1>
          <div style="display:flex; align-items:center; gap:24px;">
            <span style="display:inline-block; width:48px; height:3px; background:var(--cobalt);"></span>
            <p style="margin:0; font-size:26px; font-weight:500; color:#E2E8F0;">
              Dos productos. Un núcleo matemático. Una visión tecnológica.
            </p>
          </div>
        </div>
      </div>
      ${microChrome({
        chapter: '01 · VISIÓN TECNOLÓGICA',
        status: 'PROPUESTA PRELIMINAR',
        counter: '01 / 15',
        pct: 6.7,
        provenance: 'Anteproyecto p. 1 · VIS IMG-03',
      })}
    `;
    return renderPortada3D(document.getElementById('stage-canvas'), 'c');
  }

  if (scene === '02') {
    root.className = 'comp-stage dir-c theme-light';
    root.innerHTML = `
      <div class="fg-layer" style="display:flex; flex-direction:column; justify-content:space-between;">
        <div style="display:flex; justify-content:space-between; align-items:flex-end;">
          <div>
            <p class="eyebrow">BLOQUE 03 · ARQUITECTURA OSRF + IA</p>
            <h1 class="display" style="font-size:66px; margin:0;">Un núcleo. Dos productos.</h1>
          </div>
          <span class="pill-tag" style="border-color:var(--cobalt); color:var(--cobalt);">Especificación OSRF pendiente de entrega técnica</span>
        </div>

        <div style="display:grid; grid-template-columns: 1fr 0.7fr 1fr; gap:28px; align-items:center; flex:1;">
          <div style="background:#0A0D13; color:#F6F8FC; padding:34px; height:390px; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:#76B2FF;">PRODUCTO 01</div>
              <h2 class="display" style="font-size:40px; margin:10px 0 14px;">OSRF<br/>SHIELD</h2>
              <p style="margin:0; font-size:16px; color:#9BA7B8; line-height:1.5;">
                Observación aérea experimental y representación virtual del entorno para revisión humana. Etapas 2 (RF) y 3 (UAV) como líneas futuras.
              </p>
            </div>
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:#76B2FF; border-top:1px solid rgba(255,255,255,0.14); padding-top:12px;">
              ALCANCE INICIAL · DEMOSTRADOR SINTÉTICO
            </div>
          </div>

          <div style="text-align:center; padding:24px;">
            <svg viewBox="0 0 280 280" width="240" height="240" role="img" aria-label="Núcleo OSRF + IA conectando ambas líneas">
              <circle cx="140" cy="140" r="118" fill="none" stroke="#2864FF" stroke-width="1.5" stroke-dasharray="6 6"/>
              <circle cx="140" cy="140" r="82" fill="#0D1420"/>
              <text x="140" y="132" text-anchor="middle" font-family="Archivo,sans-serif" font-size="28" font-weight="700" fill="#FFFFFF">OSRF + IA</text>
              <text x="140" y="158" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" fill="#76B2FF">PATRONES + CONTEXTO</text>
              <line x1="0" y1="140" x2="58" y2="140" stroke="#2864FF" stroke-width="2"/>
              <line x1="222" y1="140" x2="280" y2="140" stroke="#2864FF" stroke-width="2"/>
            </svg>
            <p style="font-size:14px; color:var(--muted); margin:12px 0 0;">
              Comparten visualización, trazabilidad y control humano. Validación independiente por producto.
            </p>
          </div>

          <div style="background:#FFFFFF; border:1px solid var(--rule); padding:34px; height:390px; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--cobalt);">PRODUCTO 02</div>
              <h2 class="display" style="font-size:40px; margin:10px 0 14px;">OSRF<br/>INTELLIGENCE</h2>
              <p style="margin:0; font-size:16px; color:var(--muted); line-height:1.5;">
                Agente consultor para análisis documental, comparación de hipótesis contrastables y simulación espacio-temporal 4D.
              </p>
            </div>
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--cobalt); border-top:1px solid var(--rule); padding-top:12px;">
              ALCANCE INICIAL · CORPUS CIVIL FICTICIO
            </div>
          </div>
        </div>
      </div>
      ${microChrome({
        chapter: '03 · MODELO OSRF + IA',
        status: 'NÚCLEO COMPARTIDO',
        counter: '04 / 15',
        pct: 26.7,
        provenance: 'Anteproyecto §3–4 · Sin métricas inventadas',
      })}
    `;
    return null;
  }

  if (scene === '03') {
    root.className = 'comp-stage dir-c theme-dark';
    root.innerHTML = `
      <canvas id="stage-canvas" class="bg-canvas"></canvas>
      <div class="fg-layer" style="display:grid; grid-template-columns: 62% 38%; align-items:stretch;">
        <div style="display:flex; align-items:flex-end;">
          <span class="pill-tag" style="background:rgba(10,13,19,0.82);"><span class="dot dot-accent"></span>Maqueta topográfica ficticia · 3 marcadores sintéticos · sin radar real</span>
        </div>
        <div style="background:rgba(10,13,19,0.88); backdrop-filter:blur(10px); border-left:1px solid var(--rule); padding:36px; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <p class="eyebrow">BLOQUE 04 · OSRF SHIELD</p>
            <h1 class="display" style="font-size:46px; margin:0 0 16px;">Observar. Representar. Revisar.</h1>
            <p style="font-size:16px; color:var(--muted); line-height:1.5; margin:0 0 28px;">
              Progresión en tres etapas bajo supervisión humana. El prototipo ilustra exclusivamente la Etapa 1 sobre un escenario sintético.
            </p>
            <div style="display:grid; gap:14px;">
              <div style="padding:14px 16px; background:rgba(40,100,255,0.14); border-left:3px solid var(--accent);">
                <strong style="font-size:15px;">01 · Observación aérea y entorno virtual</strong>
                <span style="display:block; font-size:13px; color:#CBD5E1; margin-top:4px;">Distingue observado sintético, simulado y desconocido.</span>
              </div>
              <div style="padding:12px 16px; border-left:2px solid var(--rule); opacity:0.75;">
                <strong style="font-size:14px;">02 · Protección por radiofrecuencia</strong>
                <span style="display:block; font-size:13px; color:var(--muted); margin-top:3px;">Viabilidad, seguridad electromagnética y marco legal futuro.</span>
              </div>
              <div style="padding:12px 16px; border-left:2px solid var(--rule); opacity:0.75;">
                <strong style="font-size:14px;">03 · Plataformas UAV supervisadas</strong>
                <span style="display:block; font-size:13px; color:var(--muted); margin-top:3px;">Línea futura condicionada sin actuación autónoma.</span>
              </div>
            </div>
          </div>
          <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--muted); border-top:1px solid var(--rule); padding-top:14px;">
            CRITERIOS §15 · Consistencia, latencia y comprensión humana
          </div>
        </div>
      </div>
      ${microChrome({
        chapter: '04 · OSRF SHIELD',
        status: 'ETAPA 1 EN FOCO',
        counter: '06 / 15',
        pct: 40,
        provenance: 'Anteproyecto §5–15 · VIS image32.png',
      })}
    `;
    return renderShieldDiorama3D(document.getElementById('stage-canvas'), 'c');
  }

  // Scene 04 (Direction C - Intelligence Unified Flow)
  root.className = 'comp-stage dir-c theme-light';
  root.innerHTML = `
    <div class="fg-layer" style="display:flex; flex-direction:column; justify-content:space-between;">
      <div style="display:flex; justify-content:space-between; align-items:flex-end;">
        <div>
          <p class="eyebrow">BLOQUE 05 · OSRF INTELLIGENCE · EXPERIENCIA CONTINUA</p>
          <h1 class="display" style="font-size:52px; margin:0;">De documentos dispersos a escenarios 4D</h1>
        </div>
        <div style="font-size:14px; color:var(--muted); max-width:440px; text-align:right;">
          Analogía <em>El Mentalista</em>: observación y razonamiento investigativo sin lectura de intenciones ni culpabilidad.
        </div>
      </div>

      <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:18px; flex:1; padding:28px 0;">
        <div style="background:#FFFFFF; border:1px solid var(--rule); padding:26px; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--cobalt); margin-bottom:10px;">PASO 01 · FUENTES</div>
            <h2 class="display" style="font-size:26px; margin:0 0 18px;">Expediente sintético</h2>
            <div style="display:grid; gap:12px;">
              <div style="border-left:2px solid var(--cobalt); padding-left:12px;">
                <strong style="font-size:13px; display:block;">DOC-01 · Disponibilidad</strong>
                <span style="font-size:13px; color:var(--muted);">Caída 09:18–10:00 sin causa raíz.</span>
              </div>
              <div style="border-left:2px solid var(--cobalt); padding-left:12px;">
                <strong style="font-size:13px; display:block;">DOC-02 · Mantenimiento</strong>
                <span style="font-size:13px; color:var(--muted);">Ventana 08:40–09:10 sin firma de cierre.</span>
              </div>
              <div style="border-left:2px solid #D97706; padding-left:12px;">
                <strong style="font-size:13px; display:block;">DOC-03 · Demanda</strong>
                <span style="font-size:13px; color:var(--muted);">Ascenso 09:05 · Brecha 09:17–09:35.</span>
              </div>
            </div>
          </div>
          <span class="pill-tag">01 Observación · 02 Patrones</span>
        </div>

        <div style="background:#FFFFFF; border:1px solid var(--rule); padding:26px; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--cobalt); margin-bottom:10px;">PASO 02 · CONSULTA</div>
            <h2 class="display" style="font-size:26px; margin:0 0 18px;">Razonamiento trazable</h2>
            <svg viewBox="0 0 280 165" width="100%" style="margin-bottom:16px;" role="img" aria-label="Vínculos documentales del caso">
              <line x1="56" y1="34" x2="140" y2="88" stroke="#2864FF" stroke-width="1.5"/>
              <line x1="224" y1="34" x2="140" y2="88" stroke="#2864FF" stroke-width="1.5"/>
              <line x1="140" y1="88" x2="140" y2="142" stroke="#0D1420" stroke-width="1.5" stroke-dasharray="4 3"/>
              <rect x="14" y="14" width="84" height="28" rx="4" fill="#EEF3FF" stroke="#2864FF"/>
              <text x="56" y="32" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" fill="#0D1420">DOC-01/02</text>
              <rect x="182" y="14" width="84" height="28" rx="4" fill="#EEF3FF" stroke="#2864FF"/>
              <text x="224" y="32" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11" fill="#0D1420">DOC-03</text>
              <circle cx="140" cy="88" r="22" fill="#0D1420"/>
              <text x="140" y="92" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="#FFFFFF">09:18</text>
              <rect x="64" y="132" width="152" height="26" rx="4" fill="#FFF7ED" stroke="#D97706"/>
              <text x="140" y="149" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="#9A3412">VACÍO DOCUMENTAL</text>
            </svg>
            <p style="font-size:14px; color:var(--muted); line-height:1.5; margin:0;">
              «¿Qué falta verificar?» → Acta de cierre técnico de DOC-02 y serie completa 09:17–09:35.
            </p>
          </div>
          <span class="pill-tag">03 Razonamiento · Relaciones</span>
        </div>

        <div style="background:#0A0D13; color:#F6F8FC; padding:26px; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:#76B2FF; margin-bottom:10px;">PASO 03 · HIPÓTESIS</div>
            <h2 class="display" style="font-size:26px; margin:0 0 18px;">A · B · C en contraste</h2>
            <div style="display:grid; gap:14px;">
              <div style="border-top:1px solid rgba(255,255,255,0.14); padding-top:10px;">
                <strong style="font-size:14px; color:#76B2FF;">A · Fallo técnico</strong>
                <span style="display:block; font-size:13px; color:#CBD5E1; margin-top:3px;">Ventana 08:40–09:10 sin cierre; DOC-01 sin alarma hardware.</span>
              </div>
              <div style="border-top:1px solid rgba(255,255,255,0.14); padding-top:10px;">
                <strong style="font-size:14px; color:#76B2FF;">B · Sobrecarga del servicio</strong>
                <span style="display:block; font-size:13px; color:#CBD5E1; margin-top:3px;">Ascenso 09:05–09:17; umbral nominal sin acreditar.</span>
              </div>
              <div style="border-top:1px solid rgba(255,255,255,0.14); padding-top:10px;">
                <strong style="font-size:14px; color:#FBBF24;">C · Información insuficiente</strong>
                <span style="display:block; font-size:13px; color:#CBD5E1; margin-top:3px;">Brecha compartida impide descartar A o B sin evidencia nueva.</span>
              </div>
            </div>
          </div>
          <span class="pill-tag" style="border-color:rgba(255,255,255,0.2); color:#76B2FF;">04 Hipótesis · Sin probabilidades</span>
        </div>

        <div style="background:#FFFFFF; border:1px solid var(--rule); padding:26px; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <div style="font-family:'JetBrains Mono',monospace; font-size:11px; color:var(--cobalt); margin-bottom:10px;">PASO 04 · ESPACIO 4D</div>
            <h2 class="display" style="font-size:26px; margin:0 0 18px;">X, Y, Z, T + Capacidad</h2>
            <svg viewBox="0 0 280 155" width="100%" style="margin-bottom:16px;" role="img" aria-label="Niveles espacio-temporales 4D y capacidad">
              <polygon points="48,118 140,88 232,118 140,148" fill="#DBEAFE" stroke="#2864FF"/>
              <polygon points="48,84 140,54 232,84 140,114" fill="#FEF3C7" stroke="#D97706" stroke-dasharray="4 3"/>
              <polygon points="48,50 140,20 232,50 140,80" fill="#EFF6FF" stroke="#2864FF"/>
              <text x="140" y="122" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="#1E3A8A">T0–T1 CONOCIDO</text>
              <text x="140" y="88" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="#92400E">T2 BRECHA (09:18)</text>
              <text x="140" y="54" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="10" fill="#1E3A8A">T3–T4 INTERPOLADO</text>
            </svg>
            <p style="font-size:14px; color:var(--muted); line-height:1.5; margin:0;">
              Ejercicio aritmético (independiente de OSRF): <code>80 u</code> capacidad / <code>50 u</code> demanda → <code>100 %</code> cobertura ilustrativa.
            </p>
          </div>
          <span class="pill-tag">05 Simulación · 06 Asesoramiento</span>
        </div>
      </div>
    </div>
    ${microChrome({
      chapter: '05 · OSRF INTELLIGENCE',
      status: 'FLUJO UNIFICADO',
      counter: '10 / 15',
      pct: 66.7,
      provenance: 'Anteproyecto §16–26 · Caso civil ficticio',
    })}
  `;
  return null;
}

function render() {
  if (cleanupFn) {
    cleanupFn();
    cleanupFn = null;
  }
  document.querySelectorAll('.gallery-bar button').forEach((btn) => {
    const isDir = btn.dataset.dir === currentDir;
    const isSc = btn.dataset.scene === currentScene;
    btn.classList.toggle('active', isDir || isSc);
  });

  if (currentDir === 'a') cleanupFn = renderDirA(currentScene);
  else if (currentDir === 'b') cleanupFn = renderDirB(currentScene);
  else cleanupFn = renderDirC(currentScene);
}

document.querySelectorAll('.gallery-bar button').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.dir) currentDir = btn.dataset.dir;
    if (btn.dataset.scene) currentScene = btn.dataset.scene;
    render();
  });
});

render();
