import { Link } from 'react-router-dom';
import { Page, PageHero, FaqList, Arrow } from '../components/ui.jsx';

export default function Faq() {
  return (
    <Page>
      <PageHero img="raw" alt="Raw agricultural residues used to make biomass briquettes" eyebrow="Frequently asked questions" title={<>Straight answers for <em>plant buyers.</em></>} lede="What boiler engineers, buyers and raw-material suppliers usually ask before a trial load or a monthly order." />
      <section className="sec">
        <div className="wrap faq-grid">
          <aside className="faq-side">
            <p className="eyebrow" data-fade>12 practical topics</p>
            <h2 className="h3" data-split>Still unsure about your boiler or burner?</h2>
            <p className="mute" data-fade>Share your boiler or furnace type, steam requirement and delivery city, and we will help you choose a fuel and size.</p>
            <Link to="/contact" className="btn btn-amber" data-fade>Ask our team <Arrow /></Link>
          </aside>
          <FaqList />
        </div>
      </section>
    </Page>
  );
}
