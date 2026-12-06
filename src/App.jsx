import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { POLES, CASE_STUDIES, WORKFLOW_STEPS } from './data/agencyData';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const COLORS = { communication: 'ff6b4a,ffd2c4', recrutement: '5ce1e6,c9f7f9', evenement: 'ffc247,fff0c9', social: 'b69cff,e3d9ff' };
const SHAPE = { communication: 3, recrutement: 4, evenement: 5, social: 6 };
const STOPS = [['top', 'Prologue'], ['constat', 'Le constat'], ['reponse', 'L’union'], ...POLES.map((p) => ['p-' + p.id, p.shortTitle]), ['realisations', 'Preuves'], ['methode', 'Méthode'], ['fin', 'Finale'], ['contact', 'Contact']];
const POLE0 = 3, LAST = STOPS.length - 1;

function Ch({ id, shape, side = 1, c = '8b5cf6,ff4d8d', dim = 1, wide, accent, hero, children }) {
  return (
    <section id={id} data-ch data-shape={shape} data-side={side} data-c={c} data-dim={dim}
      className={`ch ${side > 0 ? '' : 'R'} ${wide ? 'wide' : ''} ${hero ? 'hero' : ''}`} style={{ '--c': accent }}>
      <div>{children}</div>
    </section>
  );
}
function H({ t: T = 'h2', children }) {
  return <T className="wr">{String(children).split(' ').map((w, i) => <span className="w" key={i}><i style={{ '--i': i }}>{w}&nbsp;</i></span>)}</T>;
}
const rv = (d = 0) => ({ className: 'rv', style: { '--d': `${d}s` } });

