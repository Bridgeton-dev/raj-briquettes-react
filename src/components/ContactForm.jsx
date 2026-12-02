import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { enquiryProductGroups, enquiryProducts, qtyUnits, applications, frequencies, industryToApplication } from '../data.js';
import { buildWhatsAppMessage, openWhatsApp, copyText, hasWaNumber } from '../lib/whatsapp.js';
import { WaIcon } from './ui.jsx';

// Quote / contact form. Submitting opens WhatsApp with a prefilled enquiry (no backend).
// Used on Home / Contact / Quality (inside <Quote>) and inside the quick-Enquire modal.
const STORE = 'hng_enquiry_contact'; // remembers name, phone and company only (never notes)
const ORDER = ['name', 'phone', 'email', 'company', 'product', 'qty', 'application', 'location', 'frequency', 'notes'];
const blank = { name: '', phone: '', email: '', company: '', product: '', qty: '', unit: qtyUnits[0], application: '', location: '', frequency: '', notes: '' };

function remembered() {
  try {
    const r = JSON.parse(localStorage.getItem(STORE) || 'null');
    if (!r || typeof r !== 'object') return {};
    return { name: String(r.name || ''), phone: String(r.phone || ''), company: String(r.company || '') };
  } catch (e) { return {}; }
}
function remember(v) {
  try { localStorage.setItem(STORE, JSON.stringify({ name: v.name.trim(), phone: v.phone.trim(), company: v.company.trim() })); } catch (e) { /* storage off */ }
}

export function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  const digits = v.phone.replace(/[\s\-()]/g, '').replace(/^\+?91(?=\d{10}$)/, '').replace(/^0(?=\d{10}$)/, '');
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Enter a 10-digit Indian mobile number (optional +91).';
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "That email doesn't look right.";
  if (!v.product) e.product = 'Please choose a product.';
  if (!(Number(v.qty) > 0)) e.qty = 'Enter the quantity as a number.';
  if (v.location.trim().length < 2) e.location = 'Please enter the delivery city, district and state.';
  return e;
}

