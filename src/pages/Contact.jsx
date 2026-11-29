import { Link } from 'react-router-dom';
import Quote from '../components/Quote.jsx';
import { Page, PageHero } from '../components/ui.jsx';
import { site } from '../data.js';

export default function Contact() {
  return (
    <Page>
      <PageHero img="truck" alt="" short eyebrow="Contact & enquiries" title={<>Request pricing, specs <em>or a trial load.</em></>}
        lede={<>Reach RAJ Briquettes by the enquiry form, email or WhatsApp. Selling crop residue or sawdust? Visit our <Link to="/raw-material-suppliers" className="ul">Raw Material Suppliers</Link> page.</>} />
      <Quote id="form" />
      <section className="sec sec-sand">
        <div className="wrap">
          <p className="eyebrow" data-fade>Location</p>
          <h2 className="h3" data-split>Where to find us</h2>
          <div className="loc" data-fade>
            <p className="loc-addr">{site.address}</p>
            <p className="mute">{site.region} · {site.hours}</p>
            <p className="note">Contact details shown are placeholders. A map link will be added once the plant address is confirmed.</p>
          </div>
        </div>
      </section>
    </Page>
  );
}
