import ContactForm from './ContactForm.jsx';
import { WaButton } from './ui.jsx';
import { site, ph } from '../data.js';

export default function Quote({ id = 'quote', eyebrow = 'Get a quote', title = <>Let's light up <em>your plant.</em></> }) {
  return (
    <section className="sec quote" id={id}>
      <div className="wrap quote-grid">
        <div className="quote-l">
          <p className="eyebrow eyebrow-l" data-fade>{eyebrow}</p>
          <h2 data-split>{title}</h2>
          <p className="lede lede-l" data-fade>Tell us your boiler or kiln, monthly tonnage and delivery city. We will suggest a suitable fuel and size and send a per-tonne quote. We reply to every enquiry within {ph.response}.</p>
          <div className="quote-act" data-fade><WaButton text={`Hello ${site.name}, I'd like a quote for biomass briquettes.`} className="btn btn-amber" /></div>
          <ul className="quote-det" data-fade>
            <li><span>Phone</span>{ph.phone}</li>
            <li><span>Email</span>{ph.email}</li>
            <li><span>Address</span>{ph.address}</li>
            <li><span>Hours</span>{ph.hours}</li>
          </ul>
          <p className="note note-l">Contact details shown are placeholders.</p>
        </div>
        <div className="quote-r" data-fade><ContactForm /></div>
      </div>
    </section>
  );
}
