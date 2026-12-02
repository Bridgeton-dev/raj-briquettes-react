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
