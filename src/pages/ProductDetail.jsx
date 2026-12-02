import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import { Page, Head, Arrow } from '../components/ui.jsx';
import { products, specNote, specPendingNote, has } from '../data.js';
import { openEnquiry } from '../lib/enquiry.js';

const PH = (s) => `[PLACEHOLDER: ${s}]`;
import NotFound from './NotFound.jsx';

export default function ProductDetail() {
  const { slug } = useParams();
  const p = products.find((x) => x.slug === slug);
  const sizes = p ? p.sizes.filter(has) : [];
  const [size, setSize] = useState(sizes[0] || '');
  if (!p) return <NotFound />;
  const q = (trial) => `/contact?product=${encodeURIComponent(p.name)}${trial ? '&trial=1' : ''}`;
  const others = products.filter((x) => x.slug !== slug);
  const specAll = [['Calorific value (GCV)', p.cv], ['Moisture', PH('max %')], ['Ash content', p.ash], ['Diameter', sizes.join(' / ')], ['Length', PH('mm')], ['Bulk density', PH('kg/m³')], ['Binder', 'None (natural lignin)'], ['Main raw material', p.feed]];
  // rows without a real value are hidden; they appear automatically once the value is filled in data.js
  const spec = specAll.filter(([, v]) => has(v));
  const pending = spec.length < specAll.length;
  return (
    <Page>
      <section className="hero hero-plain hero-pd">
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-in pd-grid">
          <div className="pd-l">
            <nav className="crumbs" aria-label="Breadcrumb" data-fade><Link to="/">Home</Link><span>/</span><Link to="/products">Products</Link><span>/</span><span aria-current="page">{p.short}</span></nav>
            <p className="eyebrow eyebrow-l" data-fade>Biomass fuel · HN Greenfuel</p>
            <h1 data-split>{p.name}</h1>
            <p className="hero-lede" data-fade>{p.long}</p>
            {sizes.length > 0 && <div className="sizepick" data-fade>
              <p id="sz">Available sizes</p>
              <div className="seg seg-l" role="radiogroup" aria-labelledby="sz">
                {sizes.map((s) => <button key={s} type="button" role="radio" aria-checked={size === s} className={size === s ? 'on' : ''} onClick={() => setSize(s)}>{s}</button>)}
              </div>
            </div>}
            <div className="hero-act" data-fade>
              <button type="button" className="btn btn-amber" onClick={(e) => openEnquiry(p.name, e.currentTarget)} aria-haspopup="dialog">Get a quote <Arrow /></button>
              <Link to={q(true)} className="btn btn-glass">Request trial load</Link>
            </div>
          </div>
          <div className="pd-r" data-fade>
            <Photo name={p.img} alt={p.alt} ratio="4 / 3" eager sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split split-top">
          <div>
            <Head eyebrow="Technical details" title={<>Fuel <em>specifications</em></>} />
            {spec.length > 0 && <dl className="spec" data-stagger>{spec.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
            <p className="note">{pending ? `${specPendingNote} ${specNote}` : specNote}</p>
          </div>
          <div className="stack-cards" data-stagger>
            <div className="card"><p className="eyebrow">Best uses</p><h3 className="h4">Where it works well</h3><ul className="ticks">{p.uses.map((u) => <li key={u}>{u}</li>)}</ul></div>
            {has(p.feed) && <div className="card"><p className="eyebrow">Raw material</p><h3 className="h4">What it is made from</h3><p className="mute">{p.feed}</p></div>}
            <div className="card"><p className="eyebrow">Packing &amp; dispatch</p><h3 className="h4">Supply options</h3><p className="mute">{p.supply}</p></div>
          </div>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap">
          <Head eyebrow="More grades" title={<>Other biomass fuels <em>we make.</em></>} action={<Link to="/products" className="btn btn-line">All products <Arrow /></Link>} />
          <ul className="mini" data-stagger>
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/products/${o.slug}`} className="mini-a">
                  <Photo name={o.img} alt={o.alt} ratio="16 / 10" sizes="(min-width: 1024px) 30vw, 100vw" />
                  <span className="mini-b"><b>{o.name}</b><span className="mute">{o.d}</span><span className="link">View {o.short} <Arrow /></span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Page>
  );
}