export default function App() {
  const canvas = useRef(null), bar = useRef(null), lenis = useRef(null), world = useRef(null), act = useRef(0);
  const [pole, setPole] = useState(null);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState([]);
  const [toast, setToast] = useState(false);
  const [key, setKey] = useState('');

  const go = (id) => { const el = document.getElementById(id); if (!el) return; world.current?.pulse(); lenis.current ? lenis.current.scrollTo(el, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) }) : el.scrollIntoView({ behavior: 'smooth' }); };
  const goContact = (id) => { if (id) setPole(id); go('contact'); };

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) { lenis.current = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 }); }
    let raf = 0; const tick = (t) => { lenis.current?.raf(t); raf = requestAnimationFrame(tick); }; raf = requestAnimationFrame(tick);
    import('./World').then((m) => { world.current = m.startWorld(canvas.current); });
    const onScroll = () => { bar.current.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`; };
    addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('in', e.isIntersecting)), { threshold: 0.2 });
    document.querySelectorAll('.rv, .wr').forEach((el) => io.observe(el));
    const mid = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const i = STOPS.findIndex((s) => s[0] === e.target.id); if (i > -1) { act.current = i; setActive(i); if (i >= POLE0 && i < POLE0 + 4) setSeen((s) => (s.includes(i) ? s : [...s, i])); } } }), { rootMargin: '-45% 0px -45% 0px' });
    STOPS.forEach(([id]) => { const el = document.getElementById(id); el && mid.observe(el); });

    const cur = document.getElementById('cur'), fine = matchMedia('(pointer:fine)').matches;
    let tx = -50, ty = -50, x = tx, y = ty, last = null;
    const loop = () => { x += (tx - x) * 0.18; y += (ty - y) * 0.18; cur.style.transform = `translate(${x}px,${y}px)`; };
    let r2 = 0; const l2 = () => { loop(); r2 = requestAnimationFrame(l2); };
    const move = (e) => {
      tx = e.clientX; ty = e.clientY;
      const t = e.target.closest?.('.btn, .chips a, .case, .rail button'), m = e.target.closest?.('.btn, .chips a');
      cur.classList.toggle('big', !!t);
      if (last && last !== m) last.style.translate = '';
      if (m) { const r = m.getBoundingClientRect(); m.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`; }
      last = m;
      const c = e.target.closest?.('.case');
      if (c) { const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5; c.style.setProperty('--ry', `${px * 10}deg`); c.style.setProperty('--rx', `${-py * 10}deg`); c.querySelector('img').style.translate = `${-px * 22}px ${-py * 16}px`; }
    };
    const leave = (e) => { const c = e.target.closest?.('.case'); if (c) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); } };
    if (fine) { l2(); addEventListener('pointermove', move, { passive: true }); addEventListener('pointerout', leave); }

    const onKey = (e) => {
      const k = e.key, tag = e.target.tagName || '';
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(tag)) return;
      if ((k === ' ' || k === 'Enter') && /BUTTON|A/.test(tag)) return;
      const a = act.current; let to;
      if (['ArrowDown', 'ArrowRight', 'PageDown', 'j'].includes(k) || (k === ' ' && !e.shiftKey)) to = Math.min(LAST, a + 1);
      else if (['ArrowUp', 'ArrowLeft', 'PageUp', 'k'].includes(k) || (k === ' ' && e.shiftKey)) to = Math.max(0, a - 1);
      else if (/^[1-4]$/.test(k)) to = POLE0 + +k - 1;
      else if (k === 'c' || k === 'C') to = LAST;
      else if (k === 'Home') to = 0; else if (k === 'End') to = LAST; else return;
      e.preventDefault(); setKey(k === ' ' ? 'Espace' : k.replace('Arrow', '')); setTimeout(() => setKey(''), 420); go(STOPS[to][0]);
    };
    addEventListener('keydown', onKey);
    return () => { cancelAnimationFrame(raf); cancelAnimationFrame(r2); lenis.current?.destroy(); removeEventListener('pointermove', move); removeEventListener('pointerout', leave); removeEventListener('keydown', onKey); world.current?.stop(); io.disconnect(); mid.disconnect(); removeEventListener('scroll', onScroll); };
  }, []);

  useEffect(() => { if (seen.length === 4) { setToast(true); const t = setTimeout(() => setToast(false), 6500); return () => clearTimeout(t); } }, [seen.length]);

  return (
    <>
      <canvas id="world" ref={canvas} aria-hidden="true" />
      <div id="bar" ref={bar} aria-hidden="true" />
      <div id="cur" aria-hidden="true" />
      <header className="nav">
        <a href="#top" onClick={(e) => { e.preventDefault(); go('top'); }} className="logo">ARCANE<em>Media</em></a>
        <nav>{[['constat', 'Le constat'], ['p-communication', 'Nos pôles'], ['realisations', 'Réalisations'], ['methode', 'Méthode']].map(([id, l]) => <a key={id} href={'#' + id} onClick={(e) => { e.preventDefault(); go(id); }}>{l}</a>)}</nav>
        <button className="btn" onClick={() => goContact()}>Contact</button>
      </header>

      <div className="hud" aria-live="polite">
        <span className="now"><b>{String(active + 1).padStart(2, '0')}</b> / {STOPS.length} — {STOPS[active][1]}</span>
        <div className="keys" aria-hidden="true">
          <span><kbd className={/Down|Up|Espace/.test(key) ? 'hit' : ''}>↑</kbd><kbd className={/Down|Up|Espace/.test(key) ? 'hit' : ''}>↓</kbd> avancer</span>
          <span><kbd className={/^[1-4]$/.test(key) ? 'hit' : ''}>1</kbd>–<kbd>4</kbd> pôles</span>
          <span><kbd className={key === 'c' || key === 'C' ? 'hit' : ''}>C</kbd> contact</span>
        </div>
        <div className="seals" title="Sceaux découverts">
          {POLES.map((p, k) => <i key={p.id} className={seen.includes(POLE0 + k) ? 'got' : ''} style={{ '--s': '#' + COLORS[p.id].split(',')[0] }} />)}
          <b>{seen.length}/4</b>
        </div>
      </div>
      <div className={`toast ${toast ? 'in' : ''}`} role="status"><b>Les quatre sceaux sont réunis.</b> Votre devis est débloqué. <button className="btn" onClick={() => { setToast(false); goContact(); }}>Lancer le projet</button></div>

      <main className="story">
        <Ch id="top" hero shape={0} side={1} c="d4ff3a,f2efe8">
          <p {...rv()} className="rv kick">PROLOGUE · UNE HISTOIRE EN QUATRE ACTES</p>
          <H t="h1">Arcane Media</H>
          <p {...rv(0.1)} className="rv lead">Pour votre image. Pour vos équipes.</p>
          <p {...rv(0.2)}>Une seule équipe créative pour piloter votre communication, attirer vos talents, filmer vos événements et animer vos réseaux sociaux.</p>
          <div {...rv(0.3)} className="rv row"><button className="btn" onClick={() => go('constat')}>Entrer dans le récit</button><button className="btn ghost" onClick={() => goContact('communication')}>Demander un devis</button></div>
          <p {...rv(0.4)} className="rv scrollcue">Scrollez, ou utilisez les flèches : chaque touche réveille la matière.</p>
        </Ch>

        <Ch id="constat" shape={1} side={-1} c="8a8f9c,d5d8e0" accent="#8a8f9c">
          <p {...rv()} className="rv kick">CHAPITRE I · LE CONSTAT</p>
          <H>Jusqu’à 70 % de votre impact se perd…</H>
          <p {...rv(0.1)} className="rv lead">…quand vos quatre métiers avancent chacun de leur côté, sans direction commune.</p>
        </Ch>

        <Ch id="reponse" shape={2} side={1} c="d4ff3a,f2efe8" accent="#d4ff3a">
          <p {...rv()} className="rv kick">CHAPITRE II · LA RÉPONSE</p>
          <H>Un seul studio. Quatre pôles. Une direction.</H>
          <p {...rv(0.1)}>Message, talents, événements, communauté : nous les faisons converger pour que chaque action renforce les autres.</p>
          <div {...rv(0.2)} className="rv chips">{POLES.map((p, k) => <a key={p.id} href={'#p-' + p.id} onClick={(e) => { e.preventDefault(); go('p-' + p.id); }}><kbd>{k + 1}</kbd> {p.shortTitle}</a>)}</div>
        </Ch>

        {POLES.map((p, i) => (
          <Ch key={p.id} id={'p-' + p.id} shape={SHAPE[p.id]} side={i % 2 ? -1 : 1} c={COLORS[p.id]} accent={`#${COLORS[p.id].split(',')[0]}`}>
            <span className="num" aria-hidden="true">{p.number}</span>
            <p {...rv()} className="rv kick">{p.actLabel}</p>
            <H>{p.storyLead}</H>
            <p {...rv(0.1)}><b className="ttl">{p.title}.</b> {p.description}</p>
            <ul {...rv(0.15)} className="rv">{p.highlights.slice(0, 3).map((h) => <li key={h}>{h}</li>)}</ul>
            <div {...rv(0.2)} className="rv stat"><b>{p.stat.value}</b><span>{p.stat.label}</span></div>
            <div {...rv(0.25)} className="rv row"><button className="btn ghost" onClick={() => goContact(p.id)}>Demander un devis</button></div>
          </Ch>
        ))}

        <Ch id="realisations" shape={6} side={1} dim={0.28} c="f2efe8,d4ff3a" wide>
          <p {...rv()} className="rv kick">CHAPITRE III · LES PREUVES</p>
          <H>Ce que ça donne sur le terrain.</H>
          <div className="cases">
            {CASE_STUDIES.map((s, i) => (
              <article key={s.id} {...rv(i * 0.08)} className="rv case">
                <img src={s.image} alt={s.title} loading="lazy" width="900" height="675" />
                <div><p className="kick" style={{ margin: 0 }}>{s.poleLabel} · {s.year}</p><h3>{s.title}</h3><small>{s.metrics.join(' · ')}</small></div>
              </article>
            ))}
          </div>
        </Ch>

        <Ch id="methode" shape={7} side={1} c="5ce1e6,d4ff3a" accent="#5ce1e6">
          <p {...rv()} className="rv kick">CHAPITRE IV · LA MÉTHODE</p>
          <H>Une méthode en quatre temps.</H>
          <ol {...rv(0.1)} className="rv steps">{WORKFLOW_STEPS.map((s) => <li key={s.step}><b>{s.title}</b><span>{s.description}</span></li>)}</ol>
        </Ch>

        <Ch id="fin" shape={8} side={-1} c="d4ff3a,ff6b4a" accent="#d4ff3a">
          <p {...rv()} className="rv kick">FINALE · À VOUS DE JOUER</p>
          <H>Construisons votre prochain temps fort.</H>
          <p {...rv(0.1)}>Réponse sous 24 h ouvrées, avec une proposition structurée et chiffrée.</p>
          <div {...rv(0.2)} className="rv row"><button className="btn" onClick={() => goContact()}>Configurer mon devis</button></div>
        </Ch>
      </main>

      <div data-ch data-shape="8" data-side="0" data-c="8b5cf6,f5b544" data-dim="0" className="paper"><ContactSection preselectedPoleId={pole} /></div>
      <div style={{ position: 'relative', zIndex: 1 }}><Footer /></div>
    </>
  );
}
