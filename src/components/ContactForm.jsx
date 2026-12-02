import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { site, ph, productOptions, waLink } from '../data.js';
import { Arrow } from './ui.jsx';

const empty = { name: '', company: '', phone: '', email: '', city: '', product: '', qty: '', msg: '' };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  const ph = v.phone.replace(/[\s\-()+]/g, '').replace(/^91(?=\d{10}$)/, '').replace(/^0(?=\d{10}$)/, '');
  if (!/^[6-9]\d{9}$/.test(ph)) e.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = "That email doesn't look right.";
  if (v.city.trim().length < 2) e.city = 'Please enter your delivery city.';
  if (!v.product) e.product = "Choose a product (or 'Not sure yet').";
  if (v.qty && !(Number(v.qty) > 0)) e.qty = 'Enter tonnes per month as a number.';
  return e;
}

const message = (v) =>
  `Hello ${site.name}, I'd like a quote.\nName: ${v.name}\nCompany: ${v.company || '-'}\nPhone: ${v.phone}\nCity: ${v.city || '-'}\nProduct: ${v.product}\nQty: ${v.qty ? v.qty + ' t/month' : '-'}\n${v.msg}`;

export default function ContactForm() {
  const [v, setV] = useState(empty);
  const [err, setErr] = useState({});
  const [touched, setTouched] = useState({});
  const [toast, setToast] = useState(null);
  const form = useRef(null);
  const timer = useRef(0);

  // /contact?product=…&size=…(&trial=1|&industry=…) pre-fills the form
  const { search } = useLocation();
  useEffect(() => {
    const q = new URLSearchParams(search);
    const product = q.get('product'), size = q.get('size'), trial = q.get('trial'), ind = q.get('industry');
    if (!product && !ind) return;
    const opt = productOptions.includes(product) ? product : `${product} · ${size}`;
    const msg = product ? `${trial ? 'Requesting a trial load of' : 'Interested in'} ${product}${size ? ` (${size})` : ''}.` : `Enquiry for ${ind}.`;
    setV((s) => ({ ...s, product: productOptions.includes(opt) ? opt : s.product, msg }));
    const f = form.current;
    if (f) { f.classList.remove('flash'); void f.offsetWidth; f.classList.add('flash'); }
  }, [search]);

  const set = (k) => (e) => {
    const nv = { ...v, [k]: e.target.value };
    setV(nv);
    if (touched[k]) setErr(validate(nv));
  };
  const blur = (k) => () => { setTouched((t) => ({ ...t, [k]: 1 })); setErr(validate(v)); };
  const field = (k) => ({
    name: k, id: `f-${k}`, value: v[k], onChange: set(k), onBlur: blur(k),
    'aria-invalid': !!(touched[k] && err[k]),
    'aria-describedby': err[k] ? `e-${k}` : undefined,
  });
  const showErr = (k) => (touched[k] && err[k] ? <span className="f-err" id={`e-${k}`}>{err[k]}</span> : null);

  const submit = (e) => {
    e.preventDefault();
    const es = validate(v);
    setErr(es);
    setTouched({ name: 1, phone: 1, email: 1, product: 1, qty: 1, city: 1 });
    if (Object.keys(es).length) {
      const first = form.current.querySelector(`[name="${Object.keys(es)[0]}"]`);
      first && first.focus();
      return;
    }
    clearTimeout(timer.current);
    setToast({ name: v.name.trim().split(' ')[0], text: message(v) });
    timer.current = setTimeout(() => setToast(null), 9000);
    setV(empty);
    setTouched({});
  };

  return (
    <>
      <form className="form" ref={form} onSubmit={submit} noValidate>
        <div className="f-row">
          <label className="f"><span>Name *</span><input {...field('name')} autoComplete="name" placeholder="Your full name" />{showErr('name')}</label>
          <label className="f"><span>Company</span><input {...field('company')} autoComplete="organization" placeholder="Plant / business name" /></label>
        </div>
        <div className="f-row">
          <label className="f"><span>Mobile *</span><input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="98XXX XXXXX" />{showErr('phone')}</label>
          <label className="f"><span>Email</span><input {...field('email')} type="email" inputMode="email" autoComplete="email" placeholder="you@company.in" />{showErr('email')}</label>
        </div>
        <div className="f-row">
          <label className="f">
            <span>Product *</span>
            <select {...field('product')}>
              <option value="">Select a product</option>
              {productOptions.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            {showErr('product')}
          </label>
          <label className="f"><span>Tonnes / month</span><input {...field('qty')} inputMode="decimal" placeholder="e.g. 50" />{showErr('qty')}</label>
        </div>
        <label className="f"><span>Delivery city *</span><input {...field('city')} autoComplete="address-level2" placeholder="e.g. Patna" />{showErr('city')}</label>
        <label className="f"><span>Message</span><textarea {...field('msg')} rows={4} placeholder="Boiler / kiln type, current fuel, anything else" /></label>
        <button className="btn btn-amber btn-block" type="submit">Send enquiry <Arrow /></button>
      </form>
      <div className={`toast${toast ? ' on' : ''}`} role="status" aria-live="polite">
        {toast && (
          <>
            <span className="toast-ic" aria-hidden="true">✓</span>
            <div>
              <b>Thanks, {toast.name} — enquiry ready.</b>
              <p>{site.formConnected ? `We'll get back to you within ${ph.response}.` : 'Online form not connected yet — tap to send it to us on WhatsApp.'}</p>
              {!site.formConnected && <a href={waLink(toast.text)} target="_blank" rel="noopener noreferrer">Send on WhatsApp →</a>}
            </div>
            <button type="button" className="toast-x" aria-label="Dismiss" onClick={() => setToast(null)}>×</button>
          </>
        )}
      </div>
    </>
  );
}

