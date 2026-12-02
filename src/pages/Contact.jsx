import { Link } from 'react-router-dom';
import Quote from '../components/Quote.jsx';
import { Page, PageHero } from '../components/ui.jsx';
import { site, ph, has } from '../data.js';

export default function Contact() {
  return (
    <Page>
      <PageHero img="truck" alt="Truck being loaded with bagged briquettes" short eyebrow="Contact & enquiries" title={<>Request a quote, specs <em>or a trial load.</em></>}
        lede={<>Use the form, WhatsApp or email.{has(ph.response) && <> We reply within {ph.response}.</>} Selling crop residue or sawdust? Visit our <Link to="/raw-material-suppliers" className="ul">Raw Material Suppliers</Link> page.</>} />
      <Quote id="form" />
      <section className="sec sec-sand">
        <div className="wrap">
          <p className="eyebrow" data-fade>Location</p>
          <h2 className="h3" data-split>Where to find us</h2>
          <div className="loc" data-fade>
            <p className="loc-addr">{has(ph.address) ? ph.address : site.region}</p>
            {has(ph.address) && <p className="mute">{[site.region, ph.hours].filter(has).join(' · ')}</p>}
            {!has(ph.address) && has(ph.hours) && <p className="mute">{ph.hours}</p>}
            {has(ph.map) && <p className="mute">Map: <a className="ul" href={ph.map} target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a></p>}
          </div>
        </div>
      </section>
    </Page>
  );
}