export default function ContactForm({ idp = 'f', initialProduct = '', fromQuery = true, autoFocusFirst = false }) {
  const start = () => ({ ...blank, ...remembered(), product: enquiryProducts.includes(initialProduct) ? initialProduct : '' });
  const [v, setV] = useState(start);
  const [err, setErr] = useState({});
  const [touched, setTouched] = useState({});
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(null); // { text, url, opened }
  const [copied, setCopied] = useState('');
  const form = useRef(null);
  const busyT = useRef(0);

  // /contact?product=…(&trial=1) or ?industry=… pre-fills the page form (not the modal)
  const { search } = useLocation();
  useEffect(() => {
    if (!fromQuery) return;
    const q = new URLSearchParams(search);
    const product = q.get('product'), size = q.get('size'), trial = q.get('trial'), ind = q.get('industry');
    if (!product && !ind) return;
    const notes = product ? `${trial ? 'Requesting a trial load of' : 'Interested in'} ${product}${size ? ` (${size})` : ''}.` : `Enquiry for ${ind}.`;
    setV((s) => ({
      ...s,
      product: enquiryProducts.includes(product) ? product : s.product,
      application: ind ? industryToApplication[ind] || 'Other' : s.application,
      notes,
    }));
    const f = form.current;
    if (f) { f.classList.remove('flash'); void f.offsetWidth; f.classList.add('flash'); }
  }, [search, fromQuery]);

  useEffect(() => {
    if (!autoFocusFirst || !form.current) return;
    const t = setTimeout(() => { const el = form.current && form.current.querySelector('input,select,textarea'); el && el.focus({ preventScroll: true }); }, 60);
    return () => clearTimeout(t);
  }, [autoFocusFirst]);
  useEffect(() => () => clearTimeout(busyT.current), []);

  const set = (k) => (e) => {
    const nv = { ...v, [k]: e.target.value };
    setV(nv);
    if (touched[k]) setErr(validate(nv));
  };
  // blur only flags fields the visitor actually typed in; empty required fields are flagged on submit.
  // (Flagging an empty field on blur inserts an error line that can shift the submit button away mid-click.)
  const blur = (k) => () => {
    if (!String(v[k]).trim()) return;
    setTouched((t) => ({ ...t, [k]: 1 }));
    setErr(validate(v));
  };
  const id = (k) => `${idp}-${k}`;
  const bad = (k) => !!(touched[k] && err[k]);
  const field = (k, required) => ({
    name: k, id: id(k), value: v[k], onChange: set(k), onBlur: blur(k),
    required: required || undefined,
    'aria-required': required || undefined,
    'aria-invalid': bad(k),
    'aria-describedby': bad(k) ? `${id(k)}-err` : undefined,
  });
  const showErr = (k) => (bad(k) ? <span className="f-err" id={`${id(k)}-err`}>{err[k]}</span> : null);

  const submit = (e) => {
    e.preventDefault();
    if (busy) return;
    // the button stays disabled for 2 s after every click (stops double sends)
    setBusy(true);
    clearTimeout(busyT.current);
    busyT.current = setTimeout(() => setBusy(false), 2000);
    const es = validate(v);
    setErr(es);
    setTouched(Object.fromEntries(ORDER.map((k) => [k, 1])));
    if (Object.keys(es).length) {
      setSent(null);
      const k = ORDER.find((x) => es[x]);
      const el = form.current.querySelector(`[name="${k}"]`);
      el && el.focus();
      return;
    }
    const text = buildWhatsAppMessage({
      product: v.product, quantity: v.qty, unit: v.unit, frequency: v.frequency, application: v.application,
      location: v.location, name: v.name, company: v.company, phone: v.phone, email: v.email, notes: v.notes,
      pageUrl: window.location.href,
    });
    const r = openWhatsApp(text);
    remember(v);
    setCopied('');
    setSent({ text, ...r });
    setV({ ...blank, ...remembered(), product: v.product });
    setTouched({});
  };

  const copy = async () => {
    const ok = await copyText(sent.text);
    setCopied(ok ? 'Message copied. Paste it into WhatsApp and press Send.' : 'Could not copy automatically. Please use Open WhatsApp instead.');
  };

  return (
    <form className="form" ref={form} onSubmit={submit} noValidate aria-label="Enquiry form">
      <div className="f-row">
        <label className="f"><span>Full name *</span><input {...field('name', true)} autoComplete="name" placeholder="Your full name" />{showErr('name')}</label>
        <label className="f"><span>Phone / WhatsApp *</span><input {...field('phone', true)} type="tel" inputMode="tel" autoComplete="tel" placeholder="e.g. 98XXX XXXXX" />{showErr('phone')}</label>
      </div>
      <div className="f-row">
        <label className="f"><span>Email</span><input {...field('email')} type="email" inputMode="email" autoComplete="email" placeholder="you@company.in (optional)" />{showErr('email')}</label>
        <label className="f"><span>Company</span><input {...field('company')} autoComplete="organization" placeholder="Plant / business name (optional)" /></label>
      </div>
      <div className="f-row">
        <label className="f">
          <span>Product *</span>
          <select {...field('product', true)}>
            <option value="">Select a product</option>
            {enquiryProductGroups.map(([g, opts]) => (
              <optgroup key={g} label={g}>{opts.map((o) => <option key={o} value={o}>{o}</option>)}</optgroup>
            ))}
          </select>
          {showErr('product')}
        </label>
        <div className="f">
          <label htmlFor={id('qty')}>Required quantity *</label>
          <div className="f-qty">
            <input {...field('qty', true)} type="number" inputMode="decimal" min="0" step="any" placeholder="e.g. 50" />
            <select name="unit" id={id('unit')} value={v.unit} onChange={set('unit')} aria-label="Quantity unit">
              {qtyUnits.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          {showErr('qty')}
        </div>
      </div>
      <div className="f-row">
        <label className="f">
          <span>Application</span>
          <select {...field('application')}>
            <option value="">Select (optional)</option>
            {applications.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
        <label className="f">
          <span>Frequency</span>
          <select {...field('frequency')}>
            <option value="">Select (optional)</option>
            {frequencies.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </label>
      </div>
      <label className="f"><span>Delivery location (City, District, State) *</span><input {...field('location', true)} autoComplete="address-level2" placeholder="e.g. Patna, Patna, Bihar" />{showErr('location')}</label>
      <label className="f"><span>Additional notes</span><textarea {...field('notes')} rows={3} placeholder="Boiler / kiln type, current fuel, size, packing (optional)" /></label>
      <button className="btn btn-forest btn-block btn-wa-send" type="submit" disabled={busy} aria-disabled={busy || undefined}>
        <WaIcon /> Send Enquiry on WhatsApp
      </button>
      <p className="f-privacy">Your details are shared only with HN Greenfuel via WhatsApp.</p>
      <div className="f-status" role="status" aria-live="polite">
        {sent && (
          <div className="form-ok">
            <b>WhatsApp is opening with your enquiry. Please press Send to complete.</b>
            {(!sent.opened || !hasWaNumber) && (
              <>
                <p>{!hasWaNumber ? 'Our WhatsApp number is not set on this site yet, so WhatsApp will ask you to choose the chat.' : "Didn't open? Your browser may have blocked the pop-up."}</p>
                <div className="f-fallback">
                  <a className="btn btn-sm btn-forest" href={sent.url} target="_blank" rel="noopener noreferrer"><WaIcon size={18} /> Open WhatsApp</a>
                  <button type="button" className="btn btn-sm btn-line" onClick={copy}>Copy message</button>
                </div>
                {copied && <p className="f-copied">{copied}</p>}
              </>
            )}
          </div>
        )}
      </div>
    </form>
  );
}
