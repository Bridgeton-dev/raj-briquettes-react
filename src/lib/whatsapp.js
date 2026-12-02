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
