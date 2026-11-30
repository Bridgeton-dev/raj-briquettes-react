import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import { Page, PageHero, Head, ProductCards, Arrow } from '../components/ui.jsx';
import { values, workWith, site } from '../data.js';

export default function About() {
  return (
    <Page>
      <PageHero img="stack" alt="" eyebrow="About us" title={<>About <em>HN Greenfuel</em></>} lede="Turning farm and wood residue into practical fuel for industry." />

      <section className="sec">
        <div className="wrap split">
          <div>
            <p className="eyebrow" data-fade>Who we are</p>
            <h2 data-split>Practical solid fuel for <em>industrial heating.</em></h2>
            <p className="lede" data-fade>HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED (HN Greenfuel) is a biomass fuel business in {site.region}, focused on briquettes and pellets. We turn agricultural and wood residue into compact solid fuel for industrial heating — an alternative to coal in suitable boilers, kilns and furnaces.</p>
            <h3 className="h4 mt" data-fade>Why we do this</h3>
            <p className="mute" data-fade>Large amounts of crop and wood residue have little use, and some is burnt in the open. At the same time, industries need dependable heat. Our work connects the two by turning residue into usable fuel.</p>
          </div>
          <Photo name="sizes" alt="Hollow cylindrical briquettes in three diameters" ratio="4 / 5" pos="45% 50%" parallax sizes="(min-width: 1024px) 45vw, 100vw" />
        </div>
      </section>

      <section className="sec sec-forest">
        <div className="wrap mv" data-stagger>
          <div className="mv-card"><p className="eyebrow eyebrow-l">Mission</p><h3 className="h3">Practical, consistent biomass fuel</h3><p>To supply practical, consistent biomass fuel and help industries reduce their dependence on fossil coal.</p></div>
          <div className="mv-card"><p className="eyebrow eyebrow-l">Vision</p><h3 className="h3">Value from local farm residue</h3><p>A cleaner industrial future where local farm residue becomes a valued energy resource.</p></div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head eyebrow="Our values" title={<>How we work <em>every day.</em></>} />
          <ul className="vals" data-stagger>
            {values.map(([t, d], i) => <li key={t}><span className="vals-n">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap">
          <Head eyebrow="What we make" title={<>Biomass briquettes <em>&amp; pellets.</em></>} action={<Link to="/products" className="btn btn-line">View all products <Arrow /></Link>} />
          <ProductCards />
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <Head eyebrow="Working together" title={<>How we work <em>with you.</em></>} />
            <ol className="steps5" data-stagger>{workWith.map((s, i) => <li key={s}><span>{String(i + 1).padStart(2, '0')}</span>{s}</li>)}</ol>
          </div>
          <div className="stack-cards" data-stagger>
            <div className="card"><p className="eyebrow">Our quality approach</p><h3 className="h4">Material, moisture, size &amp; handling</h3><p className="mute">We focus on raw-material selection, moisture, size and handling. Actual specifications are confirmed for each order.</p><Link className="link" to="/quality">Quality &amp; testing <Arrow /></Link></div>
            <div className="card"><p className="eyebrow">Sustainability</p><h3 className="h4">Renewable residue fuel</h3><p className="mute">Biomass is renewable. Using residue as fuel can lower fossil coal use and give waste a productive purpose. Results depend on sourcing, transport and combustion.</p><Link className="link" to="/sustainability">Sustainability overview <Arrow /></Link></div>
          </div>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap">
          <Head eyebrow="Company details" title={<>Registration &amp; <em>contact.</em></>} />
          <div className="kv" data-fade>
            <dl>
              <div><dt>Business name</dt><dd>{site.name}</dd></div>
              <div><dt>Region</dt><dd>{site.region}</dd></div>
              <div><dt>GSTIN</dt><dd>{site.gst.replace('GSTIN: ', '')}</dd></div>
              <div><dt>Address</dt><dd>{site.address}</dd></div>
              <div><dt>Phone</dt><dd>{site.phone}</dd></div>
              <div><dt>Email</dt><dd>{site.email}</dd></div>
            </dl>
            <p className="note">Contact details shown are placeholders.</p>
          </div>
        </div>
      </section>

      <CtaBand />
    </Page>
  );
}

export function CtaBand({ title = <>Looking for biomass fuel? <em>Tell us your requirement.</em></>, eyebrow = 'Enquiry', to = '/contact', cta = 'Get a Quote' }) {
  return (
    <section className="cta-band">
      <div className="wrap cta-in">
        <div>
          <p className="eyebrow eyebrow-l" data-fade>{eyebrow}</p>
          <h2 data-split>{title}</h2>
        </div>
        <Link to={to} className="btn btn-amber btn-lg" data-fade>{cta} <Arrow /></Link>
      </div>
    </section>
  );
}
