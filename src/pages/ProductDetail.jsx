import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import { Page, Head, Arrow, FaqList, WaIcon } from '../components/ui.jsx';
import { productBySlug, specValue, orderSteps, supplyNote, RANGE_NOTE, SITE_ORIGIN, has } from '../data.js';
import { openEnquiry } from '../lib/enquiry.js';
import { buildWhatsAppMessage, waUrl } from '../lib/whatsapp.js';
import NotFound from './NotFound.jsx';

// ONE template for every /products/:slug page. All content comes from src/data/products.js.
// Every section renders only when its field has data; an empty or missing field renders nothing.
const list = (a) => (Array.isArray(a) ? a.filter(has) : []);
const pairs = (a) => (Array.isArray(a) ? a.filter((x) => Array.isArray(x) && has(x[0]) && has(x[1])) : []);

/** Product + FAQPage JSON-LD for this route; removed again when the page unmounts (route change). */
export function productJsonLd(p) {
  const url = `${SITE_ORIGIN}/products/${p.slug}`;
  const out = [{
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.intro,
    brand: { '@type': 'Brand', name: 'HN Greenfuel' },
    category: 'Biomass fuel',
    url,
    ...(p.heroImage && p.heroImage.img ? { image: `${SITE_ORIGIN}/img/${p.heroImage.img}.webp` } : {}),
  }];
  const faqs = pairs(p.faqs);
  if (faqs.length) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  }
  return out;
}

function useJsonLd(p) {
  useEffect(() => {
    if (!p) return undefined;
    const nodes = productJsonLd(p).map((d) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-route-ld', p.slug);
      s.textContent = JSON.stringify(d);
      document.head.appendChild(s);
      return s;
    });
    return () => nodes.forEach((n) => n.remove());
  }, [p]);
}

export default function ProductDetail() {
  const { slug } = useParams();
  const p = productBySlug(slug);
  useJsonLd(p);
  if (!p) return <NotFound />;
  return <ProductView p={p} />;
}

