import Photo from '../components/Photo.jsx';
import Quote from '../components/Quote.jsx';
import { Page, PageHero, Head } from '../components/ui.jsx';
import { checks, qualityNote, has } from '../data.js';

export default function Quality() {
  return (
    <Page>
      <PageHero img="pellets" alt="Close-up of dense cylindrical biomass fuel pellets" eyebrow="Quality control" title={<>Checked before it reaches <em>your boiler.</em></>} lede="Steady heat starts with dry raw material, clean screening and regular checks on moisture, ash and density at each stage, from sourcing to dispatch." />
      <section className="sec">
        <div className="wrap">
          <Head eyebrow="Core checks" title={<>What we verify <em>on every grade.</em></>} lede="Lab-tested values will be listed here. Independent third-party or buyer-site testing is welcome on trial lots." />
          <ul className="checks" data-stagger>
            {checks.map((c, i) => (
              <li key={c.t} className="check">
                <span className="check-n">{String(i + 1).padStart(2, '0')}</span>
                {has(c.v) && <span className="check-v">{c.v}</span>}
                <h3>{c.t}</h3>
                <p>{c.d}</p>
                <p className="check-why"><b>Why it matters:</b> {c.why}</p>
              </li>
            ))}
          </ul>
          <div className="qnote" data-fade>
            <Photo name="sizes" alt="Uniform hollow biomass briquettes in three diameters" ratio="16 / 9" sizes="(min-width: 1024px) 40vw, 100vw" />
            <p><b>Note:</b> {qualityNote}</p>
          </div>
        </div>
      </section>
      <Quote eyebrow="Sample trial request" title={<>Book a sample <em>trial load.</em></>} />
    </Page>
  );
}
