import { lazy, Suspense, useEffect, useState } from 'react';
import { documents, events, queries } from './content';
import { Heading } from './Editorial';

function UnavailableModel({ onUnavailable }: { onUnavailable: () => void }) {
  useEffect(onUnavailable, [onUnavailable]);
  return <Blueprint/>;
}

const Model = lazy(() => import('./Model').catch(() => ({ default: UnavailableModel })));

function Blueprint() {
  return <svg className="blueprint" viewBox="0 0 640 380" role="img" aria-label="Maqueta arquitectónica ficticia en 2D">
    <defs><pattern id="maquette-grid" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="skewY(-20)"><path d="M36 0H0V36" fill="none" stroke="#45647a" strokeOpacity=".45"/></pattern></defs>
    <path d="M0 0H640V380H0z" fill="#14283b"/><path d="M0 0H640V380H0z" fill="url(#maquette-grid)"/>
    <g stroke="#819cad" strokeWidth="1.4" strokeLinejoin="round">
      <path d="m80 246 251-107 240 95-248 107z" fill="#29465a"/>
      <path d="m163 215 162-72 143 56-166 77z" fill="#9ab0ba"/>
      <path d="m163 215 139 61v-91l-139-54z" fill="#627c8d"/>
      <path d="m302 276 166-77v-89l-166 75z" fill="#355367"/>
      <path d="m163 131 167-70 138 49-166 75z" fill="#bacacf"/>
      <path d="m220 230 82 35 78-36v-23l-78 36-82-34z" fill="#233f53"/>
      <path d="m259 124 72-31 72 26-72 32z" fill="#8ba4b1"/>
    </g>
  </svg>;
}

export function Shield({ active, reduced }: { active: boolean; reduced: boolean }) {
  const [selected, select] = useState(0);
  const [reviewed, review] = useState<number[]>([]);
  const [flat, setFlat] = useState(false);
  const [failed, setFailed] = useState(false);
  const event = events[selected];
  return <>
    <Heading index={5}/>
    <p className="demo-note">Demostración conceptual · entorno ficticio · eventos sintéticos</p>
    <div className="demo-grid shield-grid">
      <figure className="model-window">
        {active && !flat && !failed && !reduced ? <Suspense fallback={<Blueprint/>}><Model onUnavailable={() => setFailed(true)}/></Suspense> : <Blueprint/>}
        <figcaption><span>Maqueta arquitectónica ficticia</span>
          <button disabled={failed || reduced} onClick={() => setFlat(value => !value)}>{flat || failed || reduced ? 'Vista 3D' : 'Vista 2D'}</button>
        </figcaption>
      </figure>
      <div className="demo-panel">
        <h2>Registro de actividad</h2>
        <div className="event-list">{events.map((item, index) => <button key={item.title} aria-pressed={selected === index} onClick={() => select(index)}><span>{item.title}</span><span>{reviewed.includes(index) ? 'Revisado' : 'Pendiente'}</span></button>)}</div>
        <div className="event-detail"><h3>{event.title}</h3><p>{event.description}</p><p className="metadata">{event.reference}</p></div>
        <button className="primary" disabled={reviewed.includes(selected)} onClick={() => review([...reviewed, selected])}>{reviewed.includes(selected) ? 'Revisado' : 'Marcar como revisado'}</button>
        <p className="visually-hidden" role="status">{reviewed.includes(selected) ? `${event.title} marcado como revisado` : ''}</p>
      </div>
    </div>
  </>;
}

