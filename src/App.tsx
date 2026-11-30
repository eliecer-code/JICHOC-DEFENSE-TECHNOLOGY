import { useCallback, useEffect, useRef, useState } from 'react';
import { titles, chapterId } from './content';
import { Editorial, sceneKind } from './Editorial';
import { Shield, Intelligence, Lab } from './Demos';

function readScene() {
  const match = /^#(0[1-9]|1[0-2])$/.exec(location.hash);
  return match ? Number(match[1]) - 1 : 0;
}

function Icon({ kind }: { kind: 'menu' | 'left' | 'right' | 'full' }) {
  const path = { menu: 'M4 6h16M4 12h16M4 18h16', left: 'M19 12H5m7-7-7 7 7 7', right: 'M5 12h14m-7-7 7 7-7 7', full: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5' }[kind];
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.55"><path d={path}/></svg>;
}

export function App() {
  const [index, setIndex] = useState(readScene);
  const [motion, setMotion] = useState(false);
  const [systemReduce, setSystemReduce] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [full, setFull] = useState(Boolean(document.fullscreenElement));
  const [notice, setNotice] = useState('');
  const [animate, setAnimate] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [demoReset, setDemoReset] = useState([0, 0, 0]);
  const menu = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const focusNext = useRef(false);
  const scroller = useRef<HTMLElement>(null);
  const reduced = motion || systemReduce;

  const navigate = useCallback((next: number, transition = true) => {
    if (next < 0 || next >= titles.length || next === index) return;
    history.pushState(null, '', `#${chapterId(next)}`);
    focusNext.current = true;
    setAnimate(transition);
    setNotice('');
    setIndex(next);
  }, [index]);

  const toggleFull = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
      setNotice('');
    } catch {
      setNotice('Pantalla completa no disponible. Puedes maximizar la ventana.');
    }
  }, []);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setSystemReduce(preference.matches);
    const syncFull = () => setFull(Boolean(document.fullscreenElement));
    const syncHash = () => {
      focusNext.current = readScene() !== index;
      setAnimate(false);
      setIndex(readScene());
    };
    preference.addEventListener('change', syncMotion);
    document.addEventListener('fullscreenchange', syncFull);
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);
    return () => {
      preference.removeEventListener('change', syncMotion);
      document.removeEventListener('fullscreenchange', syncFull);
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
    };
  }, [index]);

  useEffect(() => {
    scroller.current?.scrollTo(0, 0);
    if (!focusNext.current) return;
    focusNext.current = false;
    document.getElementById(`chapter-title-${chapterId(index)}`)?.focus({ preventScroll: true });
  }, [index]);

  useEffect(() => {
    function key(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat || event.altKey || event.metaKey || event.ctrlKey || menu.current?.open) return;
      if (event.target instanceof Element && event.target.closest('input, select, textarea, [contenteditable], [role="slider"], [role="tablist"]')) return;
      const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: 11 }[event.key];
      if (next !== undefined) { event.preventDefault(); navigate(next, false); }
      if (event.key.toLowerCase() === 'f') void toggleFull();
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [index, navigate, toggleFull]);

  function restart() {
    setEpoch(value => value + 1);
    navigate(0, false);
  }
  const demo = index >= 5 && index <= 7 ? index - 5 : -1;
  return <div className={`deck ${reduced ? 'reduce-motion' : ''}`}>
    <header className="topbar">
      <a className="wordmark" href="#01" onClick={event => { event.preventDefault(); navigate(0, false); }}>JICHOC<span>Technology Center</span></a>
      <span className="top-version">Presentación conceptual <span>V0.1</span></span>
      <button ref={menuButton} onClick={() => menu.current?.showModal()}><Icon kind="menu"/>Capítulos</button>
    </header>
    <main className="stage" ref={scroller} id="presentacion">
      {demo === -1 && <section key={index} className={`scene scene--${sceneKind(index)} ${animate ? 'scene-enter' : ''}`} aria-labelledby={`chapter-title-${chapterId(index)}`}>
        <Editorial index={index} navigate={navigate} restart={restart} reduced={reduced}/>
      </section>}
      {Array.from({ length: 3 }, (_, slot) => (
        <section key={`${slot}-${epoch}-${demoReset[slot]}`} hidden={demo !== slot}
          className={`scene scene--demo scene--${sceneKind(slot + 5)} ${demo === slot && animate ? 'scene-enter' : ''}`} aria-label={titles[slot + 5]}>
          {slot === 0 ? <Shield active={demo === 0} reduced={reduced}/> : slot === 1 ? <Intelligence/> : <Lab/>}
        </section>
      ))}
    </main>
    <footer className="controls">
      <div className="progress" aria-label={`Capítulo ${index + 1} de ${titles.length}`}><span>{chapterId(index)} <b>/</b> {titles.length}</span><progress aria-label="Progreso de capítulos" value={index + 1} max={titles.length}/></div>
      <div className="utilities">
        {demo !== -1 && <button onClick={() => setDemoReset(values => values.map((value, slot) => slot === demo ? value + 1 : value))}>Reiniciar demostración</button>}
        <button aria-pressed={reduced} onClick={() => setMotion(value => !value)} disabled={systemReduce} title={systemReduce ? 'Activado por el sistema' : undefined}>Movimiento reducido</button>
        <button onClick={toggleFull} aria-label={full ? 'Salir de pantalla completa' : 'Pantalla completa'} title={full ? 'Salir de pantalla completa' : 'Pantalla completa'}><Icon kind="full"/></button>
      </div>
      <div className="arrows">
        <button onClick={() => navigate(index - 1)} disabled={index === 0} aria-label="Anterior"><Icon kind="left"/></button>
        <button onClick={() => navigate(index + 1)} disabled={index === titles.length - 1} aria-label="Siguiente"><Icon kind="right"/></button>
      </div>
    </footer>
    <p className="notice" role="status">{notice}</p>
    <dialog ref={menu} className="chapter-menu" aria-labelledby="menu-title" onClose={() => {
      if (!focusNext.current && document.activeElement === document.body) menuButton.current?.focus();
    }}>
      <div className="menu-head"><h2 id="menu-title">Capítulos</h2><button autoFocus onClick={() => menu.current?.close()}>Cerrar</button></div>
      <ol>{titles.map((title, position) => <li key={title}><a href={`#${chapterId(position)}`} aria-current={position === index ? 'step' : undefined} onClick={event => {
        event.preventDefault(); menu.current?.close(); navigate(position, false);
      }}><span>{chapterId(position)}</span>{title}</a></li>)}</ol>
      <button onClick={() => { menu.current?.close(); restart(); }}>Reiniciar presentación</button>
    </dialog>
  </div>;
}
