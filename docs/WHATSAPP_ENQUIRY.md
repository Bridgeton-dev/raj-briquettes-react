# HN Greenfuel — WhatsApp enquiry (v6)

Enquire / Get a quote / the quote form now open WhatsApp with a detailed, prefilled message. The visitor only presses **Send**. No backend.

![Enquiry modal: phone (open, errors, sent + fallback) and desktop (open, sent + fallback)](whatsapp-enquiry.jpg)

## 1. Existing files (before v6)

| What | Where | How it worked |
|---|---|---|
| Product data | `src/data.js` → `products` (4 grades: Sawdust briquettes, Rice husk briquettes, Agro-mix briquettes, Biomass pellets), `productOptions`, `feedstocks` (Rice husk, Sawdust, Groundnut shell, Mustard stalk, Cotton stalk, Bagasse) | static array |
| Contact constants | `src/data.js` → `site` (`whatsapp: '91XXXXXXXXXX'`), `ph` placeholders, `waLink()` | wa.me link builder inside data.js |
| "Enquire" buttons | `src/components/ui.jsx` → `ProductCards` (Home, Products pages) | `<Link to="/contact?product=…">` |
| "Get a quote" (product) | `src/pages/ProductDetail.jsx` hero | `<Link to="/contact?product=…">`; "Request trial load" adds `&trial=1` |
| Other "Get a Quote" CTAs | header, mobile menu, footer (`Chrome.jsx`), CtaBand (`About.jsx`), Industries, Manufacturing, FAQ, Pricing | plain links to `/contact` or `#quote` |
| Quote / contact form | `src/components/ContactForm.jsx`, wrapped by `src/components/Quote.jsx` (Home, Contact `#form`, Quality) | validated, then a toast with a "Send on WhatsApp" link (short message) |
| Supplier form | `src/components/SupplierForm.jsx` (/raw-material-suppliers) | already used `waLink()` |
| Floating WhatsApp button | `Chrome.jsx` → `WaFloat` | `waLink()` default text |
| Product → contact prefill | `ContactForm` reads `?product=&size=&trial=&industry=` | kept |

## 2. Files created / modified

**Created**
- `src/lib/whatsapp.js` — the single number constant, `buildWhatsAppMessage`, `waUrl`, `openWhatsApp`, `copyText`, `GENERIC_MSG`.
- `src/lib/enquiry.js` — `openEnquiry(product, trigger)` (tiny window event).
- `src/components/EnquiryModal.jsx` — quick-Enquire modal that reuses `ContactForm`.
- `.env.example` — `VITE_WHATSAPP_NUMBER` placeholder.

**Modified**
- `src/components/ContactForm.jsx` — Raj's fields, validation, WhatsApp send, fallback, localStorage, privacy line.
- `src/data.js` — `site.whatsapp` and `waLink()` now come from `lib/whatsapp.js`; enquiry option lists added.
- `src/components/ui.jsx` — card "Enquire" is now a button that opens the modal (same `btn btn-sm btn-forest` look); `WaIcon` added.
- `src/pages/ProductDetail.jsx` — "Get a quote" opens the modal with the product (same `btn btn-amber` look).
- `src/components/Chrome.jsx` — floating button sends `GENERIC_MSG` (look unchanged).
- `src/App.jsx` — mounts `<EnquiryModal />` next to `<WaFloat />` (no route changes).
- `src/styles.css` — appended v6 block (modal, quantity+unit row, fallback, privacy line).
- `.gitignore` — `.env`, `.env.local`.

