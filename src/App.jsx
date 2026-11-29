import { useEffect, useState } from 'react';
import {
  site, nav, feedstocks, stats, compare, steps, products, industries, impact, impactNote, pricing, faqs, credits, waLink,
} from './data.js';
import ContactForm, { Arrow } from './components/ContactForm.jsx';
import { setupSite } from './lib/setup.js';

const small = typeof window !== 'undefined' && window.innerWidth < 992;
const img = (n, sm = small) => `/img/${n}${sm ? '-sm' : ''}.webp`;

// A photo that the WebGL slat renderer redraws. The <img> is the fallback when WebGL is unavailable.
function Slat({ name, alt = '', className = '', flick, gain, pitch, focus, eager }) {
  return (
    <div className={`slat ${className}`} data-slat={img(name)} data-flick={flick} data-gain={gain} data-pitch={pitch} data-focus={focus}>
      <img src={img(name)} srcSet={`${img(name, true)} 800w, ${img(name, false)} 1600w`} sizes="(min-width: 992px) 60vw, 100vw" alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </div>
  );
}

const Logo = () => (
  <a href="#top" className="logo" aria-label="RAJ Briquettes, back to top">
    <span className="logo-mark" aria-hidden="true"><i /><i /><i /><i /><i /></span>
    <b>RAJ</b><span>Briquettes</span>
  </a>
);

