import { useRef, useState } from 'react';
import { site, residueTypes, waLink } from '../data.js';
import { Arrow } from './ui.jsx';

const empty = { name: '', org: '', phone: '', email: '', type: '', qty: '', place: '', notes: '' };
function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your name.';
  const ph = v.phone.replace(/[\s\-()+]/g, '').replace(/^91(?=\d{10}$)/, '').replace(/^0(?=\d{10}$)/, '');
  if (!/^[6-9]\d{9}$/.test(ph)) e.phone = 'Enter a valid 10-digit Indian mobile number.';
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) e.email = "That email doesn't look right.";
  if (!v.type) e.type = 'Choose the residue type.';
  if (v.place.trim().length < 2) e.place = 'Please enter your village, town or district.';
  return e;
}
const message = (v) => `Hello ${site.name}, I can supply raw biomass.\nName: ${v.name}\nFarm/Mill: ${v.org || '-'}\nPhone: ${v.phone}\nMaterial: ${v.type}\nMonthly tonnage: ${v.qty || '-'}\nLocation: ${v.place}\n${v.notes}`;

export default function SupplierForm() {
  const [v, setV] = useState(empty);
  const [err, setErr] = useState({});
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(null);
  const form = useRef(null);
  const set = (k) => (e) => { const nv = { ...v, [k]: e.target.value }; setV(nv); if (touched[k]) setErr(validate(nv)); };
  const field = (k) => ({ name: k, id: `s-${k}`, value: v[k], onChange: set(k), onBlur: () => { setTouched((t) => ({ ...t, [k]: 1 })); setErr(validate(v)); }, 'aria-invalid': !!(touched[k] && err[k]), 'aria-describedby': err[k] ? `se-${k}` : undefined });
  const showErr = (k) => (touched[k] && err[k] ? <span className="f-err" id={`se-${k}`}>{err[k]}</span> : null);
  const submit = (e) => {
    e.preventDefault();
    const es = validate(v); setErr(es); setTouched({ name: 1, phone: 1, email: 1, type: 1, place: 1 });
    if (Object.keys(es).length) { const f = form.current.querySelector(`[name="${Object.keys(es)[0]}"]`); f && f.focus(); return; }
    setSent(message(v)); setV(empty); setTouched({});
  };
  return (
    <form className="form" ref={form} onSubmit={submit} noValidate>
      <div className="f-row">
        <label className="f"><span>Full name *</span><input {...field('name')} autoComplete="name" placeholder="Your full name" />{showErr('name')}</label>
        <label className="f"><span>Farm / rice mill / sawmill</span><input {...field('org')} placeholder="Name of farm or mill" /></label>
      </div>
      <div className="f-row">
        <label className="f"><span>Mobile *</span><input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="98XXX XXXXX" />{showErr('phone')}</label>
        <label className="f"><span>Email</span><input {...field('email')} type="email" inputMode="email" placeholder="optional" />{showErr('email')}</label>
      </div>
      <div className="f-row">
        <label className="f"><span>Raw material type *</span>
          <select {...field('type')}><option value="">Select residue type</option>{residueTypes.map((o) => <option key={o}>{o}</option>)}</select>{showErr('type')}
        </label>
        <label className="f"><span>Est. monthly tonnage</span><input {...field('qty')} inputMode="decimal" placeholder="e.g. 20" /></label>
      </div>
      <label className="f"><span>Village / town / district *</span><input {...field('place')} placeholder="e.g. Muzaffarpur" />{showErr('place')}</label>
      <label className="f"><span>Condition &amp; notes</span><textarea {...field('notes')} rows={3} placeholder="Dry or damp, baled or loose, when available" /></label>
      <button className="btn btn-amber btn-block" type="submit">Submit supplier enquiry <Arrow /></button>
      {sent && (
        <div className="form-ok" role="status">
          <b>Thanks — details ready.</b>
          <p>The online form is not connected yet. Send these details to us on WhatsApp:</p>
          <a className="link" href={waLink(sent)} target="_blank" rel="noopener noreferrer">Send on WhatsApp →</a>
        </div>
      )}
    </form>
  );
}