### src/lib/whatsapp.js (full)
```js
// WhatsApp enquiry helpers: one source for the business number, the prefilled enquiry message and the wa.me link.
// No backend: the visitor's own WhatsApp opens with the message ready, and they press Send.
//
// The number comes from VITE_WHATSAPP_NUMBER (see .env.example) and falls back to the site placeholder below.
// [PLACEHOLDER: WhatsApp number with country code, digits only, e.g. 91XXXXXXXXXX]
const FALLBACK_NUMBER = '91XXXXXXXXXX';

/** Strip spaces, dashes, brackets and + so wa.me gets digits only. */
export const cleanNumber = (n) => String(n || '').replace(/[\s\-+().]/g, '');

const env = (typeof import.meta !== 'undefined' && import.meta.env) || {};
export const WA_NUMBER = cleanNumber(env.VITE_WHATSAPP_NUMBER || FALLBACK_NUMBER);
/** false while the number is still the placeholder: wa.me then opens without a recipient and the visitor picks the chat. */
export const hasWaNumber = /^\d{10,15}$/.test(WA_NUMBER);

export const GENERIC_MSG = 'Hello HN Greenfuel, I would like to know more about your biomass briquettes and pellets.';

const clean = (v) => (v == null ? '' : String(v).trim());

/**
 * Build the plain-text enquiry message. *Bold* headings use WhatsApp formatting.
 * Empty fields are left out; a section with no filled fields is left out entirely.
 * formData: { product, quantity, unit, frequency, application, location, name, company, phone, email, notes, pageUrl }
 */
export function buildWhatsAppMessage(formData = {}) {
  const f = {};
  Object.keys(formData).forEach((k) => { f[k] = clean(formData[k]); });
  const line = (label, value) => (value ? `${label}: ${value}` : null);
  const section = (title, lines) => {
    const ls = lines.filter(Boolean);
    return ls.length ? [`*${title}*`, ...ls].join('\n') : null;
  };
  const qty = f.quantity ? `${f.quantity}${f.unit ? ` ${f.unit}` : ''}` : '';
  const pageUrl = f.pageUrl || (typeof window !== 'undefined' ? window.location.href : '');

  const blocks = [
    'Hello HN Greenfuel Team,',
    'I would like to enquire about your products. Please find my details below.',
    section('Product Enquiry', [
      line('Product', f.product),
      line('Quantity', qty),
      line('Supply Frequency', f.frequency),
      line('Application', f.application),
      line('Delivery Location', f.location),
    ]),
    section('My Details', [
      line('Name', f.name),
      line('Company', f.company),
      line('Phone', f.phone),
      line('Email', f.email),
    ]),
    f.notes ? `*Additional Notes*\n${f.notes}` : null,
    'Please share the best price, available specifications, and delivery timeline. Thank you.',
    pageUrl ? `(Enquiry sent from: ${pageUrl})` : null,
  ];
  return blocks.filter(Boolean).join('\n\n');
}

/** https://wa.me/<number>?text=<encoded message>. Without a real number the link opens WhatsApp's chat picker. */
export function waUrl(text) {
  const n = hasWaNumber ? WA_NUMBER : '';
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

/**
 * Open WhatsApp in a new tab. Returns { url, opened }.
 * Note: browsers return null from window.open when 'noopener' is set, even when the tab did open,
 * so opened=false means "could not confirm" and the UI shows the manual link + Copy message as a backup.
 */
export function openWhatsApp(text) {
  const url = waUrl(text);
  let w = null;
  try { w = window.open(url, '_blank', 'noopener,noreferrer'); } catch (e) { w = null; }
  return { url, opened: !!w };
}

/** Copy text to the clipboard; falls back to a hidden textarea for older browsers. Resolves true/false. */
export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch (e) { /* fall through */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (e) { return false; }
}
```

### src/lib/enquiry.js (full)
```js
// Tiny event bus for the quick-Enquire modal: any button calls openEnquiry(productName, triggerEl).
export const ENQUIRE_EVENT = 'hng:enquire';
export function openEnquiry(product = '', trigger = null) {
  window.dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: { product, trigger: trigger || document.activeElement } }));
}
```