export function ProductView({ p }) {
  const sizes = list(p.sizes);
  const [size, setSize] = useState(sizes[0] || '');
  const trialTo = `/contact?product=${encodeURIComponent(p.name)}&trial=1`;
  const quickFacts = pairs(p.quickFacts);
  const overview = list(p.overview);
  const specs = (p.specs || []).filter((s) => has(specValue(s)));
  const applications = list(p.applications);
  const industries = list(p.industries);
  const tips = pairs(p.usageTips);
  const benefits = list(p.benefits);
  const checks = list(p.checkPoints);
  const faqs = pairs(p.faqs);
  const related = list(p.related).map((s) => productBySlug(s)).filter(Boolean).slice(0, 3);
  const hero = p.heroImage || {};
  const waHref = waUrl(buildWhatsAppMessage({ product: p.name, pageUrl: `${SITE_ORIGIN}/products/${p.slug}` }));
  let band = 0; // alternate plain / sand backgrounds for the sections that render
  const bg = () => ((band++) % 2 ? 'sec sec-sand' : 'sec');

  return (
    <Page>
      <section className="hero hero-plain hero-pd">
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-in pd-grid">
          <div className="pd-l">
            <nav className="crumbs" aria-label="Breadcrumb" data-fade><Link to="/">Home</Link><span>/</span><Link to="/products">Products</Link><span>/</span><span aria-current="page">{p.short}</span></nav>
            <p className="eyebrow eyebrow-l" data-fade>Biomass fuel · HN Greenfuel</p>
            <h1 data-split>{p.name}</h1>
            {has(p.intro) && <p className="hero-lede" data-fade>{p.intro}</p>}
            {sizes.length > 0 && <div className="sizepick" data-fade>
              <p id="sz">Available sizes</p>
              <div className="seg seg-l" role="radiogroup" aria-labelledby="sz">
                {sizes.map((s) => <button key={s} type="button" role="radio" aria-checked={size === s} className={size === s ? 'on' : ''} onClick={() => setSize(s)}>{s}</button>)}
              </div>
            </div>}
            <div className="hero-act" data-fade>
              <button type="button" className="btn btn-amber" onClick={(e) => openEnquiry(p.name, e.currentTarget)} aria-haspopup="dialog">Get a quote <Arrow /></button>
              <Link to={trialTo} className="btn btn-glass">Request trial load</Link>
            </div>
          </div>
          {hero.img && <div className="pd-r" data-fade>
            <Photo name={hero.img} alt={hero.alt} tag={hero.tag} ratio="4 / 3" eager sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>}
        </div>
      </section>

      {/* 1. Quick facts */}
      {quickFacts.length > 0 && <section className={bg()} data-pd="facts" aria-labelledby="pd-facts">
        <div className="wrap">
          <h2 id="pd-facts" className="sr-only">Quick facts</h2>
          <ul className="why3 qf" data-stagger>
            {quickFacts.map(([l, v]) => <li key={l}><span className="qf-l">{l}</span><span className="qf-v">{v}</span></li>)}
          </ul>
          <p className="note">{RANGE_NOTE}</p>
        </div>
      </section>}

      {/* 2. Overview */}
      {overview.length > 0 && <section className={bg()} data-pd="overview">
        <div className="wrap">
          <Head eyebrow="Overview" title={<>About {p.name.toLowerCase()}</>} />
          <div className="pd-prose" data-fade>{overview.map((x) => <p key={x.slice(0, 40)}>{x}</p>)}</div>
        </div>
      </section>}

      {/* 3. Technical specifications */}
      {specs.length > 0 && <section className={bg()} data-pd="specs">
        <div className="wrap">
          <Head eyebrow="Technical details" title={<>Typical <em>specifications</em></>} />
          <div className="cmp-table spec-tbl" data-fade>
            <table>
              <caption className="sr-only">Typical specifications of {p.name.toLowerCase()}</caption>
              <thead><tr><th scope="col">Parameter</th><th scope="col">Typical range</th></tr></thead>
              <tbody>
                {specs.map((s) => (
                  <tr key={s.key || s.label}>
                    <th scope="row">{s.label}</th>
                    <td>{specValue(s)}{has(s.verified) && <span className="spec-ver">HN Greenfuel tested value: {s.verified}</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note">{RANGE_NOTE}</p>
        </div>
      </section>}

      {/* 4. Applications and industries */}
      {(applications.length > 0 || industries.length > 0) && <section className={bg()} data-pd="applications">
        <div className="wrap">
          <Head eyebrow="Applications" title={<>Where it <em>works well</em></>} />
          <div className="pd-two" data-stagger>
            {applications.length > 0 && <div className="card"><h3 className="h4">Best applications</h3><ul className="ticks">{applications.map((u) => <li key={u}>{u}</li>)}</ul></div>}
            {industries.length > 0 && <div className="card"><h3 className="h4">Industries</h3><p className="chips chips-ind">{industries.map((u) => <span key={u}>{u}</span>)}</p></div>}
          </div>
        </div>
      </section>}

      {/* 5. Usage guidance */}
      {tips.length > 0 && <section className={bg()} data-pd="usage">
        <div className="wrap">
          <Head eyebrow="Usage guidance" title={<>Using it in <em>your plant</em></>} />
          <ul className="why3 pd-tips" data-stagger>
            {tips.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
        </div>
      </section>}

      {/* 6. Benefits and points to check */}
      {(benefits.length > 0 || checks.length > 0) && <section className={bg()} data-pd="benefits">
        <div className="wrap">
          <Head eyebrow="Benefits and checks" title={<>Why buyers choose it, <em>and what to check</em></>} />
          <div className="pd-two" data-stagger>
            {benefits.length > 0 && <div className="card"><h3 className="h4">Benefits</h3><ul className="ticks">{benefits.map((u) => <li key={u}>{u}</li>)}</ul></div>}
            {checks.length > 0 && <div className="card"><h3 className="h4">Points to check</h3><ul className="ticks ticks-warn">{checks.map((u) => <li key={u}>{u}</li>)}</ul></div>}
          </div>
        </div>
      </section>}

      {/* 7. Supply and packaging + 8. How to order */}
      <section className={bg()} data-pd="supply">
        <div className="wrap">
          <Head eyebrow="Supply and ordering" title={<>Packing, delivery and <em>how to order</em></>} />
          <div className="pd-two">
            <div className="card" data-fade>
              <h3 className="h4">Supply and packaging</h3>
              <ul className="ticks">
                {has(p.packaging) && <li>{p.packaging}</li>}
                <li>{supplyNote}</li>
              </ul>
            </div>
            <div data-fade>
              <h3 className="h4">How to order</h3>
              <ol className="price-list">
                {orderSteps.map(([t, d], i) => <li key={t}><span className="price-n">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><span>{d}</span></li>)}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQs (FAQPage JSON-LD is added in <head> by useJsonLd) */}
      {faqs.length > 0 && <section className={bg()} data-pd="faqs">
        <div className="wrap">
          <Head eyebrow="FAQ" title={<>Common questions about <em>{p.name.toLowerCase()}</em></>} />
          <FaqList items={faqs} />
        </div>
      </section>}

      {/* 10. Related products */}
      {related.length > 0 && <section className={bg()} data-pd="related">
        <div className="wrap">
          <Head eyebrow="Related products" title={<>Other biomass fuels <em>we make.</em></>} action={<Link to="/products" className="btn btn-line">All products <Arrow /></Link>} />
          <ul className="mini" data-stagger>
            {related.map((o) => (
              <li key={o.slug}>
                <Link to={`/products/${o.slug}`} className="mini-a">
                  <Photo name={o.heroImage.img} alt={o.heroImage.alt} tag={o.heroImage.tag} ratio="16 / 10" sizes="(min-width: 1024px) 30vw, 100vw" />
                  <span className="mini-b"><b>{o.name}</b><span className="mute">{o.d}</span><span className="link">View {o.short} <Arrow /></span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>}

      {/* 11. Final CTA (existing cta-band style; quote opens the enquiry modal, WhatsApp uses the shared message builder) */}
      <section className="cta-band pd-cta" data-pd="cta">
        <div className="wrap cta-in">
          <div>
            <p className="eyebrow eyebrow-l" data-fade>Enquiry</p>
            <h2 data-split>Need {p.name.toLowerCase()}? <em>Tell us your requirement.</em></h2>
          </div>
          <div className="cta-btns" data-fade>
            <button type="button" className="btn btn-amber btn-lg" onClick={(e) => openEnquiry(p.name, e.currentTarget)} aria-haspopup="dialog">Get a quote for {p.name.toLowerCase()} <Arrow /></button>
            <a className="btn btn-glass btn-lg" href={waHref} target="_blank" rel="noopener noreferrer" data-wa-product={p.name}><WaIcon /> WhatsApp us</a>
          </div>
        </div>
      </section>
    </Page>
  );
}