export function Intelligence() {
  const [selected, select] = useState(0);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [view, setView] = useState<'Consulta' | 'Relaciones' | 'Comparar' | 'Informe'>('Consulta');
  const source = documents[selected];
  const normalize = (value: string) => value.trim().toLocaleLowerCase('es').replace(/[¿?]/g, '');
  const run = (value: string) => {
    const found = queries.findIndex(entry => normalize(entry.question) === normalize(value));
    setQuery(value);
    setResult(found);
    if (found >= 0) select(queries[found].source);
  };
  return <>
    <Heading index={6}/>
    <p className="demo-note">Demostración conceptual · documentos ficticios · respuestas preparadas</p>
    <div className="demo-grid intel-grid">
      <article className="document">
        <div className="document-index" aria-label="Biblioteca ficticia">{documents.map((doc, index) => <button key={doc.id} aria-pressed={selected === index} aria-label={`${doc.id} ${doc.title}`} onClick={() => select(index)}>{doc.id}</button>)}</div>
        <p className="metadata">Documento ficticio · {source.id}</p>
        <h2>{source.title}</h2>
        <blockquote>{source.excerpt}</blockquote>
        <p className="document-note">Extracto preparado para esta demostración</p>
      </article>
      <div className="demo-panel">
        <div className="view-switch" aria-label="Vistas de análisis">{(['Consulta', 'Relaciones', 'Comparar', 'Informe'] as const).map(item => <button key={item} aria-pressed={view === item} onClick={() => setView(item)}>{item === 'Consulta' ? 'Consultas' : item}</button>)}</div>
        {view === 'Consulta' && <>
          <form className="query-form" onSubmit={event => { event.preventDefault(); run(query); }}>
            <label htmlFor="query">Consulta</label><div><input id="query" value={query} onChange={event => setQuery(event.target.value)} placeholder="Escribe o elige una consulta"/><button className="primary" type="submit">Consultar</button></div>
          </form>
          <div className="suggestions">{queries.map(entry => <button key={entry.question} onClick={() => run(entry.question)}>{entry.question}</button>)}</div>
          <div className="answer" aria-live="polite">{result === null ? <p>Elige una consulta preparada para ver su respuesta y fuente.</p> : result < 0 ? <p>Consulta fuera del guion. Elige una consulta preparada.</p> : <>
            <span className="metadata">Respuesta ilustrativa</span><p>{queries[result].answer}</p><button onClick={() => select(queries[result].source)}>Ver fuente {documents[queries[result].source].id}</button>
          </>}</div>
        </>}
        {view === 'Relaciones' && <><h2>Relaciones documentales</h2><p>Vínculos definidos en el guion.</p>
          <svg className="relation-figure" viewBox="0 0 360 120" role="img" aria-label="D02 cita D01. D03 complementa D01.">
            <path d="M90 36l180 24M90 86l180-26" fill="none" stroke="currentColor"/>{[[65, 35, 'D02'], [65, 86, 'D03'], [290, 60, 'D01']].map(([x,y,id]) => <g key={id}><rect x={Number(x)-26} y={Number(y)-14} width="52" height="28" fill="#e0e9ef"/><text x={x} y={Number(y)+5} textAnchor="middle" fill="#17334d">{id}</text></g>)}
          </svg><ul className="detail-list"><li>D02 cita la nota de alcance D01.</li><li>D03 complementa D01 con criterios de registro.</li></ul></>}
        {view === 'Comparar' && <><h2>Comparación de extractos</h2><dl className="detail-list">{documents.map(doc => <div key={doc.id}><dt>{doc.id} · {doc.title}</dt><dd>{doc.relation}</dd></div>)}</dl></>}
        {view === 'Informe' && <><h2>Informe conceptual</h2><dl className="detail-list"><div><dt>Evidencia documental ficticia</dt><dd>D01 delimita el alcance y D03 define campos de registro.</dd></div><div><dt>Hipótesis del guion</dt><dd>Una revisión posterior podría aclarar los supuestos.</dd></div><div><dt>Resultado simulado</dt><dd>Queda una pregunta abierta para revisión. Fuentes ficticias D01–D03.</dd></div></dl></>}
      </div>
    </div>
  </>;
}

export function Lab() {
  const [capacity, setCapacity] = useState(60);
  const [demand, setDemand] = useState(48);
  const balance = capacity - demand;
  return <>
    <Heading index={7}/><p className="demo-note">Ejercicio ilustrativo independiente del modelo OSRF</p>
    <div className="demo-grid lab-grid">
      <figure className="lab-graph">
        <svg viewBox="0 0 520 210" role="img" aria-label={`Capacidad ${capacity}, demanda ${demand}, en unidades arbitrarias`}>
          {[0, 25, 50, 75, 100].map(value => <g key={value}><line x1={90 + value * 4} x2={90 + value * 4} y1="20" y2="163" stroke="#a9bbca" strokeWidth="1"/><text x={90 + value * 4} y="187" textAnchor="middle">{value}</text></g>)}
          <text x="0" y="66">Capacidad</text><rect x="90" y="42" width={capacity * 4} height="37" fill="#2e617b"/>
          <text x="0" y="133">Demanda</text><rect x="90" y="109" width={demand * 4} height="37" fill="#839cad"/>
        </svg><figcaption>Escala ilustrativa · unidades arbitrarias</figcaption>
      </figure>
      <div className="demo-panel lab-controls">
        <label htmlFor="capacity">Capacidad <output>{capacity}</output></label><input id="capacity" aria-label="Capacidad" type="range" min="0" max="100" value={capacity} onChange={event => setCapacity(Number(event.target.value))}/>
        <label htmlFor="demand">Demanda <output>{demand}</output></label><input id="demand" aria-label="Demanda" type="range" min="0" max="100" value={demand} onChange={event => setDemand(Number(event.target.value))}/>
        <p className="lab-balance" aria-live="polite"><strong>{balance > 0 ? '+' : ''}{balance}</strong> {balance < 0 ? 'Déficit' : balance > 0 ? 'Excedente' : 'Equilibrio'}</p>
        <p>Saldo ilustrativo = capacidad − demanda. Ambas variables usan la misma escala de 0 a 100.</p>
      </div>
    </div>
  </>;
}
