import { Page, PageHero, ProductCards, Compare } from '../components/ui.jsx';
import { CtaBand } from './About.jsx';
import { products, countWord, briquetteCount, pelletCount } from '../data.js';

export default function Products() {
  return (
    <Page>
      <PageHero img="sizes" alt="Hollow cylindrical biomass briquettes in three diameters" eyebrow="Products" title={<>{countWord(products.length)} grades. <em>Made for boilers.</em></>} lede={`${countWord(briquetteCount)} briquette grades and ${countWord(pelletCount).toLowerCase()} pellet grade (white coal), pressed from local crop and wood residue without chemical binders. Open any product for its uses, typical specifications, supply options and FAQs.`} />
      <section className="sec"><div className="wrap"><ProductCards h="h2" /></div></section>
      <section className="sec sec-sand"><div className="wrap"><Compare /></div></section>
      <CtaBand title={<>Not sure which grade? <em>We'll suggest one.</em></>} />
    </Page>
  );
}
