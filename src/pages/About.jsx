import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import { Page, PageHero, Head, ProductCards, Arrow } from '../components/ui.jsx';
import { values, workWith, site, ph } from '../data.js';

export default function About() {
  return (
    <Page>
      <PageHero img="stack" alt="Stacked biomass briquettes ready for dispatch" eyebrow="About us" title={<>About <em>HN Greenfuel</em></>} lede="A Bihar company turning farm and wood residue into practical fuel for industry." />

      <section className="sec">
        <div className="wrap split">
          <div>
            <p className="eyebrow" data-fade>Who we are</p>
            <h2 data-split>Practical solid fuel for <em>industrial heating.</em></h2>
            <p className="lede" data-fade>HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED (HN Greenfuel) makes biomass briquettes and pellets, also called white coal, in {site.region}. We press agricultural and wood residue into dense solid fuel for boilers, kilns and furnaces that want to use less coal.</p>
            <p className="mute mt" data-fade>Our story: [PLACEHOLDER: founding year, founders and how the company started].</p>
            <h3 className="h4 mt" data-fade>Why we do this</h3>
            <p className="mute" data-fade>Large amounts of crop and wood residue have little use, and some is burnt in the open. At the same time, industries need dependable heat. We connect the two by turning residue into fuel.</p>
            <h3 className="h4 mt" data-fade>Why Bihar</h3>
            <p className="mute" data-fade>Bihar is a largely agricultural state and rice is one of its main crops, so rice husk and other crop residues are available close to us. Rice mills, sawmills and farms in the region supply our raw material, which keeps sourcing distances short.</p>
            <h3 className="h4 mt" data-fade>How we make it</h3>
            <p className="mute" data-fade>Source residue, dry it, crush it to an even size, press it into briquettes or pellets, cool, pack and dispatch. <Link to="/manufacturing" className="ul">See the full process</Link>.</p>
          </div>
          <Photo name="sizes" alt="Hollow cylindrical biomass briquettes in three diameters" ratio="4 / 5" pos="45% 50%" parallax sizes="(min-width: 1024px) 45vw, 100vw" />
        </div>
      </section>

      <section className="sec sec-forest">
        <div className="wrap mv" data-stagger>
          <div className="mv-card"><p className="eyebrow eyebrow-l">Mission</p><h3 className="h3">Practical, consistent biomass fuel</h3><p>To supply consistent, fairly priced biomass fuel and help industries use less fossil coal.</p></div>
          <div className="mv-card"><p className="eyebrow eyebrow-l">Vision</p><h3 className="h3">Value from local farm residue</h3><p>Local farm and wood residue valued as an energy resource, not burnt in the open.</p></div>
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
            <div className="card"><p className="eyebrow">Our quality approach</p><h3 className="h4">Material, moisture, size &amp; handling</h3><p className="mute">We focus on raw-material selection, moisture, size and handling. Specifications are confirmed in writing for each order.</p><Link className="link" to="/quality">Quality &amp; testing <Arrow /></Link></div>
            <div className="card"><p className="eyebrow">Sustainability</p><h3 className="h4">Renewable residue fuel</h3><p className="mute">Biomass is renewable. Using residue as fuel can reduce coal use and gives waste a productive purpose. Results depend on sourcing, transport and combustion.</p><Link className="link" to="/sustainability">Sustainability overview <Arrow /></Link></div>
          </div>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap">
          <Head eyebrow="Company details" title={<>Registration &amp; <em>contact.</em></>} />
          <div className="kv" data-fade>
            <dl>
              <div><dt>Business name</dt><dd>{site.name}</dd></div>
              <div><dt>Legal name</dt><dd>{site.legal}</dd></div>
              <div><dt>Region</dt><dd>{site.region}</dd></div>
              <div><dt>CIN</dt><dd>{ph.cin}</dd></div>
              <div><dt>GSTIN</dt><dd>{ph.gst}</dd></div>
              <div><dt>Address</dt><dd>{ph.address}</dd></div>
              <div><dt>Phone</dt><dd>{ph.phone}</dd></div>
              <div><dt>Email</dt><dd>{ph.email}</dd></div>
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