### src/components/EnquiryModal.jsx (full)
```jsx
import { useEffect, useRef, useState } from 'react';
import ContactForm from './ContactForm.jsx';
import { ENQUIRE_EVENT } from '../lib/enquiry.js';
import { holdScroll } from '../lib/motion.js';

// Quick "Enquire" modal: the same ContactForm, opened with the clicked product pre-selected.
// Esc / ✕ / backdrop close it, Tab stays inside, and focus goes back to the button that opened it.
export default function EnquiryModal() {
  const [state, setState] = useState(null); // { product, n }
  const box = useRef(null);
  const trigger = useRef(null);
  const n = useRef(0);

  useEffect(() => {
    const on = (e) => {
      trigger.current = (e.detail && e.detail.trigger) || null;
      n.current += 1;
      setState({ product: (e.detail && e.detail.product) || '', n: n.current });
    };
    window.addEventListener(ENQUIRE_EVENT, on);
    return () => window.removeEventListener(ENQUIRE_EVENT, on);
  }, []);

  const close = () => setState(null);

  useEffect(() => {
    if (!state) return undefined;
    const root = document.documentElement;
    root.classList.add('emodal-open');
    holdScroll('enquiry', true);
    const focusables = () => [...box.current.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])')]
      .filter((el) => el.offsetParent !== null || el === document.activeElement);
    const key = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
      if (e.key !== 'Tab') return;
      const els = focusables();
      if (!els.length) return;
      const i = els.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); els[els.length - 1].focus(); }
      else if (!e.shiftKey && (i === els.length - 1 || i === -1)) { e.preventDefault(); els[0].focus(); }
    };
    // capture phase so the header's own Esc handler never sees it
    document.addEventListener('keydown', key, true);
    const t = trigger.current;
    return () => {
      document.removeEventListener('keydown', key, true);
      root.classList.remove('emodal-open');
      holdScroll('enquiry', false);
      if (t && document.contains(t)) t.focus({ preventScroll: true });
    };
  }, [state && state.n]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!state) return null;
  return (
    <div className="emodal" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="emodal-box" ref={box} role="dialog" aria-modal="true" aria-labelledby="em-title" data-lenis-prevent>
        <div className="emodal-head">
          <div>
            <p className="eyebrow">Quick enquiry</p>
            <h2 id="em-title" className="h4">{state.product ? <>Enquire about <em>{state.product}</em></> : 'Send an enquiry'}</h2>
          </div>
          <button type="button" className="emodal-x" onClick={close} aria-label="Close enquiry form">×</button>
        </div>
        <ContactForm key={state.n} idp="m" initialProduct={state.product} fromQuery={false} autoFocusFirst />
      </div>
    </div>
  );
}
```

### src/components/ContactForm.jsx (full, rewritten)
```jsx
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
```

