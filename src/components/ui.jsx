import { useId, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Photo from './Photo.jsx';
import { pageFx, ScrollTrigger } from '../lib/motion.js';
import { openEnquiry } from '../lib/enquiry.js';
import {
  feedstocks, stats, compareRows, compareBars, compareWhy, compareNote, compareRangeNote, trialLink, steps, products, industries,
  impact, impactNote, pricing, faqs, waLink, has,
} from '../data.js';

export const Arrow = () => (
  <svg className="arr" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

// WhatsApp glyph (same path as the floating button), inline so no icon dependency is needed
export const WaIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" focusable="false" style={{ flex: 'none' }}><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9.9 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.5Z" /></svg>
);

export const Mark = ({ size = 26 }) => (
  <svg className="mark" viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
    <rect width="32" height="32" rx="8" fill="currentColor" opacity="0.14" />
    <path d="M9 23V12M13 23V9M17 23v-8M21 23v-5M25 23v-2.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="23.5" cy="10.5" r="3" fill="var(--amber)" />
  </svg>
);

/** Page wrapper: mounts GSAP effects for everything inside, reverts them on route change. */
export function Page({ children, className = '' }) {
  const ref = useRef(null);
  useLayoutEffect(() => pageFx(ref.current), []);
  return <div ref={ref} className={`page ${className}`}>{children}</div>;
}

export function PageHero({ eyebrow, title, lede, img, alt = '', pos, children, crumbs, short }) {
  return (
    <section className={`hero hero-page${short ? ' hero-short' : ''}${img ? '' : ' hero-plain'}`}>
      {img && <div className="hero-media"><Photo name={img} alt={alt} fill eager reveal={false} pos={pos} sizes="100vw" tag={false} /></div>}
      <div className="hero-shade" aria-hidden="true" />
      <div className="wrap hero-in">
        {crumbs && <nav className="crumbs" aria-label="Breadcrumb" data-fade>{crumbs}</nav>}
        {eyebrow && <p className="eyebrow eyebrow-l" data-fade>{eyebrow}</p>}
        <h1 data-split>{title}</h1>
        {lede && <p className="hero-lede" data-fade>{lede}</p>}
        {children}
      </div>
    </section>
  );
}

export function Head({ eyebrow, title, lede, action, center }) {
  return (
    <div className={`head${center ? ' head-c' : ''}`}>
      <div>
        {eyebrow && <p className="eyebrow" data-fade>{eyebrow}</p>}
        <h2 data-split>{title}</h2>
        {lede && <p className="lede" data-fade>{lede}</p>}
      </div>
      {action && <div className="head-act" data-fade>{action}</div>}
    </div>
  );
}

export function Marquee() {
  const row = (rev) => (
    <div className={`mq-row${rev ? ' rev' : ''}`}>
      <div className="mq-track">
        {[0, 1].map((k) => (
          <span className="mq-set" key={k} aria-hidden={k ? 'true' : undefined}>
            {feedstocks.map((f) => <span key={f} className="mq-item">{f}<i aria-hidden="true">✦</i></span>)}
          </span>
        ))}
      </div>
    </div>
  );
  return <section className="mq" aria-label="Raw materials we press">{row(false)}{row(true)}</section>;
}

const STAT_ICONS = {
  flame: <path d="M12 3c1 3.2 4.5 4.8 4.5 9a4.5 4.5 0 0 1-9 0c0-2 1-3.2 2-4 .2 1.6 1 2.6 2 3 0-3 .5-5.6.5-8z" />,
  drop: <path d="M12 3.5c3 4 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 2.5-6 5.5-10z" />,
  ash: <><path d="M4 18h16" /><path d="M6.5 18c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" /><path d="M9 8.5c0-1.3 1.3-1.6 1.3-3M13.5 9c0-1.3 1.3-1.6 1.3-3" /></>,
  leaf: <><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z" /><path d="M5 19l8-8" /></>,
  boiler: <><rect x="5" y="4" width="14" height="16" rx="2.5" /><path d="M9 16c0-2 1.5-2.6 1.5-4.5 1.6 1 3.5 2.4 3.5 4.5a2.5 2.5 0 0 1-5 0z" /><path d="M8.5 7.5h7" /></>,
  field: <><path d="M3 19h18" /><path d="M7 19v-7M12 19V8M17 19v-6" /><path d="M7 12c-2 0-3-1.5-3-3 2 0 3 1.5 3 3zM12 8c2 0 3-1.5 3-3-2 0-3 1.5-3 3zM17 13c2 0 3-1.5 3-3-2 0-3 1.5-3 3z" /></>,
  cloud: <><path d="M7 17a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.6 1.5A3.3 3.3 0 0 1 17 17z" /><path d="M5 20.5l14-14" /></>,
};

/** Stat cards: icon, count-up number, unit, label and an amber accent line, revealed in a stagger.
 *  Items with a `value` field are optional-figure cards: a real value renders the number style (value + unit + metric);
 *  a missing / 'TBC' value renders the text style (bold title + text); with neither, the card is not rendered. */
const statMode = (s) => {
  if (s.value === undefined) return has(s.display) ? 'num' : null;
  if (has(s.value)) return 'num';
  return has(s.title) ? 'text' : null;
};
export function Stats({ items = stats, dark }) {
  const list = items.map((s) => [s, statMode(s)]).filter(([, m]) => m);
  if (!list.length) return null;
  return (
    <ul className={`scards scards-${list.length}${dark ? ' scards-glass' : ''}`} data-stagger>
      {list.map(([s, mode]) => (
        <li key={s.title || s.label} className={`scard${mode === 'text' ? ' scard-text' : ''}`}>
          <span className="scard-line" aria-hidden="true" />
          <span className="scard-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{STAT_ICONS[s.icon] || STAT_ICONS.leaf}</svg>
          </span>
          {mode === 'num' ? (
            <span className="scard-v">
              <b className="scard-n" data-count={s.to} data-from={s.from} data-pre={s.pre}>{s.value !== undefined ? s.value : s.display}</b>
              {has(s.unit) && <span className="scard-u">{s.unit}</span>}
            </span>
          ) : (
            <span className="scard-v"><b className="scard-h">{s.title}</b></span>
          )}
          <span className="scard-l">{mode === 'num' && s.value !== undefined ? (has(s.metric) ? s.metric : s.text) : (s.label || s.text)}</span>
        </li>
      ))}
    </ul>
  );
}

export function Compare({ calc = true }) {
  const [mode, setMode] = useState('briquettes');
  const col = mode === 'briquettes' ? 1 : 2;
  return (
    <div className="cmp">
      <div className="cmp-top" data-fade>
        <div>
          <p className="eyebrow">Fuel comparison</p>
          <h3 className="h3">Biomass fuels vs. fossil coal</h3>
          <p className="mute">A general comparison of briquettes and pellets with typical Indian thermal coal.</p>
        </div>
        <div className="seg" role="tablist" aria-label="Choose fuel">
          {[['briquettes', 'Briquettes'], ['pellets', 'Pellets']].map(([k, l]) => (
            <button key={k} type="button" role="tab" aria-selected={mode === k} className={mode === k ? 'on' : ''} onClick={() => { setMode(k); requestAnimationFrame(() => ScrollTrigger.refresh()); }}>{l}</button>
          ))}
        </div>
      </div>
      {/* ≥560px: the table; below that each row stacks (CSS only, explicit roles keep the table semantics) */}
      <div className="cmp-table cmp-stack" data-fade>
        <table role="table">
          <caption className="sr-only">Biomass {mode} compared with Indian thermal coal. {compareRangeNote}</caption>
          <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Parameter</th><th scope="col" role="columnheader" className="hl">Biomass {mode}</th><th scope="col" role="columnheader">Indian thermal coal</th></tr></thead>
          <tbody role="rowgroup">
            {compareRows.filter((r) => has(r[col])).map((r) => (
              <tr key={r[0]} role="row"><th scope="row" role="rowheader">{r[0]}</th><td role="cell" className="hl" key={mode} data-label={`Biomass ${mode}`}>{r[col]}</td><td role="cell" data-label="Indian thermal coal">{r[3]}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note cmp-range" data-fade>{compareRangeNote}</p>
      {compareBars.length > 0 && <div className="bars" data-fade>
        <p className="bars-t">Quick visual: ash &amp; calorific value</p>
        <p className="bars-key"><span className="k k-coal">Indian thermal coal</span><span className="k k-bio">Biomass briquettes / pellets</span></p>
        {compareBars.map((b) => (
          <div className="bar-grp" key={b.k}>
            <p className="bar-k">{b.k}</p>
            {[['coal', b.coal], ['bio', b.bio]].map(([k, v]) => (
              <div className={`bar bar-${k}`} key={k}>
                <span className="bar-track"><i data-bar style={{ width: `${(v[2] / b.max) * 100}%` }}><em style={{ left: `${(v[1] / v[2]) * 100}%` }} /></i></span>
                <b>{v[0]}</b>
              </div>
            ))}
          </div>
        ))}
      </div>}
      <ul className="why3" data-stagger>
        {compareWhy.map((c) => (
          <li key={c.t}>
            <h4>{c.t}</h4>
            <ul className="why3-pts">{c.points.filter(has).map((x) => <li key={x}>{x}</li>)}</ul>
            {c.example && <div className="why3-ex"><p className="why3-ex-l">{c.example.label}</p>{c.example.lines.map((x) => <p key={x}>{x}</p>)}</div>}
          </li>
        ))}
      </ul>
      {calc && <CostCalc />}
      <p className="note">{compareNote}</p>
      <div className="cmp-act" data-fade><Link to={trialLink} className="btn btn-amber">Request trial load <Arrow /></Link></div>
    </div>
  );
}

// ---------- "Fuel cost per unit of heat": client-side only, no dependencies.
// ₹ per tonne ÷ kcal per kg = ₹ per 1,000 kcal (₹/t = ₹ per 1,000 kg). Empty, zero or invalid input shows "—", never NaN.
export const parseNum = (v) => {
  const t = String(v == null ? '' : v).replace(/[,₹\s]/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) && n > 0 ? n : NaN; // null = empty, NaN = invalid / zero
};
export const per1000kcal = (pricePerTonne, gcvKcalKg) => {
  const p = parseNum(pricePerTonne), g = parseNum(gcvKcalKg);
  return p > 0 && g > 0 ? p / g : null;
};
export const pctDiff = (bio, coal) => (bio > 0 && coal > 0 ? ((bio - coal) / coal) * 100 : null);
const rupees = (n) => (n == null ? '—' : `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);

export function CostCalc() {
  const uid = useId().replace(/:/g, '');
  const [v, setV] = useState({ bp: '', bg: '4000', cp: '', cg: '' });
  const fields = [
    ['bp', 'Biomass price (₹ per tonne)', 'e.g. 8000'],
    ['bg', 'Biomass GCV (kcal/kg)', 'e.g. 4000'],
    ['cp', 'Coal price (₹ per tonne)', 'e.g. 10000'],
    ['cg', 'Coal GCV (kcal/kg)', 'e.g. 4500'],
  ];
  const bio = per1000kcal(v.bp, v.bg);
  const coal = per1000kcal(v.cp, v.cg);
  const d = pctDiff(bio, coal);
  const diffText = d == null ? 'Fill in all four fields to compare.'
    : Math.abs(d) < 0.5 ? 'About the same cost per unit of heat at these inputs.'
      : `Biomass is ${Math.abs(d).toFixed(1)}% ${d < 0 ? 'lower' : 'higher'} than coal per unit of heat at these inputs.`;
  return (
    <div className="card calc" data-fade>
      <h4 className="h4" id={`${uid}-t`}>Fuel cost per unit of heat</h4>
      <p className="mute">Enter your prices and the GCV of each fuel. The result is the fuel cost per 1,000 kcal.</p>
      <div className="calc-grid" role="group" aria-labelledby={`${uid}-t`}>
        {fields.map(([k, l, ph]) => {
          const bad = Number.isNaN(parseNum(v[k]));
          return (
            <label className="f" key={k} htmlFor={`${uid}-${k}`}>
              <span>{l}</span>
              <input id={`${uid}-${k}`} type="text" inputMode="decimal" autoComplete="off" value={v[k]} placeholder={ph}
                aria-invalid={bad} aria-describedby={bad ? `${uid}-${k}-e` : undefined}
                onChange={(e) => setV({ ...v, [k]: e.target.value })} />
              {bad && <span className="f-err" id={`${uid}-${k}-e`}>Enter a number above 0.</span>}
            </label>
          );
        })}
      </div>
      <dl className="calc-out" aria-live="polite">
        <div><dt>Biomass</dt><dd data-calc="bio">{rupees(bio)}{bio != null && <small> per 1,000 kcal</small>}</dd></div>
        <div><dt>Coal</dt><dd data-calc="coal">{rupees(coal)}{coal != null && <small> per 1,000 kcal</small>}</dd></div>
        <div className="calc-diff"><dt>Difference</dt><dd data-calc="diff">{diffText}</dd></div>
      </dl>
      <p className="note">For comparison only. Not a quote.</p>
    </div>
  );
}

export function ProcessScroller({ items = steps, cta = true }) {
  return (
    <section className="sec process" data-hpin id="process">
      <div className="wrap process-head">
        <Head eyebrow="The process" title={<>From field waste to <em>white coal.</em></>} action={cta && <Link to="/manufacturing" className="btn btn-line">Full 7-stage process <Arrow /></Link>} />
      </div>
      <div className="hp-view">
        <ol className="hp-track wrap">
          {items.map((s) => (
            <li className="hp-step" key={s.n}>
              <Photo name={s.img} alt={s.alt} ratio="4 / 3" sizes="(min-width: 1024px) 34vw, 100vw" />
              <div className="hp-txt">
                <span className="hp-n">{s.n}</span>
                <span className="tagline">{s.tag}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="wrap"><span className="hp-progress" aria-hidden="true"><i /></span></div>
    </section>
  );
}

export function ProductCards({ list = products, h = 'h3' }) {
  const H = h;
  return (
    <ul className="pcards" data-stagger>
      {list.map((p) => (
        <li className="pcard" key={p.slug}>
          <Link to={`/products/${p.slug}`} className="pcard-img" aria-label={`${p.name} — specifications`} tabIndex={-1}>
            <Photo name={p.heroImage.img} alt={p.heroImage.alt} tag={p.heroImage.tag} ratio="4 / 3" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
          </Link>
          <div className="pcard-b">
            <H className="pcard-t"><Link to={`/products/${p.slug}`}>{p.name}</Link></H>
            <p className="mute">{p.d}</p>
            <dl className="pcard-spec">{has(p.rawMaterial) && <div><dt>Raw material</dt><dd>{p.rawMaterial}</dd></div>}{has(p.best) && <div><dt>Best for</dt><dd>{p.best}</dd></div>}</dl>
            {has(p.sizes) && <p className="chips">{p.sizes.filter(has).map((s) => <span key={s}>{s}</span>)}</p>}
            <div className="pcard-act">
              <Link to={`/products/${p.slug}`} className="link">Details &amp; specs <Arrow /></Link>
              <button type="button" className="btn btn-sm btn-forest" onClick={(e) => openEnquiry(p.name, e.currentTarget)} aria-haspopup="dialog" aria-label={`Enquire about ${p.name}`}>Enquire</button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function IndustryList() {
  return (
    <ol className="ilist" data-stagger>
      {industries.map((it, i) => (
        <li key={it.id}>
          <Link to={`/industries#${it.id}`}>
            <span className="ilist-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="ilist-t">{it.t}</span>
            <span className="ilist-s">{it.s}</span>
            <Arrow />
          </Link>
        </li>
      ))}
    </ol>
  );
}

