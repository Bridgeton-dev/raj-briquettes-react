import { Page, PageHero, ProductCards, Compare } from '../components/ui.jsx';
import { CtaBand } from './About.jsx';

export default function Products() {
  return (
    <Page>
      <PageHero img="sizes" alt="" eyebrow="Products" title={<>Four grades. <em>Made for boilers.</em></>} lede="White-coal briquettes in 60, 70 and 90 mm logs plus 6 and 8 mm free-flowing pellets. All grades keep moisture below 10%, with no chemical binders." />
      <section className="sec"><div className="wrap"><ProductCards h="h2" /></div></section>
      <section className="sec sec-sand"><div className="wrap"><Compare /></div></section>
      <CtaBand title={<>Not sure which grade? <em>We'll suggest one.</em></>} />
    </Page>
  );
}