### Key diffs (data.js, ui.jsx, ProductDetail.jsx, Chrome.jsx, App.jsx, .gitignore)
```diff
diff --git a/.gitignore b/.gitignore
index 152e36d..239f200 100644
--- a/.gitignore
+++ b/.gitignore
@@ -5,3 +5,5 @@ shots
 ref
 .DS_Store
 ref2
+.env
+.env.local
diff --git a/src/App.jsx b/src/App.jsx
index 9c17d41..d513fae 100644
--- a/src/App.jsx
+++ b/src/App.jsx
@@ -18,6 +18,7 @@ import Contact from './pages/Contact.jsx';
 import { Privacy, Terms } from './pages/Legal.jsx';
 import NotFound from './pages/NotFound.jsx';
 import { products } from './data.js';
+import EnquiryModal from './components/EnquiryModal.jsx';
 
 // per-route <title> and meta description (set on route change below; no extra dependency)
 const titles = {
@@ -157,6 +158,7 @@ export default function App() {
       </main>
       <Footer />
       <WaFloat />
+      <EnquiryModal />
       <div className="curtain" ref={curtain} aria-hidden="true">
         <span className="curtain-mark"><Mark /> HN Greenfuel</span>
       </div>
diff --git a/src/components/Chrome.jsx b/src/components/Chrome.jsx
index b679f85..9cb5cf3 100644
--- a/src/components/Chrome.jsx
+++ b/src/components/Chrome.jsx
@@ -3,6 +3,7 @@ import { Link, NavLink } from 'react-router-dom';
 import { site, ph, routes, mainNav, moreNav, label, footCompany, footExplore, credits, imageNote, waLink, telLink } from '../data.js';
 import { gsap, EASE, prefersReduced, ScrollTrigger, SplitText, holdScroll } from '../lib/motion.js';
 import { Arrow, Mark } from './ui.jsx';
+import { GENERIC_MSG } from '../lib/whatsapp.js';
 
 const lock = (on) => document.documentElement.classList.toggle('lock', on);
 
@@ -183,7 +184,7 @@ export function Footer() {
 
 export function WaFloat() {
   return (
-    <a className="wa-float" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with HN Greenfuel on WhatsApp">
+    <a className="wa-float" href={waLink(GENERIC_MSG)} target="_blank" rel="noopener noreferrer" aria-label="Chat with HN Greenfuel on WhatsApp">
       <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9.9 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.5Z" /></svg>
     </a>
   );
diff --git a/src/components/ui.jsx b/src/components/ui.jsx
index a028feb..9185f42 100644
--- a/src/components/ui.jsx
+++ b/src/components/ui.jsx
@@ -2,6 +2,7 @@ import { useLayoutEffect, useRef, useState } from 'react';
 import { Link } from 'react-router-dom';
 import Photo from './Photo.jsx';
 import { pageFx, ScrollTrigger } from '../lib/motion.js';
+import { openEnquiry } from '../lib/enquiry.js';
 import {
   feedstocks, stats, compareRows, compareBars, compareWhy, compareNote, steps, products, industries,
   impact, impactNote, pricing, faqs, waLink,
@@ -11,6 +12,11 @@ export const Arrow = () => (
   <svg className="arr" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
 );
 
+// WhatsApp glyph (same path as the floating button), inline so no icon dependency is needed
+export const WaIcon = ({ size = 20 }) => (
+  <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" focusable="false" style={{ flex: 'none' }}><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9.9 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.5Z" /></svg>
+);
+
 export const Mark = ({ size = 26 }) => (
   <svg className="mark" viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
     <rect width="32" height="32" rx="8" fill="currentColor" opacity="0.14" />
@@ -193,7 +199,7 @@ export function ProductCards({ list = products, h = 'h3' }) {
             <p className="chips">{p.sizes.map((s) => <span key={s}>{s}</span>)}</p>
             <div className="pcard-act">
               <Link to={`/products/${p.slug}`} className="link">Details &amp; specs <Arrow /></Link>
-              <Link to={`/contact?product=${encodeURIComponent(p.name)}`} className="btn btn-sm btn-forest">Enquire</Link>
+              <button type="button" className="btn btn-sm btn-forest" onClick={(e) => openEnquiry(p.name, e.currentTarget)} aria-haspopup="dialog" aria-label={`Enquire about ${p.name}`}>Enquire</button>
             </div>
           </div>
         </li>
diff --git a/src/data.js b/src/data.js
index ffde0a8..93f69b5 100644
--- a/src/data.js
+++ b/src/data.js
@@ -1,12 +1,14 @@
 // HN Greenfuel (HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED) — site content.
 // Structure adapted from a generic biomass-fuel reference layout; all brand, company and contact facts are the company's own.
 // Contact details are PLACEHOLDERS on purpose. Do not replace them with invented values.
+import { WA_NUMBER, waUrl } from './lib/whatsapp.js';
+
 export const site = {
   name: 'HN Greenfuel',
   legal: 'HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED',
   region: 'Bihar, India',
   phone: '+91 XXXXX XXXXX',
-  whatsapp: '91XXXXXXXXXX', // placeholder; not a valid number, so wa.me opens without a recipient
+  whatsapp: WA_NUMBER, // from VITE_WHATSAPP_NUMBER via src/lib/whatsapp.js; placeholder 91XXXXXXXXXX until set
   email: 'hello@[your-domain].in',
   address: 'Plot [XX], [Industrial Area], [District], Bihar [PIN]',
   gst: 'GSTIN: [XXXXXXXXXXXXXXX]',
@@ -27,10 +29,8 @@ export const ph = {
   map: '[PLACEHOLDER: Google Maps link]',
 };
 
-export const waLink = (text = `Hello ${site.name}, I'd like to enquire about biomass briquettes & pellets.`) => {
-  const n = /^\d{10,15}$/.test(site.whatsapp) ? site.whatsapp : '';
-  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
-};
+// every wa.me link on the site goes through the one number in src/lib/whatsapp.js
+export const waLink = (text = `Hello ${site.name}, I'd like to enquire about biomass briquettes & pellets.`) => waUrl(text);
 export const telLink = () => (/\d{10}/.test(site.phone.replace(/\D/g, '')) ? `tel:${site.phone.replace(/\s/g, '')}` : '/contact');
 
 // ---------- navigation
