import { Link } from 'react-router-dom';
import { Page, PageHero, FaqList, Arrow } from '../components/ui.jsx';

export default function Faq() {
  return (
    <Page>
      <PageHero img="raw" alt="" eyebrow="Frequently asked questions" title={<>Straight answers for <em>plant buyers.</em></>} lede="What boiler engineers, procurement leads and agro-suppliers usually ask before ordering a trial load or signing a monthly contract." />
      <section className="sec">
        <div className="wrap faq-grid">
          <aside className="faq-side">
            <p className="eyebrow" data-fade>12 practical topics</p>
            <h2 className="h3" data-split>Still unsure about your boiler or burner?</h2>
            <p className="mute" data-fade>Share your furnace model, hourly steam requirement and delivery city — we'll help you pick the right size.</p>
            <Link to="/contact" className="btn btn-amber" data-fade>Ask our team <Arrow /></Link>
          </aside>
          <FaqList />
        </div>
      </section>
    </Page>
  );
}