export default function App() {
  const [menu, setMenu] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [sizes, setSizes] = useState(() => Object.fromEntries(products.map((p) => [p.id, p.sizes[p.sizes.length - 1]])));

  useEffect(() => setupSite({ closeMenu: () => setMenu(false) }), []);
  useEffect(() => { document.documentElement.classList.toggle('menu-open', menu); }, [menu]);

  const enquire = (p) => {
    window.dispatchEvent(new CustomEvent('raj:enquire', { detail: { product: p.name, size: sizes[p.id] } }));
  };

  return (
    <>
      <div className="pre" aria-hidden="true">
        <div className="pre-in">
          <div className="pre-logo">RAJ</div>
          <div className="pre-bar"><i /></div>
          <div className="pre-n"><span className="pre-count">00</span>%</div>
          <div className="pre-tag">Clean fuel. Real fire.</div>
        </div>
      </div>

      <header className="hdr">
        <Logo />
        <nav className="hdr-nav" aria-label="Main">
          {nav.slice(0, 5).map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}
        </nav>
        <a href="#contact" className="btn btn-ember btn-sm hdr-cta">Get a quote</a>
        <button className={`burger${menu ? ' on' : ''}`} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="menu" onClick={() => setMenu((m) => !m)}>
          <i /><i />
        </button>
      </header>

      <div id="menu" className={`menu${menu ? ' on' : ''}`} aria-hidden={!menu}>
        <nav aria-label="Menu">
          {nav.map(([id, t], i) => (
            <a key={id} href={`#${id}`} tabIndex={menu ? 0 : -1}><em>0{i + 1}</em>{t}</a>
          ))}
        </nav>
        <div className="menu-foot"><span>{site.phone}</span><span>{site.email}</span></div>
      </div>

      <main id="top">
        {/* HERO */}
        <section className="hero" id="hero">
          <div className="hero-media" data-parallax>
            <Slat name="stack" alt="A stack of pressed biomass briquette logs" className="hero-slat" flick="1" gain="1.35" eager />
          </div>
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-in wrap">
            <p className="eyebrow hero-eyebrow"><span className="dot" />Biomass briquettes · {site.region}</p>
            <h1 className="hero-title" data-split-hero>Clean fuel.<br /><em>Real fire.</em></h1>
            <p className="hero-lede" data-fade>White-coal briquettes and pellets pressed from rice husk, sawdust and farm residue — a cleaner, renewable replacement for coal in your boiler, kiln or furnace.</p>
            <div className="hero-cta" data-fade>
              <a href="#contact" className="btn btn-ember">Get a quote <Arrow /></a>
              <a href="#process" className="btn btn-ghost">See the process</a>
            </div>
            <ul className="hero-meta" data-fade>
              <li><b>Typical</b> 3,800–4,400 kcal/kg</li>
              <li>60 · 70 · 90 mm logs &amp; 6–8 mm pellets</li>
            </ul>
          </div>
          <a href="#why" className="scroll-cue" aria-label="Scroll to Why briquettes"><span>Scroll</span><i /></a>
        </section>

        {/* FEEDSTOCK MARQUEE */}
        <div className="marquee" aria-label={`Feedstocks: ${feedstocks.join(', ')}`}>
          {[0, 1].map((row) => (
            <div className={`mq-row mq-${row}`} key={row} aria-hidden="true">
              <div className="mq-track">
                {[...feedstocks, ...feedstocks, ...feedstocks].map((f, i) => <span key={i}>{f}<i>✦</i></span>)}
              </div>
            </div>
          ))}
        </div>

        {/* WHY */}
        <section className="why sec" id="why">
          <div className="wrap why-grid">
            <div className="why-copy">
              <p className="eyebrow" data-fade>Why briquettes</p>
              <h2 data-split>Same fire as coal. <em>A fraction of the ash.</em></h2>
              <ul className="stats">
                {stats.map((s) => (
                  <li key={s.label} data-fade>
                    <b className="stat-n" data-count={s.range ? '' : s.to} data-from={s.range ? s.from : undefined} data-to={s.range ? s.to : undefined} data-pre={s.pre || ''}>{s.display}</b>
                    <span className="stat-u">{s.unit}</span>
                    <span className="stat-l">{s.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="why-media">
              <Slat name="flames" alt="Wood burning with bright flames and glowing coals" className="tall" flick="1" gain="1.2" />
            </div>
          </div>

          <div className="wrap">
            <div className="cmp" data-reveal>
              <h3>Coal vs. RAJ briquettes</h3>
              <div className="cmp-table" role="table" aria-label="Coal vs. RAJ briquettes">
                <div className="cmp-row cmp-head" role="row">
                  {compare.head.map((h, i) => <span key={i} role="columnheader">{h}</span>)}
                </div>
                {compare.rows.map((r) => (
                  <div className="cmp-row" role="row" key={r[0]} data-row>
                    <span role="rowheader">{r[0]}</span>
                    <span role="cell" className="c-coal"><small>{compare.head[1]}</small><b>{r[1]}</b></span>
                    <span role="cell" className="c-bq"><small>{compare.head[2]}</small><b>{r[2]}</b></span>
                  </div>
                ))}
              </div>
              <p className="note">{compare.note}</p>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="process" id="process">
          <div className="pr-pin">
            <div className="pr-head wrap">
              <p className="eyebrow">The process</p>
              <h2 data-split>From field waste to <em>white coal.</em></h2>
            </div>
            <div className="pr-dots-wrap wrap">
              <ol className="pr-dots" aria-hidden="true">
                {steps.map((s, i) => <li key={s.n} className={i === 0 ? 'cur' : ''}><b>{s.n}</b><span>{s.t}</span></li>)}
              </ol>
            </div>
            <div className="pr-track">
              {steps.map((s, i) => (
                <article className="pr-step" key={s.n} data-step={i}>
                  <Slat name={s.img} alt={s.alt} className="pr-img" gain="1.15" />
                  <div className="pr-txt">
                    <span className="pr-n">{s.n}</span>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="products sec" id="products">
          <div className="wrap">
            <div className="sec-head">
              <p className="eyebrow" data-fade>Products</p>
              <h2 data-split>Pressed for <em>your burner.</em></h2>
              <p className="lede" data-fade>Four grades, three log diameters and two pellet sizes. Typical specs are on each card — pick a size and enquire, and we will fill the form for you.</p>
            </div>
            <div className="pgrid">
              {products.map((p) => (
                <article className="pcard" key={p.id} data-reveal>
                  <div className="pcard-img">
                    <img src={img(p.img)} srcSet={`${img(p.img, true)} 800w, ${img(p.img, false)} 1600w`} sizes="(min-width: 992px) 25vw, 100vw" alt={p.name} loading="lazy" decoding="async" />
                  </div>
                  <div className="pcard-body">
                    <h3>{p.name}</h3>
                    <p>{p.d}</p>
                    <dl className="specs">
                      <span className="specs-t">Typical specs</span>
                      <div><dt>Calorific value</dt><dd>{p.cv}</dd></div>
                      <div><dt>Moisture</dt><dd>{p.moist}</dd></div>
                      <div><dt>Ash</dt><dd>{p.ash}</dd></div>
                    </dl>
                    <div className="sizes" role="radiogroup" aria-label={`${p.name} size`}>
                      {p.sizes.map((s) => (
                        <button key={s} type="button" role="radio" aria-checked={sizes[p.id] === s} className={sizes[p.id] === s ? 'on' : ''} onClick={() => setSizes((x) => ({ ...x, [p.id]: s }))}>{s}</button>
                      ))}
                    </div>
                    <a href="#contact" className="btn btn-line btn-block" onClick={() => enquire(p)}>Enquire · {sizes[p.id]} <Arrow /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section className="industries sec" id="industries">
          <div className="wrap ind-grid">
            <div className="ind-side">
              <div className="ind-sticky">
                <p className="eyebrow" data-fade>Industries served</p>
                <h2 data-split>Wherever there's <em>a furnace.</em></h2>
                <p className="lede" data-fade>Briquettes replace coal, firewood and furnace oil in most solid-fuel heat applications.</p>
                <Slat name="kiln" alt="A rural brick kiln in India" className="ind-slat" gain="0.95" />
              </div>
            </div>
            <ol className="ind-list">
              {industries.map(([t, d], i) => (
                <li key={t} data-reveal>
                  <span className="ind-n">0{i + 1}</span>
                  <div><h3>{t}</h3><p>{d}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* SUSTAINABILITY */}
        <section className="sus" id="sustainability">
          <div className="sus-media" data-parallax>
            <Slat name="field" alt="Green paddy fields at sunrise" className="sus-slat" gain="0.95" />
          </div>
          <div className="sus-shade" aria-hidden="true" />
          <div className="wrap sus-in">
            <p className="eyebrow" data-fade>Sustainability</p>
            <h2 data-split>Less smoke over the fields. <em>Less coal in the boiler.</em></h2>
            <p className="lede" data-fade>Every tonne we press is crop and wood residue that is not burnt in the open, and fossil coal that stays in the ground. Here is what that could look like for one mid-size plant.</p>
            <div className="sus-row">
              <ul className="impact">
                {impact.map((m) => (
                  <li key={m.label} data-fade>
                    <b className="stat-n" data-count={m.to}>{m.display}</b><span className="stat-u">{m.unit}</span>
                    <span className="stat-l">{m.label}</span>
                  </li>
                ))}
              </ul>
              <figure className="burn" data-reveal>
                <img src={img('burning')} alt="Farmer watching smoke rise from crop residue burnt in an open field in India" loading="lazy" decoding="async" />
                <figcaption>Crop residue burnt in the open.</figcaption>
              </figure>
            </div>
            <p className="note" data-fade>{impactNote}</p>
          </div>
        </section>

        {/* PRICING */}
        <section className="pricing sec" id="pricing">
          <div className="wrap price-grid">
            <div>
              <p className="eyebrow" data-fade>Pricing</p>
              <h2 data-split>Price on <em>request.</em></h2>
              <p className="lede" data-fade>Bulk and tonnage based, quoted in INR (₹) per tonne. Your rate depends on grade, size, monthly volume, packing (bags or loose) and delivery distance — contracts get the best rates.</p>
              <a href="#contact" className="btn btn-ember" data-fade>Request a quote <Arrow /></a>
            </div>
            <ul className="plans">
              {pricing.map(([t, d], i) => (
                <li key={t} data-reveal><span className="plan-n">0{i + 1}</span><b>{t}</b><span>{d}</span></li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="faq sec" id="faq">
          <div className="wrap faq-grid">
            <div>
              <p className="eyebrow" data-fade>FAQ</p>
              <h2 data-split>Questions, <em>answered.</em></h2>
            </div>
            <div className="faq-list">
              {faqs.map(([q, a], i) => (
                <div className={`qa${faqOpen === i ? ' on' : ''}`} key={q} data-reveal>
                  <h3>
                    <button type="button" aria-expanded={faqOpen === i} aria-controls={`qa-${i}`} id={`qb-${i}`} onClick={() => setFaqOpen((o) => (o === i ? -1 : i))}>
                      <span>{q}</span><i aria-hidden="true" />
                    </button>
                  </h3>
                  <div className="qa-a" id={`qa-${i}`} role="region" aria-labelledby={`qb-${i}`}>
                    <p>{a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact sec" id="contact">
          <div className="contact-media" aria-hidden="true">
            <Slat name="embers" className="contact-slat" flick="1" gain="1.3" />
          </div>
          <div className="wrap contact-grid">
            <div className="contact-copy">
              <p className="eyebrow" data-fade>Get a quote</p>
              <h2 data-split>Let's light up <em>your plant.</em></h2>
              <p className="lede" data-fade>Tell us your boiler or kiln, monthly consumption and location. We'll come back with a recommended grade, size and a per-tonne price.</p>
              <ul className="details" data-fade>
                <li><span>Phone</span><b>{site.phone}</b></li>
                <li><span>Email</span><b>{site.email}</b></li>
                <li><span>Works</span><b>{site.address}</b></li>
                <li><span>GST</span><b>{site.gst}</b></li>
                <li><span>Hours</span><b>{site.hours}</b></li>
              </ul>
              <a className="btn btn-wa" href={waLink("Hello RAJ Briquettes, I'd like a quote for briquettes.")} target="_blank" rel="noopener noreferrer" data-fade>
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" /></svg>
                Chat on WhatsApp
              </a>
              <p className="note">Contact details shown are placeholders.</p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="ftr">
        <div className="wrap">
          <div className="ftr-top">
            <div>
              <Logo />
              <p>Clean fuel. Real fire. Biomass briquettes &amp; pellets from {site.region}.</p>
            </div>
            <nav aria-label="Footer">
              {nav.map(([id, t]) => <a key={id} href={`#${id}`}>{t}</a>)}
            </nav>
            <address>
              <span>{site.phone}</span><span>{site.email}</span><span>{site.address}</span><span>{site.gst}</span>
              <small>Contact details shown are placeholders.</small>
            </address>
          </div>
          <div className="ftr-word" aria-hidden="true"><span>R</span><span>A</span><span>J</span></div>
          <p className="credits">
            Photos: product, press and field images from the RAJ Briquettes site; others from Wikimedia Commons, adapted —{' '}
            {credits.map((c, i) => (
              <span key={c.url}><a href={c.url} target="_blank" rel="noopener noreferrer">{c.what}</a> by {c.by} ({c.lic}){i < credits.length - 1 ? '; ' : '.'}</span>
            ))}
          </p>
          <div className="ftr-bot">
            <span>© {site.year} RAJ Briquettes. All rights reserved.</span>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