@@ -183,6 +183,20 @@ export const products = [
   },
 ];
 export const productOptions = [...products.map((p) => p.name), 'Not sure yet — advise me'];
+
+// ---------- WhatsApp enquiry form options (only products and feedstocks already on the site)
+// Rice husk and sawdust are their own products; the other feedstocks go into the agro-mix grade.
+export const enquiryProductGroups = [
+  ['Products', ['Biomass briquettes (any grade)', ...products.map((p) => p.name)]],
+  ['Agro-mix by raw material', feedstocks.filter((f) => !/rice husk|sawdust/i.test(f)).map((f) => `Agro-mix briquettes — ${f.toLowerCase()}`)],
+  ['Other', ['Not sure yet — advise me']],
+];
+export const enquiryProducts = enquiryProductGroups.flatMap(([, o]) => o);
+export const qtyUnits = ['Tonnes', 'Kg', 'Tonnes per month'];
+export const applications = ['Boiler', 'Brick Kiln', 'Furnace', 'Foundry', 'Food Processing', 'Textile', 'Dairy', 'Other'];
+export const frequencies = ['One-time', 'Monthly', 'Regular supply'];
+// /contact?industry=… (Industries page) → closest Application option
+export const industryToApplication = { 'Industrial Boilers': 'Boiler', 'Brick Kilns': 'Brick Kiln', Foundries: 'Foundry', 'Food Processing': 'Food Processing', 'Textile & Dyeing': 'Textile', Dairies: 'Dairy' };
 export const specNote = 'Specifications marked [PLACEHOLDER] will be filled in from lab-tested values. Batch properties depend on raw material and should be checked on a trial load.';
 
 // ---------- industries (how biomass helps each)
diff --git a/src/pages/ProductDetail.jsx b/src/pages/ProductDetail.jsx
index 32a2506..9c67a98 100644
--- a/src/pages/ProductDetail.jsx
+++ b/src/pages/ProductDetail.jsx
@@ -3,6 +3,7 @@ import { Link, useParams } from 'react-router-dom';
 import Photo from '../components/Photo.jsx';
 import { Page, Head, Arrow } from '../components/ui.jsx';
 import { products, specNote } from '../data.js';
+import { openEnquiry } from '../lib/enquiry.js';
 
 const PH = (s) => `[PLACEHOLDER: ${s}]`;
 import NotFound from './NotFound.jsx';
