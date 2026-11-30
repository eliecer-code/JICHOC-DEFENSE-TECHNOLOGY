import type { LandscapeLayer } from '../content/fixtures';

export function ReliefFallback2D({ unified = false }: { unified?: boolean }) {
  return (
    <svg viewBox="0 0 680 400" className="stage-3d-root" role="img" aria-label="Representación 2D del relieve abstracto y núcleo OSRF">
      <rect width="680" height="400" fill="#070D16" />
      <g stroke="#243B50" strokeWidth="1" fill="none">
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`h-${i}`} x1="40" y1={40 + i * 36} x2="640" y2={40 + i * 36} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`v-${i}`} x1={60 + i * 50} y1="30" x2={60 + i * 50} y2="370" />
        ))}
      </g>
      <path d="M90 290 C180 210, 260 150, 340 165 C430 180, 500 110, 590 250 L590 320 L90 320 Z" fill="#142436" stroke="#326D93" strokeWidth="1.5" />
      <path d="M130 275 C215 215, 290 175, 360 190 C440 205, 510 150, 560 245" fill="none" stroke="#83B8D8" strokeWidth="1.5" />
      <ellipse cx="340" cy="185" rx="110" ry="42" fill="none" stroke="#83B8D8" strokeDasharray="5 5" />
      {unified && (
        <>
          <circle cx="230" cy="160" r="24" fill="#142436" stroke="#83B8D8" />
          <circle cx="450" cy="160" r="24" fill="#142436" stroke="#A5B9CA" />
          <line x1="254" y1="160" x2="426" y2="160" stroke="#83B8D8" strokeWidth="1.4" />
        </>
      )}
    </svg>
  );
}

export function TerritoryFallback2D({ visible }: { visible: Record<LandscapeLayer['id'], boolean> }) {
  return (
    <svg viewBox="0 0 680 400" className="stage-3d-root" role="img" aria-label="Diagrama 2D por capas de entorno ficticio">
      <rect width="680" height="400" fill="#070D16" />
      {visible.environment && (
        <g stroke="#253b50" strokeWidth="1" fill="none">
          <rect x="60" y="50" width="560" height="300" strokeDasharray="4 6" />
          <line x1="60" y1="200" x2="620" y2="200" />
        </g>
      )}
      {visible.territory && (
        <path d="M80 300 L210 210 L350 245 L490 170 L600 280 L600 325 L80 325 Z" fill="#142436" stroke="#326D93" strokeWidth="1.5" />
      )}
      {visible.civilInfra && (
        <g fill="#326D93" stroke="#A5B9CA" strokeWidth="1">
          <rect x="200" y="218" width="44" height="32" />
          <rect x="330" y="232" width="52" height="24" />
          <rect x="465" y="182" width="38" height="44" />
        </g>
      )}
      {visible.abstractInfo && (
        <g fill="none" stroke="#83B8D8" strokeWidth="1.4">
          <path d="M222 218 L222 120 L356 120 L356 232" />
          <path d="M356 120 L484 120 L484 182" />
          <circle cx="222" cy="120" r="5" fill="#83B8D8" />
          <circle cx="356" cy="120" r="5" fill="#83B8D8" />
          <circle cx="484" cy="120" r="5" fill="#83B8D8" />
        </g>
      )}
    </svg>
  );
}

export function OsrfSculptureFallback2D({ selectedIndex }: { selectedIndex: number }) {
  const labels = ['Matemáticas', 'Información', 'IA', 'Patrones', 'Visualización', 'Investigación'];
  return (
    <svg viewBox="0 0 640 380" className="stage-3d-root" role="img" aria-label="Esquema 2D de metáfora visual OSRF">
      <rect width="640" height="380" fill="#070D16" />
      <g transform="translate(320 190)">
        {Array.from({ length: 14 }, (_, i) => (
          <ellipse
            key={i}
            rx={62 + i * 5}
            ry={32 + i * 2}
            fill="none"
            stroke="#326D93"
            strokeOpacity={0.3 + i * 0.04}
            transform={`rotate(${i * 12})`}
          />
        ))}
        {labels.map((label, i) => {
          const ang = (i / labels.length) * Math.PI * 2 - Math.PI / 2;
          const x = Math.cos(ang) * 145;
          const y = Math.sin(ang) * 112;
          const active = i === selectedIndex;
          return (
            <g key={label} transform={`translate(${x} ${y})`}>
              <circle r={active ? 10 : 6} fill={active ? '#83B8D8' : '#142436'} stroke="#83B8D8" />
              <text y="22" textAnchor="middle" fill={active ? '#F1F5F9' : '#A5B9CA'} fontSize="11" fontFamily="IBM Plex Mono, monospace">
                {label}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function CampusFallback2D({ wireframe = false }: { wireframe?: boolean }) {
  return (
    <svg viewBox="0 0 640 380" className="stage-3d-root" role="img" aria-label="Maqueta arquitectónica ficticia en 2D">
      <rect width="640" height="380" fill="#0B1624" />
      <path d="M90 250 L320 140 L550 240 L320 350 Z" fill={wireframe ? 'none' : '#142436'} stroke="#326D93" strokeWidth="1.5" />
      <path d="M180 215 L310 155 L440 205 L310 268 Z" fill={wireframe ? 'none' : '#26445C'} stroke="#83B8D8" strokeWidth="1.4" />
      <path d="M180 215 L310 268 V188 L180 135 Z" fill={wireframe ? 'none' : '#1D3549'} stroke="#83B8D8" strokeWidth="1.4" />
      <path d="M310 268 L440 205 V125 L310 188 Z" fill={wireframe ? 'none' : '#326D93'} stroke="#A5B9CA" strokeWidth="1.4" />
      <path d="M180 135 L310 75 L440 125 L310 188 Z" fill={wireframe ? 'none' : '#83B8D8'} fillOpacity="0.28" stroke="#F1F5F9" strokeWidth="1.3" />
    </svg>
  );
}

export function Building4DFallback2D({ viewMode, timeStep }: { viewMode: string; timeStep: number }) {
  const offset = viewMode === 'levels' || viewMode === 'layers' ? 22 : 0;
  return (
    <svg viewBox="0 0 640 380" className="stage-3d-root" role="img" aria-label={`Esquema 2D del edificio civil ficticio en modo ${viewMode} y tiempo T${timeStep}`}>
      <rect width="640" height="380" fill="#070D16" />
      {[0, 1, 2].map((lvl) => (
        <g key={lvl} transform={`translate(190 ${250 - lvl * (42 + offset)})`}>
          <rect width="260" height="30" fill="#142436" stroke="#83B8D8" strokeWidth="1.3" />
          <text x="12" y="20" fill="#F1F5F9" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            Nivel 0{lvl + 1} · T{timeStep}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function TechCenterFallback2D() {
  return (
    <svg viewBox="0 0 640 360" className="stage-3d-root" role="img" aria-label="Plano 2D de estaciones del Technology Center">
      <rect width="640" height="360" fill="#070D16" />
      <circle cx="320" cy="180" r="115" fill="none" stroke="#253B50" strokeDasharray="5 5" />
      {[
        [170, 110, 'SHIELD'],
        [470, 110, 'INTELLIGENCE'],
        [170, 250, 'SIMULATION LAB'],
        [470, 250, 'RESEARCH CENTER'],
      ].map(([x, y, label]) => (
        <g key={String(label)} transform={`translate(${x} ${y})`}>
          <rect x="-72" y="-22" width="144" height="44" fill="#142436" stroke="#83B8D8" />
          <text textAnchor="middle" y="5" fill="#F1F5F9" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}
