import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { stages, pressOut, IMG } from '../data.js';
import { gsap, ScrollTrigger, prefersReduced } from '../lib/motion.js';

/*
  Scroll-driven process line for /manufacturing.
  Desktop (>=1024 wide, >=640 tall): the section pins and scrubs; a material flow travels along an SVG path
  through 7 stage icons, the active stage animates, its photo wipes in and the counter/progress follow.
  Phones/tablets: a vertical timeline whose rail draws on scroll. Reduced motion: static, everything shown.
  Motion uses transforms and opacity only (plus stroke-dashoffset for the path draw and clip-path for the photo wipe).
*/

const N = stages.length;
const VB_W = 1400;
const VB_H = 280;
const PTS = stages.map((_, i) => [100 + i * 200, i % 2 ? 168 : 96]);

function buildPath() {
  // smooth curve through the node points (Catmull-Rom -> cubic Bézier), entering/leaving at the edges
  const p = [[-20, 132], ...PTS, [VB_W + 20, 132]];
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] || p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}
const PATH_D = buildPath();
const pad = (n) => String(n).padStart(2, '0');

function useMedia(query) {
  const [ok, setOk] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setOk(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return ok;
}

/** Stage icon art, drawn around (0,0) in a ~100-unit box. Animated parts carry pl-* classes. */
export function StageIcon({ kind, out = 'pellets' }) {
  const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (kind) {
    case 'collect':
      return (
        <g {...S}>
          <g className="pl-bob"><path d="M-26 16 Q-8 -20 6 -6 Q16 -18 26 16 Z" className="pl-fillm" /><path d="M-12 2l6-8M2 0l5-9M12 6l6-6" /></g>
          <path d="M-30 18h60" />
        </g>
      );
    case 'dry':
      return (
        <g {...S}>
          <g className="pl-spin"><circle r="20" /><path d="M0 -20V20M-20 0H20M-14 -14L14 14M14 -14L-14 14" strokeWidth="2.2" /><circle r="5" className="pl-fillm" /></g>
          <g className="pl-heat"><path d="M-12 30q3 -4 0 -8M0 32q3 -4 0 -8M12 30q3 -4 0 -8" strokeWidth="2.4" /></g>
        </g>
      );
    case 'crush':
      return (
        <g {...S}>
          <g className="pl-shake"><path d="M-22 -24h44l-6 26h-32z" /><path d="M-14 -8l5 6 5 -6 5 6 5 -6 5 6" strokeWidth="2.4" /></g>
          <g className="pl-grains" stroke="none"><circle cx="-6" cy="12" r="2.6" /><circle cx="3" cy="16" r="2.2" /><circle cx="10" cy="11" r="2.4" /><circle cx="-1" cy="22" r="2" /></g>
          <path d="M-24 28h48" />
        </g>
      );
    case 'press':
      return (
        <g {...S}>
          <path d="M-28 -28h40M-28 -28v22M12 -28v22" />
          <g className="pl-stamp"><rect x="-21" y="-24" width="26" height="12" rx="2" className="pl-fillm" /><path d="M-8 -30v6" /></g>
          <path d="M-30 4h44" />
          <g className="pl-out" stroke="none">
            {out === 'pellets'
              ? [0, 1, 2].map((i) => <rect key={i} x={-24 + i * 12} y="8" width="8" height="4.5" rx="2.2" />)
              : <><rect x="-26" y="7" width="26" height="12" rx="5" /><circle cx="-13" cy="13" r="2.4" className="pl-hole" /></>}
          </g>
          <path d="M-30 24h60" strokeDasharray="6 5" className="pl-beltline" />
        </g>
      );
    case 'cool':
      return (
        <g {...S}>
          <rect x="-24" y="2" width="48" height="16" rx="7" className="pl-fillm" />
          <g className="pl-steam"><path d="M-12 -6q4 -6 0 -12M0 -4q4 -6 0 -12M12 -6q4 -6 0 -12" strokeWidth="2.4" /></g>
          <g transform="translate(22 -22)"><g className="pl-spin pl-slow"><path d="M0 -8V8M-7 -4L7 4M7 -4L-7 4" strokeWidth="2" /></g></g>
          <path d="M-30 26h60" />
        </g>
      );
    case 'pack':
      return (
        <g {...S}>
          <g className="pl-belt"><rect x="-34" y="-10" width="18" height="16" rx="2" className="pl-fillm" /><rect x="-8" y="-10" width="18" height="16" rx="2" className="pl-fillm" /><rect x="18" y="-10" width="18" height="16" rx="2" className="pl-fillm" /></g>
          <path d="M-30 12h60" /><circle cx="-24" cy="20" r="5" /><circle cx="0" cy="20" r="5" /><circle cx="24" cy="20" r="5" />
        </g>
      );
    default:
      return (
        <g {...S}>
          <g className="pl-drive">
            <rect x="-30" y="-14" width="36" height="24" rx="3" className="pl-fillm" />
            <path d="M6 -6h12l8 9v7H6z" />
            <circle cx="-18" cy="14" r="5" /><circle cx="14" cy="14" r="5" />
          </g>
          <g className="pl-road"><path d="M-36 24h14M-10 24h14M16 24h14" strokeWidth="2.4" /></g>
        </g>
      );
  }
}

function stageView(s, kind) {
  if (s.icon !== 'press') return s;
  const o = pressOut[kind];
  return { ...s, img: o.img, alt: o.alt, out: o };
}

function Frame({ list, active, kindKey, className = '' }) {
  // stacked photos: the active one wipes in over the previous with a clip-path
  return (
    <div className={`pl-frame ${className}`}>
      {list.map((s, i) => {
        const m = IMG[s.img];
        return (
          <img
            key={`${i}-${kindKey}`}
            className={`pl-img${i === active ? ' on' : ''}${i < active ? ' past' : ''}`}
            src={m && m.sm < m.w ? `/img/${s.img}-sm.webp` : `/img/${s.img}.webp`}
            srcSet={m && m.sm < m.w ? `/img/${s.img}-sm.webp ${m.sm}w, /img/${s.img}.webp ${m.w}w` : undefined}
            sizes="(min-width: 1024px) 40vw, 100vw"
            alt={i === active ? s.alt : ''}
            aria-hidden={i === active ? undefined : 'true'}
            width={m ? m.w : 1600}
            height={m ? m.h : 900}
            loading="lazy"
            decoding="async"
          />
        );
      })}
      <span className="ph-tag pl-tag">Illustrative image</span>
    </div>
  );
}

function Toggle({ kind, setKind }) {
  return (
    <div className="seg seg-l pl-seg" role="tablist" aria-label="Press output">
      {[['pellets', 'Pellets'], ['briquettes', 'Briquettes']].map(([k, l]) => (
        <button key={k} type="button" role="tab" aria-selected={kind === k} className={kind === k ? 'on' : ''} onClick={() => { setKind(k); requestAnimationFrame(() => ScrollTrigger.refresh()); }}>{l}</button>
      ))}
    </div>
  );
}

function useCount(ref, value) {
  const prev = useRef(value);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const o = { v: prev.current };
    prev.current = value;
    const tw = gsap.to(o, { v: value, duration: 0.5, ease: 'power2.out', onUpdate: () => (el.textContent = pad(Math.round(o.v))) });
    return () => tw.kill();
  }, [value, ref]);
}

