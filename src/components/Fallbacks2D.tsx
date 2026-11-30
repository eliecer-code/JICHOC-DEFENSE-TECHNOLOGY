export function FallbackAndino2D() {
  return (
    <div className="stage-2d-fallback" aria-label="Representación bidimensional equivalente del relieve conceptual">
      <svg viewBox="0 0 800 460" width="100%" style={{ maxWidth: 760 }} role="img" aria-label="Curvas de nivel conceptuales JICHOC">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <ellipse
            key={i}
            cx={440 - i * 14}
            cy={240 - i * 8}
            rx={290 - i * 32}
            ry={140 - i * 15}
            fill="none"
            stroke="#68BBE3"
            strokeOpacity={0.22 + i * 0.08}
            strokeWidth="1.2"
          />
        ))}
        <path d="M 110 290 C 260 150, 540 150, 710 265" fill="none" stroke="#68BBE3" strokeWidth="1.8" />
        <path d="M 140 315 C 310 180, 560 190, 690 285" fill="none" stroke="#68BBE3" strokeOpacity="0.45" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

export function FallbackOsrf2D({ activeNode }: { activeNode: string }) {
  return (
    <div className="stage-2d-fallback" aria-label="Esquema 2D equivalente del núcleo OSRF + IA">
      <svg viewBox="0 0 840 440" width="100%" style={{ maxWidth: 800 }} role="img" aria-label="Relación conceptual OSRF + IA hacia SHIELD e INTELLIGENCE">
        <circle cx="420" cy="220" r="118" fill="none" stroke="#68BBE3" strokeOpacity="0.35" strokeDasharray="5 5" />
        <circle cx="420" cy="220" r="78" fill="#091422" stroke={activeNode === 'osrf' || activeNode === 'ia' ? '#68BBE3' : '#465E75'} strokeWidth="2" />
        <text x="420" y="214" textAnchor="middle" fill="#F0F6FC" fontFamily="Sora, sans-serif" fontSize="22" fontWeight="600">OSRF + IA</text>
        <text x="420" y="242" textAnchor="middle" fill="#E49E52" fontFamily="JetBrains Mono, monospace" fontSize="13">PENDIENTE</text>
        <path d="M 342 220 C 260 220, 240 120, 150 120" fill="none" stroke="#68BBE3" strokeWidth="1.8" />
        <path d="M 498 220 C 580 220, 600 120, 690 120" fill="none" stroke="#68BBE3" strokeWidth="1.8" />
        <circle cx="150" cy="120" r="24" fill="#091422" stroke={activeNode === 'shield' ? '#92D4F2' : '#68BBE3'} strokeWidth="2" />
        <text x="150" y="172" textAnchor="middle" fill="#F0F6FC" fontFamily="Sora, sans-serif" fontSize="16" fontWeight="600">OSRF SHIELD</text>
        <circle cx="690" cy="120" r="24" fill="#091422" stroke={activeNode === 'intelligence' ? '#92D4F2' : '#68BBE3'} strokeWidth="2" />
        <text x="690" y="172" textAnchor="middle" fill="#F0F6FC" fontFamily="Sora, sans-serif" fontSize="16" fontWeight="600">OSRF INTELLIGENCE</text>
      </svg>
    </div>
  );
}

export function FallbackShield2D({
  activeMarker,
  onSelectMarker,
}: {
  activeMarker: string;
  onSelectMarker: (id: string) => void;
}) {
  const markers = [
    { id: 'EV-01', x: 545, y: 175, col: '#68BBE3', label: 'EV-01 · Sintético' },
    { id: 'EV-02', x: 260, y: 230, col: '#E49E52', label: 'EV-02 · Simulado' },
    { id: 'EV-03', x: 455, y: 325, col: '#B8CBE0', label: 'EV-03 · Desconocido' },
  ];
  return (
    <div className="stage-2d-fallback" aria-label="Plano 2D equivalente del entorno ficticio SHIELD">
      <svg viewBox="0 0 840 460" width="100%" style={{ maxWidth: 800 }} role="img" aria-label="Planta conceptual de terreno y complejo ficticio">
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={i} cx="410" cy="230" rx={330 - i * 48} ry={175 - i * 26} fill="none" stroke="#68BBE3" strokeOpacity="0.25" />
        ))}
        <rect x="355" y="195" width="150" height="78" fill="#102033" stroke="#68BBE3" strokeOpacity="0.55" />
        <rect x="370" y="210" width="68" height="36" fill="#C6D8EA" fillOpacity="0.85" />
        <rect x="448" y="218" width="42" height="38" fill="#C6D8EA" fillOpacity="0.65" />
        {markers.map((m) => (
          <g key={m.id} style={{ cursor: 'pointer' }} onClick={() => onSelectMarker(m.id)}>
            <circle cx={m.x} cy={m.y} r={activeMarker === m.id ? 15 : 11} fill={m.col} fillOpacity="0.28" stroke={m.col} strokeWidth="2" />
            <circle cx={m.x} cy={m.y} r="4.5" fill={m.col} />
            <text x={m.x + 18} y={m.y + 5} fill="#F0F6FC" fontFamily="JetBrains Mono, monospace" fontSize="13.5">{m.label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function Fallback4D2D({ timeStep, viewMode }: { timeStep: string; viewMode: string }) {
  return (
    <div className="stage-2d-fallback" aria-label="Representación 2D equivalente de reconstrucción 4D">
      <svg viewBox="0 0 580 360" width="100%" style={{ maxWidth: 540 }} role="img" aria-label="Capas espacio-temporales X Y Z T">
        <line x1="60" y1="300" x2="520" y2="300" stroke="#0E2235" strokeWidth="1.4" />
        <line x1="60" y1="300" x2="60" y2="40" stroke="#0E2235" strokeWidth="1.4" />
        <rect x="96" y="220" width="388" height="48" fill="#18648D" fillOpacity="0.16" stroke="#18648D" />
        <text x="114" y="249" fill="#0E2235" fontFamily="JetBrains Mono, monospace" fontSize="13.5">T0–T1 · Registro conocido (08:30–09:00)</text>
        <rect x="96" y="148" width="388" height="48" fill="#DE9446" fillOpacity="0.2" stroke="#9E5A12" strokeDasharray="5 4" />
        <text x="114" y="177" fill="#9E5A12" fontFamily="JetBrains Mono, monospace" fontSize="13.5">T2 · Brecha desconocida (09:17–09:35)</text>
        <rect x="96" y="76" width="388" height="48" fill="#4A89B0" fillOpacity="0.16" stroke="#18648D" />
        <text x="114" y="105" fill="#0E2235" fontFamily="JetBrains Mono, monospace" fontSize="13.5">T3–T4 · Interpolación y cierre (10:00)</text>
        <text x="290" y="336" textAnchor="middle" fill="#2C4359" fontFamily="JetBrains Mono, monospace" fontSize="13">
          VISTA {viewMode.toUpperCase()} · PASO {timeStep} · X, Y, Z × T
        </text>
      </svg>
    </div>
  );
}