@@ -32,7 +33,7 @@ export default function ProductDetail() {
               </div>
             </div>
             <div className="hero-act" data-fade>
-              <Link to={q(false)} className="btn btn-amber">Get a quote <Arrow /></Link>
+              <button type="button" className="btn btn-amber" onClick={(e) => openEnquiry(p.name, e.currentTarget)} aria-haspopup="dialog">Get a quote <Arrow /></button>
               <Link to={q(true)} className="btn btn-glass">Request trial load</Link>
             </div>
           </div>
```

### CSS added (end of src/styles.css)
```css
/* ---------- WhatsApp enquiry (v6): form additions + quick-Enquire modal. Theme colour #14382a (--forest) only. */
.f > label { color: inherit; }
.f-qty { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 8px; }
.f-qty select { padding-right: 8px; }
.btn-wa-send { gap: 10px; }
.btn[disabled] { opacity: 0.6; cursor: not-allowed; transform: none; }
.f-privacy { font-size: 13px; color: var(--mute); margin: -4px 0 0; text-align: center; }
.f-status:empty { display: none; }
.form-ok b { display: block; line-height: 1.4; }
.f-fallback { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; }
.f-fallback .btn { flex: 1 1 160px; }
.form-ok .f-copied { color: var(--forest); font-weight: 500; }
.form :focus-visible { outline-color: var(--forest); }

.emodal { position: fixed; inset: 0; z-index: 110; display: flex; align-items: flex-end; justify-content: center; background: rgba(14, 42, 31, 0.62); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px); animation: emIn 0.3s var(--ease-out); }
@keyframes emIn { from { opacity: 0; } }
.emodal-box { position: relative; width: 100%; max-height: 92vh; max-height: 92dvh; overflow-y: auto; overscroll-behavior: contain; background: var(--paper); color: var(--ink); border-radius: 22px 22px 0 0; padding: 18px 16px calc(20px + env(safe-area-inset-bottom)); box-shadow: 0 -20px 60px rgba(14, 42, 31, 0.35); animation: emUp 0.4s var(--ease-out); }
@keyframes emUp { from { transform: translateY(40px); } }
@media (min-width: 720px) { .emodal { align-items: center; padding: 24px; } .emodal-box { max-width: 720px; border-radius: 24px; padding: 26px 28px 28px; max-height: 90vh; } }
.emodal-head { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 6px; }
.emodal-head .eyebrow { margin-bottom: 6px; }
.emodal-head h2 { color: var(--forest); margin: 0; }
.emodal-head em { font-family: var(--serif); font-weight: 400; color: var(--forest); }
.emodal-x { margin-left: auto; flex: none; width: 44px; height: 44px; border-radius: 50%; border: 1.5px solid var(--line-2); background: transparent; color: var(--forest); font-size: 24px; line-height: 1; cursor: pointer; }
.emodal-x:hover { border-color: var(--forest); }
.emodal :focus-visible { outline-color: var(--forest); }
.emodal .form { padding: 0; box-shadow: none; background: transparent; border-radius: 0; }
html.emodal-open { overflow: hidden; }
html.emodal-open .wa-float { opacity: 0; pointer-events: none; }
```

### Product dropdown — what was used
Only names already on the site:
- **Products:** Biomass briquettes (any grade), Sawdust briquettes, Rice husk briquettes, Agro-mix briquettes, Biomass pellets.
- **Agro-mix by raw material:** groundnut shell, mustard stalk, cotton stalk, bagasse — all listed in `feedstocks` as inputs to the agro-mix grade, so they appear as "Agro-mix briquettes — <feedstock>", not as new product names.
- Rice husk and sawdust are not repeated (they are their own products). "Not sure yet — advise me" kept from the old form.
- "Biomass Pellets" = the existing "Biomass pellets" product. No pellet variants by raw material were added: the pellet feedstock is still a placeholder on the site.

## 3. Sample message (dummy data)
Dummy data: Ravi Kumar, +91 98765 43210, Rice husk briquettes, 5 Tonnes, Monthly, Patna; Company, Email and Application left empty (skipped).
```
Hello HN Greenfuel Team,

I would like to enquire about your products. Please find my details below.

*Product Enquiry*
Product: Rice husk briquettes
Quantity: 5 Tonnes
Supply Frequency: Monthly
Delivery Location: Patna, Patna, Bihar

*My Details*
Name: Ravi Kumar
Phone: +91 98765 43210

*Additional Notes*
मुझे 5 टन चाहिए & 50% advance?

Please share the best price, available specifications, and delivery timeline. Thank you.

