import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import { Page, PageHero, Head, Arrow } from '../components/ui.jsx';
import { stages, machine } from '../data.js';
import { prefersReduced } from '../lib/motion.js';

function Machine() {
  const [kind, setKind] = useState('pellets');
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(() => prefersReduced());
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setStep((s) => (s + 1) % 3), 2600);
    return () => clearInterval(t);
  }, [paused]);
  const list = machine[kind];
  return (
    <div className={`mach mach-${kind} s${step}${paused ? ' paused' : ''}`}>
      <div className="mach-ctrl" data-fade>
        <div className="seg" role="tablist" aria-label="Machine type">
          {[['pellets', 'Pellets'], ['briquettes', 'Briquettes']].map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={kind === k} className={kind === k ? 'on' : ''} onClick={() => { setKind(k); setStep(0); }}>{l}</button>)}
        </div>
        <button type="button" className="btn btn-sm btn-line" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>{paused ? 'Play' : 'Pause'}</button>
      </div>
      <div className="mach-stage" data-fade aria-hidden="true">
        <svg viewBox="0 0 600 260" className="mach-svg">
          <defs><pattern id="grain" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.6" fill="#c89a4b" /><circle cx="8" cy="7" r="1.2" fill="#a77b35" /></pattern></defs>
          <path className="m-hopper" d="M70 30h120l-38 70h-44z" />
          <rect className="m-grain" x="92" y="40" width="76" height="40" fill="url(#grain)" />
          <g className="m-fall">{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={124 + (i % 2) * 8} cy={100} r="3" style={{ '--d': `${i * 0.18}s` }} />)}</g>
          <rect className="m-body" x="80" y="120" width="300" height="80" rx="14" />
          {kind === 'pellets' ? (
            <g className="m-die"><circle cx="300" cy="160" r="34" /><circle className="m-roll" cx="290" cy="152" r="10" /><circle className="m-roll r2" cx="310" cy="168" r="10" /></g>
          ) : (
            <g className="m-ram"><rect className="m-piston" x="110" y="146" width="120" height="28" rx="6" /><rect x="300" y="142" width="80" height="36" rx="4" className="m-diebox" /></g>
          )}
          <path className="m-belt" d="M380 205h190" />
          <g className="m-out">
            {kind === 'pellets'
              ? [0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={392 + i * 28} y="190" width="16" height="7" rx="3.5" style={{ '--d': `${i * 0.3}s` }} />)
              : [0, 1, 2].map((i) => <rect key={i} x={392 + i * 60} y="178" width="48" height="24" rx="6" style={{ '--d': `${i * 0.6}s` }} />)}
          </g>
          <text x="130" y="22" className="m-lbl">01</text><text x="230" y="112" className="m-lbl">02</text><text x="470" y="236" className="m-lbl">03</text>
        </svg>
      </div>
      <ol className="mach-steps" data-stagger>
        {list.map(([t, d], i) => (
          <li key={t}><button type="button" className={step === i ? 'on' : ''} onClick={() => { setStep(i); setPaused(true); }}><span>{String(i + 1).padStart(2, '0')}</span><b>{t}</b><em>{d}</em></button></li>
        ))}
      </ol>
    </div>
  );
}

export default function Manufacturing() {
  return (
    <Page>
      <PageHero img="press" alt="" eyebrow="Manufacturing" title={<>Seven stages from farm waste <em>to fuel.</em></>} lede="Every log and pellet relies on moisture control, uniform grinding and mechanical pressure — using natural plant lignin with no chemical binders." />

      <section className="sec">
        <div className="wrap">
          <Head eyebrow="How it works" title={<>See how biomass <em>becomes fuel.</em></>} action={<Link to="/contact" className="btn btn-amber">Get a quote <Arrow /></Link>} />
          <Machine />
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap">
          <Head eyebrow="7-stage workflow" title={<>From field waste to <em>white coal.</em></>} />
          <ol className="stages">
            {stages.map((s, i) => (
              <li key={s.n} className={`stage${i % 2 ? ' rev' : ''}`}>
                <Photo name={s.img} alt={s.alt} ratio="16 / 10" parallax sizes="(min-width: 1024px) 50vw, 100vw" />
                <div className="stage-t" data-fade>
                  <span className="stage-n">{s.n}</span>
                  <span className="tagline">{s.tag}</span>
                  <h3>{s.t}</h3>
                  <p className="stage-d">{s.d}</p>
                  <p className="mute">{s.x}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="note">Images marked “Illustrative image” show representative briquetting and logistics setups, not photographs of the RAJ Briquettes plant.</p>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-in">
          <div><p className="eyebrow eyebrow-l" data-fade>Next step</p><h2 data-split>Check quality <em>&amp; trials.</em></h2><p className="lede lede-l" data-fade>See how we watch moisture, ash and calorific value, or book a sample batch for your boiler.</p></div>
          <div className="cta-btns" data-fade><Link to="/quality" className="btn btn-glass">Quality assurance</Link><Link to="/contact" className="btn btn-amber">Request quote <Arrow /></Link></div>
        </div>
      </section>
    </Page>
  );
}
