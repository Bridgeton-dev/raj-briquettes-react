import Photo from '../components/Photo.jsx';
import SupplierForm from '../components/SupplierForm.jsx';
import { Page, PageHero } from '../components/ui.jsx';
import { supplierPerks, residueTypes, facts, opt, sentence } from '../data.js';

export default function Suppliers() {
  return (
    <Page>
      <PageHero img="husk" alt="Close-up of rice husk" pos="50% 50%" eyebrow="For farmers, aggregators & mills" title={<>Sell your crop residue <em>&amp; sawdust to us.</em></>} lede={sentence('HN Greenfuel buys clean, dry rice husk, sawdust, groundnut shell, mustard stalk, cotton stalk and bagasse.', opt`Purchase areas: ${facts.purchaseAreas}.`)} />
      <section className="sec">
        <div className="wrap split">
          <h2 className="sr-only">Why sell your residue to HN Greenfuel</h2>
          <Photo name="raw" alt="Dry agricultural residues and sawdust ready for briquetting" ratio="4 / 3" parallax sizes="(min-width: 1024px) 45vw, 100vw" />
          <ul className="perks" data-stagger>
            {supplierPerks.map(([t, d]) => <li key={t}><h3>{t}</h3><p className="mute">{d}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="sec sec-sand">
        <div className="wrap quote-grid">
          <div>
            <p className="eyebrow" data-fade>Supplier registration</p>
            <h2 data-split>Tell us what biomass <em>you have.</em></h2>
            <p className="lede" data-fade>Share the residue type, rough tonnage, condition and your village or mill location. We will reply with rates and pickup options.</p>
            <p className="chips chips-lg" data-fade>{residueTypes.map((r) => <span key={r}>{r}</span>)}</p>
          </div>
          <div data-fade><SupplierForm /></div>
        </div>
      </section>
    </Page>
  );
}
