import { useState } from 'react';
import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import { Page, PageHero, Head, Arrow } from '../components/ui.jsx';
import { industries, industryKinds, shareDetails } from '../data.js';
import { ScrollTrigger, gsap, prefersReduced } from '../lib/motion.js';
import { CtaBand } from './About.jsx';

export default function Industries() {
  const [kind, setKind] = useState('all');
  const [open, setOpen] = useState(null);
  const list = industries.filter((i) => kind === 'all' || i.kind === kind);
  const pick = (k) => {
    setKind(k);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (!prefersReduced()) gsap.fromTo('.icards > li', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.05, ease: 'power3.out' });
    });
  };
  return (
    <Page>
      <PageHero img="flame" alt="Biomass briquettes burning inside a boiler furnace" eyebrow="Industries we supply" title={<>Fuel for industries that <em>run on heat.</em></>} lede="Boilers, brick kilns, foundries, food processing, textile and dairy plants. Biomass can replace or reduce coal wherever a suitable boiler, kiln or furnace makes heat or steam.">
        <div className="hero-act" data-fade><Link to="/contact" className="btn btn-amber">Get a Quote <Arrow /></Link><a href="#share" className="btn btn-glass">Check boiler fit</a></div>
      </PageHero>

      <section className="sec">
        <div className="wrap">
          <p className="eyebrow" data-fade>How our fuel works for you</p>
          <ol className="flow" data-stagger>
            {['Our fuel', 'Boiler or kiln', 'Steam or heat', 'Your process'].map((s, i) => <li key={s}><span>{String(i + 1).padStart(2, '0')}</span>{s}</li>)}
          </ol>

          <div className="filters" role="group" aria-label="Filter industries" data-fade>
            {industryKinds.map(([k, l]) => <button key={k} type="button" className={kind === k ? 'on' : ''} aria-pressed={kind === k} onClick={() => pick(k)}>{l}</button>)}
          </div>
          <ul className="icards">
            {list.map((it) => (
              <li key={it.id} id={it.id} className="icard">
                <Photo name={it.img} alt={`Biomass fuel for ${it.t.toLowerCase()}: ${it.s.toLowerCase()}`} ratio="16 / 10" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                <div className="icard-b">
                  <h2 className="h4">{it.t}</h2>
                  <p className="mute">{it.d}</p>
                  <p className="chips">{it.tags.map((t) => <span key={t}>{t}</span>)}</p>
                  <p className="icard-fuel"><span>Suggested fuel</span>{it.fuel}</p>
                  <div className={`icard-chk${open === it.id ? ' open' : ''}`}>
                    <button type="button" aria-expanded={open === it.id} onClick={() => { setOpen(open === it.id ? null : it.id); setTimeout(() => ScrollTrigger.refresh(), 400); }}>Check first <i aria-hidden="true">+</i></button>
                    <div className="icard-chk-a"><div><p>{it.check}</p></div></div>
                  </div>
                  <Link to={`/contact?industry=${encodeURIComponent(it.t)}`} className="link">Ask about this industry <Arrow /></Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec-sand" id="share">
        <div className="wrap split">
          <div>
            <Head eyebrow="What to share with us" title={<>Help us suggest <em>the right fuel.</em></>} />
            <ol className="steps4" data-stagger>{['Share details', 'Fuel suggestion', 'Trial load', 'Regular supply'].map((s, i) => <li key={s}><span>{String(i + 1).padStart(2, '0')}</span>{s}</li>)}</ol>
          </div>
          <div className="card" data-fade>
            <h3 className="h4">Details we need</h3>
            <ul className="ticks">{shareDetails.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
        </div>
      </section>

      <CtaBand eyebrow="Boiler compatibility" title={<>Plan your switch with <em>a trial load.</em></>} cta="Talk to our team" />
    </Page>
  );
}
