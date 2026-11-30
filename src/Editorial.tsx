import { useEffect, useRef } from 'react';
import { chapterId, editorial, leads, pending, scientific, titles } from './content';

export function Heading({ index }: { index: number }) {
  return <header className="chapter-heading"><h1 id={`chapter-title-${chapterId(index)}`} tabIndex={-1}>{titles[index]}</h1><p className="scene__lead">{leads[index]}</p></header>;
}

const kinds = ['opening', 'about', 'context', 'research', 'portfolio', 'shield', 'intelligence', 'lab', 'validation', 'roadmap', 'partnership', 'closing'];
export const sceneKind = (index: number) => kinds[index];

function Evidence({ rows, columns }: { rows: [string, string][]; columns?: boolean }) {
  return <ul className={columns ? 'editorial-list' : 'evidence-list'}>{rows.map(([label, value]) => <li key={label}><strong>{label}</strong><p>{value}</p></li>)}</ul>;
}

export function Editorial({ index, navigate, restart, reduced }: { index: number; navigate: (index: number) => void; restart: () => void; reduced: boolean }) {
  const image = useRef<HTMLImageElement>(null);
  const introduction = useRef<Animation | null>(null);
  useEffect(() => () => introduction.current?.cancel(), [reduced]);
  function playOpening() {
    if (!image.current || reduced) return;
    introduction.current?.cancel();
    introduction.current = image.current.animate(
      [{ transform: 'scale(1.045)', opacity: .72 }, { transform: 'none', opacity: 1 }],
      { duration: 1150, easing: 'cubic-bezier(.23,1,.32,1)' },
    );
  }
  if (index === 0 || index === 11) return <>
    <div className="scene__copy">
      <Heading index={index} />
      <p className="edition">{index === 0 ? 'Concept Prototype V0.1' : 'JICHOC CONSULTORÍA S.A.S.'}</p>
      <div className="actions">{index === 0
        ? <><button className="primary" onClick={() => navigate(1)}>Comenzar</button><button onClick={playOpening} disabled={reduced}>Reproducir introducción</button></>
        : <><button className="primary" onClick={() => navigate(4)}>Volver al portafolio</button><button onClick={restart}>Reiniciar presentación</button></>}
      </div>
    </div>
    <figure className="scene__visual hero-image">
      <img ref={image} src="./media/architecture.webp" alt="" onError={event => { event.currentTarget.hidden = true; }}/>
      <figcaption>Estudio arquitectónico ficticio</figcaption>
    </figure>
  </>;
  if (index === 3) return <>
    <div className="scene__copy"><Heading index={index} /><figure className="research-figure">
      <svg viewBox="0 0 520 290" aria-hidden="true">
        <defs><pattern id="sheet-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="currentColor" strokeOpacity=".16"/></pattern></defs>
        <rect width="520" height="290" fill="url(#sheet-grid)"/>
        <g fill="none" stroke="currentColor" transform="translate(264 144)">{Array.from({ length: 25 }, (_, i) => <ellipse key={i} rx={45 + i * 5} ry={42 + i * 1.7} transform={`rotate(${i * 8})`} opacity={0.27 + i * 0.02}/>)}</g>
        <path d="M25 145H495M260 24V268" stroke="currentColor" strokeOpacity=".35" strokeDasharray="4 7"/>
      </svg>
      <figcaption>Geometría artística conceptual · independiente del modelo OSRF</figcaption>
    </figure></div>
    <Evidence rows={scientific.topics.map(topic => [topic, pending])}/>
  </>;
  if (index === 4) return <><Heading index={index}/><div className="portfolio-list">
    {[5, 6].map((target, i) => <a key={target} href={`#${chapterId(target)}`} onClick={event => { event.preventDefault(); navigate(target); }}>
      <span className="portfolio-index">{i === 0 ? '01' : '02'}</span>
      <div><h2>{titles[target]}</h2><p>{i === 0 ? 'Representación de revisión humana en un entorno ficticio.' : 'Exploración documental con respuestas y referencias preparadas.'}</p></div>
      <span aria-hidden="true">↗</span>
    </a>)}
  </div></>;
  return <><div className="scene__copy"><Heading index={index}/></div><div className="scene__body"><Evidence rows={editorial[index] ?? []} columns={index !== 1}/></div></>;
}