export function ImpactBand({ cta = true }) {
  return (
    <section className="impact">
      <div className="impact-media"><Photo name="field" alt="Green paddy fields at sunrise" fill reveal={false} sizes="100vw" tag="Illustrative image" parallax /></div>
      <div className="impact-shade" aria-hidden="true" />
      <div className="wrap impact-in">
        <p className="eyebrow eyebrow-l" data-fade>Sustainability</p>
        <h2 data-split>Less smoke over the fields. <em>Less coal in the boiler.</em></h2>
        <p className="lede lede-l" data-fade>Briquettes give crop and wood residue a use as industrial fuel, instead of being left to rot or burnt in the open, and give farmers and mills an income from it.</p>
        <Stats items={impact} dark />
        <p className="note note-l impact-note" data-fade>{impactNote}</p>
        {cta && <Link to="/sustainability" className="btn btn-amber" data-fade>Our sustainability approach <Arrow /></Link>}
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <div className="pricing">
      <div>
        <p className="eyebrow" data-fade>Pricing &amp; trust</p>
        <h2 data-split>Price on request. <em>Trial first.</em></h2>
        <p className="lede" data-fade>Prices are quoted per tonne in INR (₹), based on grade, size, monthly volume, packing (bags or loose) and delivery distance. Start with a trial load, check it on your own boiler, then decide.</p>
        <Link to="/contact" className="btn btn-amber" data-fade>Request a quote <Arrow /></Link>
      </div>
      <ul className="price-list" data-stagger>
        {pricing.filter(([, d]) => has(d)).map(([t, d], i) => <li key={t}><span className="price-n">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><span>{d}</span></li>)}
      </ul>
    </div>
  );
}

export function FaqList({ items = faqs }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list" data-stagger>
      {items.map(([q, a], i) => (
        <div className={`qa${open === i ? ' open' : ''}`} key={q}>
          <h3>
            <button type="button" aria-expanded={open === i} aria-controls={`qa-${i}`} id={`qb-${i}`} onClick={() => { setOpen(open === i ? -1 : i); setTimeout(() => ScrollTrigger.refresh(), 450); }}>
              <span>{q}</span><i className="qa-ic" aria-hidden="true" />
            </button>
          </h3>
          <div className="qa-a" id={`qa-${i}`} role="region" aria-labelledby={`qb-${i}`}><div><p>{a}</p></div></div>
        </div>
      ))}
    </div>
  );
}

export function WaButton({ text, children = 'Chat on WhatsApp', className = 'btn btn-line' }) {
  return <a className={className} href={waLink(text)} target="_blank" rel="noopener noreferrer">{children} ↗</a>;
}
