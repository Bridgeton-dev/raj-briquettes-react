import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import { Page, PageHero, Head, Stats, Compare, Arrow } from '../components/ui.jsx';
import { impact, impactNote } from '../data.js';

const loop = [
  ['Added farmer & mill income', 'Rice husk, sawdust, shells and stalks earn a payment instead of a disposal cost.'],
  ['Cleaner soil & local air', 'Keeping fire off farmland protects soil life and avoids seasonal smoke.'],
  ['Biogenic carbon fuel', 'Replacing mined coal lowers fossil emissions and cuts boiler ash many times over.'],
  ['No synthetic chemicals', 'Only heat and pressure bind the lignin already in plant fibre.'],
];

export default function Sustainability() {
  return (
    <Page>
      <PageHero img="field" alt="" eyebrow="Sustainability" title={<>Clearer skies over farms. <em>Cleaner fuel inside plants.</em></>} lede="Turning crop stalks, paddy husk and wood shavings into dense biofuel tackles two problems together: open-field smoke and reliance on fossil coal." />

      <section className="sec">
        <div className="wrap split">
          <div>
            <p className="eyebrow" data-fade>Stopping stubble burning</p>
            <h2 data-split>Giving harvest residue <em>a buyer.</em></h2>
            <p className="lede" data-fade>Farmers often burn paddy straw and mustard or cotton stalks because clearing fields before the next sowing window is costly and nobody collects the residue.</p>
            <p className="mute mt" data-fade>Reliable industrial demand for dry residue gives growers and aggregators a reason to bale and transport stalks instead of setting fields alight.</p>
          </div>
          <div className="duo">
            <Photo name="burning" alt="Smoke rising from crop-residue burning in a field, a farmer watching" ratio="4 / 5" parallax sizes="(min-width: 1024px) 25vw, 50vw" tag="Photo: CIAT, CC BY-SA 2.0" />
            <Photo name="field" alt="Green paddy fields at sunrise" ratio="4 / 5" sizes="(min-width: 1024px) 25vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="sec sec-forest">
        <div className="wrap">
          <Head eyebrow="Waste-to-energy & farmer benefits" title={<>A circular <em>rural–industrial loop.</em></>} />
          <ul className="loop" data-stagger>
            {loop.map(([t, d], i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
          <Link to="/raw-material-suppliers" className="btn btn-amber" data-fade>Supply raw biomass to us <Arrow /></Link>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head eyebrow="Illustrative impact" title={<>What one mid-size <em>boiler switch looks like.</em></>} />
          <Stats items={impact} />
          <p className="note">{impactNote}</p>
        </div>
      </section>

      <section className="sec sec-sand"><div className="wrap"><Compare /></div></section>
    </Page>
  );
}