(Enquiry sent from: https://raj-briquettes-react.vercel.app/products)```
Encoded link (start): `https://wa.me/<NUMBER>?text=Hello%20HN%20Greenfuel%20Team%2C%0A%0AI%20would%20like…` — Hindi, `&`, `%` and `?` round-trip exactly through `encodeURIComponent`.

## 4. Testing checklist
Automated (headless Chrome, `tools/enq6.js`, 390×844 and 1280×800; 34/34 pass at each, 35/35 in the build with a test number):
- [x] Enquire on a product card (keyboard Enter) opens the modal; clicked product pre-selected; focus on Full name.
- [x] Every control has a label; all modal tap targets ≥ 44 px; no horizontal overflow.
- [x] Empty submit → inline errors on Full name, Phone, Product, Quantity, Delivery location; focus on the first (Full name).
- [x] Invalid optional email is flagged; empty email is fine.
- [x] Submit button disabled for ~2 s after a click (measured ≈ 2000 ms), then re-enabled.
- [x] Tab ×40 and Shift+Tab stay inside the modal.
- [x] Valid data with Hindi notes `मुझे 5 टन चाहिए & 50% advance?`: `window.open` called once with `'_blank'`, `'noopener,noreferrer'`; decoded text equals the expected message exactly; empty Company/Email/Application lines skipped.
- [x] Success note "WhatsApp is opening with your enquiry. Please press Send to complete."
- [x] localStorage `hng_enquiry_contact` = name/phone/company only; notes never stored.
- [x] `window.open` → null (pop-up blocked): "Open WhatsApp" link (same URL) + "Copy message"; Copy puts the full message on the clipboard and confirms.
- [x] Esc closes, scroll unlocks, the mobile menu stays closed, focus returns to the Enquire button; × closes.
- [x] Product page "Get a quote" opens the modal with that product.
- [x] /contact `?industry=Brick Kilns` → Application "Brick Kiln"; `?product=…&trial=1` prefill still works.
- [x] Floating button sends the generic message and does not overlap the header / menu button.
- [x] Build with `VITE_WHATSAPP_NUMBER="+91 98765-43210"` → link is `https://wa.me/919876543210?text=…` (spaces, dash, + stripped) and no fallback when the tab opens.
- [x] Regression: rbt5 on all 17 routes at 360/390/768/1280 (no errors, no overflow, taps ≥ 44), v5chk at 390/1280 (one h1, meta, alt, heading order, no card overflow), kbd5 (menu trap/Esc, dropdown, skip link): all clean.

Manual, on real devices (worth doing once the real number is set):
- [ ] Android Chrome + iPhone Safari: tap Enquire → Send → the WhatsApp app opens on the HN Greenfuel chat with the text.
- [ ] Desktop: WhatsApp Web / Desktop opens with the text.
- [ ] Leave every optional field empty → only filled lines appear.
- [ ] Notes with Hindi, emoji, `&`, `%`, `#`, line breaks → arrive unchanged.
- [ ] Block pop-ups in the browser → the Open WhatsApp link and Copy message work.

Note: browsers return `null` from `window.open` whenever `noopener` is set, even when the tab opened. So the site cannot truly tell "blocked" from "opened"; it treats `null` as "could not confirm" and shows the Open WhatsApp + Copy message backup under the success note. While the number is still the placeholder, the backup is always shown and says the number is not set yet.

## 5. Summary
**a) What changed**
- One WhatsApp number for the whole site: `VITE_WHATSAPP_NUMBER` → `src/lib/whatsapp.js` → `site.whatsapp`, `waLink()` (header menu, footer, Quote "Chat on WhatsApp", Supplier form) and the floating button.
- `buildWhatsAppMessage(formData)` in its own file, exact structure, *bold* headings, empty fields skipped, page URL appended.
- Quote/contact form: Raj's fields (name, phone/WhatsApp, email, company, product dropdown, quantity + unit, application, delivery location, frequency, notes), inline validation, focus on first error, 2 s disable, "Send Enquiry on WhatsApp" with inline SVG icon, success note, Open WhatsApp + Copy fallback, remembers name/phone/company, privacy line.
- Quick Enquire modal (same form component) from product cards and the product page "Get a quote"; Esc, focus trap, focus return, scroll lock, bottom sheet on phones.
- Floating button sends the generic message.

**b) Not touched**
Routing, theme/palette, fonts, page layouts, animations (preloader, Lenis, GSAP, page transitions), header/menu behaviour, footer, all page content, Quote section left column, Supplier form logic (it already used `waLink`, which now reads the same number), dependencies, `package.json`, `vite.config.js`, `vercel.json`. No `.env` committed.

**c) Placeholders**
- `VITE_WHATSAPP_NUMBER` = [PLACEHOLDER: WhatsApp number with country code, digits only, e.g. 91XXXXXXXXXX] — set it in Vercel → Project → Settings → Environment Variables (Production), then redeploy. Until then wa.me opens without a recipient (the visitor picks the chat) and the form shows the Copy message backup.
- Existing placeholders from v5 are unchanged (phone, email, address, GSTIN, hours, response time, specs); see `docs/CONTENT_UPDATE.md`.
