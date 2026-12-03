import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import Quote from '../components/Quote.jsx';
import GalleryGrid from '../components/GalleryGrid.jsx';
import { Page, Head, Marquee, Stats, Compare, ProcessScroller, ProductCards, IndustryList, ImpactBand, Pricing, FaqList, WaButton, Arrow } from '../components/ui.jsx';
import { heroFacts, faqs, site, products, countWord, briquetteCount, pelletCount } from '../data.js';

export default function Home() {
  return (
    <Page className="home">
      <section className="hero hero-home">
        <div className="hero-media"><Photo name="briquettes" alt="A heap of pressed biomass briquettes" fill eager reveal={false} sizes="100vw" pos="50% 45%" tag={false} /></div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-in">
          <p className="eyebrow eyebrow-l" data-fade><span className="dot" /> HN Greenfuel · Biomass briquettes &amp; pellets · {site.region}</p>
          <h1 data-split>Clean fuel. <em>Real fire.</em></h1>
          <p className="hero-lede" data-fade>Biomass briquettes and pellets from Bihar, made from crop and wood residue. A renewable alternative to coal for industrial boilers, kilns and furnaces.</p>
          <div className="hero-act" data-fade>
            <a href="#quote" className="btn btn-amber">Get a quote <Arrow /></a>
            <Link to="/products" className="btn btn-glass">View products</Link>
            <WaButton text={`Hello ${site.name}, I'd like a quote for biomass briquettes.`} className="btn btn-glass">WhatsApp us</WaButton>
          </div>
          <ul className="facts" data-fade>
            {heroFacts.map(([v, l]) => <li key={l}><b>{v}</b><span>{l}</span></li>)}
          </ul>
        </div>
        <span className="hero-credit">Photo: representative briquettes (credit in footer)</span>
      </section>

      <Marquee />

      <section className="sec why" id="why">
        <div className="wrap">
          <Head eyebrow="Why biomass" title={<>Steady heat for industry. <em>Grown, not mined.</em></>} lede="Four reasons plants switch from coal to biomass briquettes and pellets." />
          <Stats />
          <div className="mt-xl"><Compare /></div>
        </div>
      </section>

      <ProcessScroller />

      <section className="sec sec-sand" id="products">
        <div className="wrap">
          <Head eyebrow="Our products" title={<>{countWord(products.length)} grades. <em>Ready to fire.</em></>} lede={`${countWord(briquetteCount)} briquette grades and ${countWord(pelletCount).toLowerCase()} pellet grade, each made from local crop or wood residue.`} action={<Link to="/products" className="btn btn-line">All products <Arrow /></Link>} />
          <ProductCards />
        </div>
      </section>

      <section className="sec" id="industries">
        <div className="wrap ind-grid">
          <div className="ind-l">
            <Head eyebrow="Industries served" title={<>Wherever there's <em>heat to make.</em></>} lede="Boilers, brick kilns, foundries, food, textile and dairy plants: anywhere a suitable boiler, kiln or furnace now burns coal." />
            <div className="ind-photo"><Photo name="kiln" alt="A rural brick kiln in India" ratio="4 / 3" parallax sizes="(min-width: 1024px) 40vw, 100vw" /></div>
            <Link to="/industries" className="btn btn-line" data-fade>Explore industry compatibility <Arrow /></Link>
          </div>
          <IndustryList />
        </div>
      </section>

      <ImpactBand />

      <section className="sec">
        <div className="wrap">
          <Head eyebrow="Gallery" title={<>Fuel, machinery <em>&amp; dispatch.</em></>} lede="Tap any image to open it full screen. Illustrative images are clearly marked; plant photos will be added." action={<Link to="/gallery" className="btn btn-line">Open full gallery <Arrow /></Link>} />
          <GalleryGrid limit={6} filters={false} />
        </div>
      </section>

      <section className="sec sec-sand"><div className="wrap"><Pricing /></div></section>

      <section className="sec" id="faq">
        <div className="wrap faq-grid">
          <div>
            <Head eyebrow="FAQ" title={<>Questions, <em>answered.</em></>} lede="Short answers on boiler fit, sizes, pricing, trial loads and delivery." />
            <Link to="/faq" className="btn btn-line" data-fade>View all 12 FAQs <Arrow /></Link>
          </div>
          <FaqList items={faqs.slice(0, 6)} />
        </div>
      </section>

      <Quote />
    </Page>
  );
}
