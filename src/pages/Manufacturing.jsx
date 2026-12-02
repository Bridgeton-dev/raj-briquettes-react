import { Link } from 'react-router-dom';
import ProcessLine from '../components/ProcessLine.jsx';
import { Page, PageHero, Head, Arrow } from '../components/ui.jsx';

export default function Manufacturing() {
  return (
    <Page>
      <PageHero img="press" alt="Briquetting press forming cylindrical biomass briquettes" eyebrow="Manufacturing" title={<>Seven stages from farm waste <em>to fuel.</em></>} lede="Sourcing, drying, crushing, densification, cooling, packing and dispatch. Good fuel depends on dry raw material, even particle size and high pressure; the plant's own lignin binds it, with no chemical binders." />

      <section className="sec sec-forest sec-pl" id="process">
        <div className="wrap">
          <Head eyebrow="7-stage process line" title={<>From field waste <em>to white coal.</em></>} lede="Scroll to follow the material through the plant. Switch between pellets and briquettes to see what the press makes." action={<Link to="/contact" className="btn btn-amber">Get a quote <Arrow /></Link>} />
        </div>
        <ProcessLine />
        <div className="wrap"><p className="note pl-note">Images marked “Illustrative image” show representative briquetting and logistics setups, not photographs of the HN Greenfuel plant. Icons are schematic.</p></div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-in">
          <div><p className="eyebrow eyebrow-l" data-fade>Next step</p><h2 data-split>Check quality <em>&amp; trials.</em></h2><p className="lede lede-l" data-fade>See how we check moisture, ash and calorific value, or book a trial load for your boiler.</p></div>
          <div className="cta-btns" data-fade><Link to="/quality" className="btn btn-glass">Quality assurance</Link><Link to="/contact" className="btn btn-amber">Request quote <Arrow /></Link></div>
        </div>
      </section>
    </Page>
  );
}