/* ---------------- desktop: pinned + scrubbed ---------------- */
function DesktopLine({ kind, setKind }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const numRef = useRef(null);
  const cntRef = useRef(null);
  useCount(numRef, active + 1);
  useCount(cntRef, active + 1);
  const list = stages.map((s) => stageView(s, kind));
  const s = list[active];

  useLayoutEffect(() => {
    const el = root.current;
    const path = el.querySelector('.pl-path-on');
    const len = path.getTotalLength();
    const dots = [...el.querySelectorAll('.pl-dot')];
    const bar = el.querySelector('.pl-bar i');
    path.style.strokeDasharray = `${len}`;
    let target = 0;
    let cur = 0;
    let phase = 0;
    // node positions along the path (fraction of length), so a node lights as the flow reaches it
    const nodeAt = PTS.map(([x]) => {
      let lo = 0; let hi = len;
      for (let k = 0; k < 24; k++) { const mid = (lo + hi) / 2; if (path.getPointAtLength(mid).x < x) lo = mid; else hi = mid; }
      return lo / len;
    });
    const tick = (_, dt) => {
      cur += (target - cur) * Math.min(1, dt / 120);
      const head = 0.02 + cur * 0.98;
      path.style.strokeDashoffset = `${len * (1 - head)}`;
      bar.style.transform = `scaleX(${cur})`;
      phase = (phase + dt * 0.00011) % 1;
      dots.forEach((d, i) => {
        const f = (phase + i / dots.length) % 1;
        const pt = path.getPointAtLength(f * head * len);
        d.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
        d.style.opacity = String(Math.min(1, f * 6) * (0.35 + 0.65 * f));
      });
      let a = 0;
      nodeAt.forEach((n, i) => { if (head >= n - 0.012) a = i; });
      if (a !== activeRef.current) { activeRef.current = a; setActive(a); }
    };
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el, pin: true, start: 'top top', end: () => `+=${Math.round(window.innerHeight * 3.4)}`, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (st) => { target = st.progress; },
      });
    }, el);
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); ctx.revert(); };
  }, []);

  return (
    <div className="pl pl-desk" ref={root}>
      <div className="wrap pl-wrap">
        <div className="pl-ctrl">
          <p className="pl-count"><span>Stage</span> <b ref={cntRef}>01</b> <span>/ {pad(N)}</span></p>
          <span className="pl-bar" aria-hidden="true"><i /></span>
          <Toggle kind={kind} setKind={setKind} />
        </div>
        <div className="pl-map">
          <svg className="pl-svg" viewBox={`0 0 ${VB_W} ${VB_H}`} aria-hidden="true">
            <path d={PATH_D} className="pl-path" />
            <path d={PATH_D} className="pl-path-on" />
            <g className="pl-flow">{Array.from({ length: 16 }, (_, i) => <circle key={i} className="pl-dot" r={i % 3 ? 3.4 : 5} />)}</g>
            {PTS.map(([x, y], i) => (
              <g key={i} className={`pl-node${i === active ? ' on' : ''}${i < active ? ' done' : ''}`} transform={`translate(${x} ${y})`}>
                <circle r="44" className="pl-disc" />
                <circle r="44" className="pl-ring" />
                <g className="pl-icon"><StageIcon kind={stages[i].icon} out={kind} /></g>
              </g>
            ))}
          </svg>
          <ol className="pl-labels">
            {stages.map((st, i) => (
              <li key={st.n} className={`${i === active ? 'on' : ''}${i < active ? ' done' : ''}`} style={{ left: `${(PTS[i][0] / VB_W) * 100}%`, top: `${((PTS[i][1] + 54) / VB_H) * 100}%` }}>
                <span>{st.n}</span> {st.t}
              </li>
            ))}
          </ol>
        </div>
        <div className="pl-detail">
          <Frame list={list} active={active} kindKey={kind} />
          <div className="pl-text" aria-live="polite">
            <p className="pl-num" aria-hidden="true"><b ref={numRef}>01</b><span>/{pad(N)}</span></p>
            <div className="pl-copy" key={`${active}-${kind}`}>
              <span className="tagline">{s.tag}</span>
              <h3>{s.t}{s.out ? <em> · {s.out.t}</em> : null}</h3>
              <p className="pl-d">{s.d}</p>
              <p className="pl-x">{s.out ? s.out.d : s.x}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- phones / tablets / reduced motion: vertical timeline ---------------- */
function VerticalLine({ kind, setKind, still }) {
  const root = useRef(null);
  const [active, setActive] = useState(still ? N - 1 : -1);
  const activeRef = useRef(-1);
  const cntRef = useRef(null);
  useCount(cntRef, Math.max(1, active + 1));
  const list = stages.map((s) => stageView(s, kind));

  useLayoutEffect(() => {
    if (still) return undefined;
    const el = root.current;
    const listEl = el.querySelector('.plv-list');
    const fill = el.querySelector('.plv-fill');
    const bar = el.querySelector('.pl-bar i');
    const dots = [...el.querySelectorAll('.plv-dot')];
    const items = [...el.querySelectorAll('.plv-item')];
    let target = 0; let cur = 0; let phase = 0;
    const tick = (_, dt) => {
      cur += (target - cur) * Math.min(1, dt / 120);
      fill.style.transform = `scaleY(${cur})`;
      bar.style.transform = `scaleX(${cur})`;
      const h = listEl.offsetHeight * cur;
      phase = (phase + dt * 0.00018) % 1;
      dots.forEach((d, i) => {
        const f = (phase + i / dots.length) % 1;
        d.style.transform = `translate3d(0, ${(f * h).toFixed(1)}px, 0)`;
        d.style.opacity = String(cur > 0.01 ? Math.min(1, f * 6) * (0.3 + 0.7 * f) : 0);
      });
    };
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: listEl, start: 'top 62%', end: 'bottom 62%',
        onUpdate: (st) => {
          target = st.progress;
          const line = window.innerHeight * 0.62;
          let a = -1;
          items.forEach((it, i) => { if (it.getBoundingClientRect().top < line) a = i; });
          if (a !== activeRef.current) { activeRef.current = a; setActive(a); }
        },
      });
    }, el);
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); ctx.revert(); };
  }, [still]);

  return (
    <div className={`plv${still ? ' plv-still' : ''}`} ref={root}>
      <div className="plv-top">
        <Toggle kind={kind} setKind={setKind} />
      </div>
      <div className="plv-sticky" aria-hidden="true">
        <p className="pl-count"><span>Stage</span> <b ref={cntRef}>01</b> <span>/ {pad(N)}</span></p>
        <span className="pl-bar"><i /></span>
      </div>
      <ol className="plv-list">
        <span className="plv-rail" aria-hidden="true"><i className="plv-fill" />{!still && Array.from({ length: 10 }, (_, i) => <b key={i} className="plv-dot" />)}</span>
        {list.map((s, i) => (
          <li key={s.n} className={`plv-item${!still && i === active ? ' on' : ''}${i <= active ? ' done' : ''}`}>
            <div className="plv-node" aria-hidden="true">
              <svg viewBox="-50 -50 100 100"><circle r="44" className="pl-disc" /><circle r="44" className="pl-ring" /><g className="pl-icon"><StageIcon kind={s.icon} out={kind} /></g></svg>
            </div>
            <div className="plv-body">
              <p className="plv-n"><b>{s.n}</b> <span className="tagline">{s.tag}</span></p>
              <h3>{s.t}{s.out ? <em> · {s.out.t}</em> : null}</h3>
              <p className="pl-d">{s.d}</p>
              <Frame list={[s]} active={i <= active ? 0 : -1} kindKey={kind} className="plv-frame" />
              <p className="pl-x">{s.out ? s.out.d : s.x}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function ProcessLine() {
  const [kind, setKind] = useState('pellets');
  const reduced = prefersReduced();
  const desk = useMedia('(min-width: 1024px) and (min-height: 640px)');
  useEffect(() => { requestAnimationFrame(() => ScrollTrigger.refresh()); }, [desk]);
  if (desk && !reduced) return <DesktopLine kind={kind} setKind={setKind} />;
  return <VerticalLine kind={kind} setKind={setKind} still={reduced} />;
}
