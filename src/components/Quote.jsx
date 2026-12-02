import ContactForm from './ContactForm.jsx';
import { WaButton } from './ui.jsx';
import { site, ph, has } from '../data.js';

export default function Quote({ id = 'quote', eyebrow = 'Get a quote', title = <>Let's light up <em>your plant.</em></> }) {
  return (
    <section className="sec quote" id={id}>
      <div className="wrap quote-grid">
        <div className="quote-l">
          <p className="eyebrow eyebrow-l" data-fade>{eyebrow}</p>
          <h2 data-split>{title}</h2>
          <p className="lede lede-l" data-fade>Tell us your boiler or kiln, monthly tonnage and delivery city. We will suggest a suitable fuel and size and send a per-tonne quote.{has(ph.response) && <> We reply to every enquiry within {ph.response}.</>}</p>
          <div className="quote-act" data-fade><WaButton text={`Hello ${site.name}, I'd like a quote for biomass briquettes.`} className="btn btn-amber" /></div>
          {has([ph.phone, ph.email, ph.address, ph.hours]) && (
            <ul className="quote-det" data-fade>
              {[['Phone', ph.phone], ['Email', ph.email], ['Address', ph.address], ['Hours', ph.hours]].filter(([, v]) => has(v)).map(([k, v]) => <li key={k}><span>{k}</span>{v}</li>)}
            </ul>
          )}
        </div>
        <div className="quote-r" data-fade><ContactForm /></div>
      </div>
    </section>
  );
}
