import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Photo from './Photo.jsx';
import { pageFx, ScrollTrigger } from '../lib/motion.js';
import {
  feedstocks, stats, compareRows, compareBars, compareWhy, compareNote, steps, products, industries,
  impact, impactNote, pricing, faqs, waLink,
} from '../data.js';

export const Arrow = () => (
  <svg className="arr" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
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

export function Stats({ items = stats, dark }) {
  return (
    <ul className={`stats stats-${items.length}${dark ? ' on-dark' : ''}`} data-stagger>
      {items.map((s) => (
        <li key={s.label} className="stat">
          <span className="stat-v">
            <b className="stat-n" data-count={s.to} data-from={s.from} data-pre={s.pre}>{s.display}</b>
            <span className="stat-u">{s.unit}</span>
          </span>
          <span className="stat-l">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}

export function Compare() {
  const [mode, setMode] = useState('briquettes');
  const col = mode === 'briquettes' ? 1 : 2;
  return (
    <div className="cmp">
      <div className="cmp-top" data-fade>
        <div>
          <p className="eyebrow">Fuel comparison</p>
          <h3 className="h3">Biomass fuels vs. fossil coal</h3>
          <p className="mute">See how briquettes and pellets compare with typical Indian thermal coal.</p>
        </div>
        <div className="seg" role="tablist" aria-label="Choose fuel">
          {[['briquettes', 'Briquettes'], ['pellets', 'Pellets']].map(([k, l]) => (
            <button key={k} type="button" role="tab" aria-selected={mode === k} className={mode === k ? 'on' : ''} onClick={() => { setMode(k); requestAnimationFrame(() => ScrollTrigger.refresh()); }}>{l}</button>
          ))}
        </div>
      </div>
      <div className="cmp-table" data-fade>
        <table>
          <thead><tr><th scope="col">Parameter</th><th scope="col" className="hl">Biomass {mode}</th><th scope="col">Indian thermal coal</th></tr></thead>
          <tbody>
            {compareRows.map((r) => (
              <tr key={r[0]}><th scope="row">{r[0]}</th><td className="hl" key={mode}>{r[col]}</td><td>{r[3]}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="bars" data-fade>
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
      </div>
      <ul className="why3" data-stagger>
        {compareWhy.map(([t, d]) => <li key={t}><h4>{t}</h4><p>{d}</p></li>)}
      </ul>
      <p className="note">{compareNote}</p>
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
            <Photo name={p.img} alt={p.alt} ratio="4 / 3" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
          </Link>
          <div className="pcard-b">
            <H className="pcard-t"><Link to={`/products/${p.slug}`}>{p.name}</Link></H>
            <p className="mute">{p.d}</p>
            <dl className="pcard-spec"><div><dt>Calorific value</dt><dd>{p.cv}</dd></div><div><dt>Ash</dt><dd>{p.ash}</dd></div></dl>
            <p className="chips">{p.sizes.map((s) => <span key={s}>{s}</span>)}</p>
            <div className="pcard-act">
              <Link to={`/products/${p.slug}`} className="link">Specifications <Arrow /></Link>
              <Link to={`/contact?product=${encodeURIComponent(p.name)}&size=${encodeURIComponent(p.sizes[0])}`} className="btn btn-sm btn-forest">Enquire</Link>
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
      <div className="impact-media"><Photo name="field" alt="" fill reveal={false} sizes="100vw" tag="Illustrative image" parallax /></div>
      <div className="impact-shade" aria-hidden="true" />
      <div className="wrap impact-in">
        <p className="eyebrow eyebrow-l" data-fade>Sustainability</p>
        <h2 data-split>Less smoke over the fields. <em>Less coal in the boiler.</em></h2>
        <p className="lede lede-l" data-fade>Every tonne pressed is crop and wood residue kept from open burning — farm waste turned into industrial fuel and farmer income.</p>
        <Stats items={impact} dark />
        <p className="note note-l">{impactNote}</p>
        {cta && <Link to="/sustainability" className="btn btn-amber" data-fade>Our sustainability approach <Arrow /></Link>}
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <div className="pricing">
      <div>
        <p className="eyebrow" data-fade>Pricing</p>
        <h2 data-split>Price on <em>request.</em></h2>
        <p className="lede" data-fade>Bulk and tonnage based, quoted in INR (₹) per tonne. Your rate depends on grade, size, monthly volume, packing (bags or loose) and delivery distance — contracts get the best rates.</p>
        <Link to="/contact" className="btn btn-amber" data-fade>Request a quote <Arrow /></Link>
      </div>
      <ul className="price-list" data-stagger>
        {pricing.map(([t, d], i) => <li key={t}><span className="price-n">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><span>{d}</span></li>)}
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
