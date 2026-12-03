import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { gsap, EASE, prefersReduced, startLenis, scrollToTarget, closeGate, releaseGate, ScrollTrigger, holdScroll, getLenis } from './lib/motion.js';
import { Header, Footer, WaFloat, Preloader } from './components/Chrome.jsx';
import { Mark } from './components/ui.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Products from './pages/Products.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Manufacturing from './pages/Manufacturing.jsx';
import Quality from './pages/Quality.jsx';
import Industries from './pages/Industries.jsx';
import Sustainability from './pages/Sustainability.jsx';
import Gallery from './pages/Gallery.jsx';
import Faq from './pages/Faq.jsx';
import Suppliers from './pages/Suppliers.jsx';
import Contact from './pages/Contact.jsx';
import { Privacy, Terms } from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';
import { productBySlug, specValue, SITE_ORIGIN } from './data.js';
import EnquiryModal from './components/EnquiryModal.jsx';

// per-route <title> and meta description (set on route change below; no extra dependency)
const titles = {
  '/': 'HN Greenfuel — Biomass briquettes & pellets, Bihar | Clean fuel. Real fire.',
  '/about': 'About HN Greenfuel — Biomass fuel maker in Bihar',
  '/products': 'Biomass briquettes & pellets — Products | HN Greenfuel',
  '/manufacturing': 'How briquettes are made — 7-stage process | HN Greenfuel',
  '/quality': 'Quality checks — moisture, ash & density | HN Greenfuel',
  '/industries': 'Industries — boilers, kilns, foundries & more | HN Greenfuel',
  '/sustainability': 'Biomass vs coal — sustainability | HN Greenfuel',
  '/gallery': 'Gallery — briquettes, machinery & raw materials | HN Greenfuel',
  '/faq': 'FAQ — biomass briquettes & pellets | HN Greenfuel',
  '/raw-material-suppliers': 'Sell crop residue & sawdust — Suppliers | HN Greenfuel',
  '/contact': 'Contact & get a quote | HN Greenfuel',
  '/privacy': 'Privacy Policy | HN Greenfuel',
  '/terms': 'Terms of Service | HN Greenfuel',
};
const descs = {
  '/': 'HN Greenfuel makes biomass briquettes and pellets (white coal) in Bihar from rice husk, sawdust, groundnut shell, mustard and cotton stalk and bagasse: a renewable alternative to coal for boilers, kilns and furnaces.',
  '/about': 'About HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED: our mission, values, why we are based in Bihar, and how we turn crop and wood residue into biomass fuel.',
  '/products': 'Sawdust, rice husk, groundnut shell, mustard stalk, cotton stalk, bagasse and agro-mix briquettes and biomass pellets: uses, typical specs and supply options. Request a quote or a trial load.',
  '/manufacturing': 'Sourcing, drying, crushing, densification, cooling, packing and dispatch: how HN Greenfuel makes biomass briquettes and pellets.',
  '/quality': 'How HN Greenfuel checks moisture, ash, calorific value and density on biomass briquettes and pellets, and how to book a trial load.',
  '/industries': 'Biomass briquettes and pellets for industrial boilers, brick kilns, foundries, food processing, textile, dairy, rice mills, hotels and hospitals.',
  '/sustainability': 'Why biomass instead of coal: environmental, cost and handling benefits, a simple biomass vs coal comparison, and how residue buying reduces open burning.',
  '/gallery': 'Photos of biomass briquettes, pellets, raw materials, machinery and dispatch. Illustrative images are clearly labelled.',
  '/faq': 'Answers on boiler compatibility, sizes, pricing, minimum order, trial loads, storage and delivery of biomass briquettes and pellets.',
  '/raw-material-suppliers': 'Farmers, aggregators, rice mills and sawmills: sell rice husk, sawdust, groundnut shell, stalks and bagasse to HN Greenfuel.',
  '/contact': 'Get a quote for biomass briquettes or pellets, ask for specifications or book a trial load with HN Greenfuel, Bihar.',
  '/privacy': 'How HN Greenfuel handles information submitted through this website.',
  '/terms': 'Terms of use for the HN Greenfuel website, enquiries and quotations.',
};
function seo(path) {
  const p = path.startsWith('/products/') ? productBySlug(path.slice('/products/'.length)) : null;
  if (p) {
    const g = (p.specs || []).find((x) => x.key === 'gcv');
    const a = (p.specs || []).find((x) => x.key === 'ash');
    const typ = g && g.min != null && a ? ` Typical GCV ${specValue(g).replace(/^About /, '')}, ash ${specValue(a).replace(/^About /, '')}.` : '';
    return [`${p.titleName} in Bihar: Uses, Specs and Quote | HN Greenfuel`, `${p.name} from HN Greenfuel, Bihar.${typ} Uses, typical specs, storage tips and FAQs. Get a quote or a trial load.`];
  }
  if (titles[path]) return [titles[path], descs[path]];
  return ['Page not found | HN Greenfuel', 'This page could not be found. Browse HN Greenfuel biomass briquettes and pellets or request a quote.'];
}

function scrollToHash(hash, immediate) {
  if (!hash) return false;
  const el = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!el) return false;
  scrollToTarget(el, immediate);
  return true;
}

export default function App() {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const curtain = useRef(null);
  const busy = useRef(false);
  const first = useRef(true);

  // first load: the preloader holds the gate
  useLayoutEffect(() => { closeGate(); holdScroll('preloader', true); }, []);
  useEffect(() => {
    startLenis();
    // plain in-page # links scroll smoothly
    const click = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').length < 2) return;
      if (scrollToHash(a.getAttribute('href'))) {
        e.preventDefault();
        // skip link: move keyboard focus to the main content as well
        if (a.classList.contains('skip')) { const m = document.getElementById('main'); if (m) m.focus({ preventScroll: true }); }
      }
    };
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, []);

  // route change → curtain covers, swap page, jump to top, curtain lifts
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (location.pathname === shown.pathname) {
      setShown(location);
      if (!scrollToHash(location.hash)) { if (location.key !== shown.key && !location.hash) scrollToTarget(0); }
      return;
    }
    document.documentElement.classList.remove('lock');
    const swap = () => {
      setShown(location);
      requestAnimationFrame(() => {
        const l = getLenis();
        if (l) l.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
        requestAnimationFrame(() => { ScrollTrigger.refresh(); setTimeout(() => scrollToHash(location.hash, true), 60); });
      });
    };
    if (prefersReduced()) { swap(); releaseGate(); return; }
    closeGate();
    holdScroll('route', true);
    const c = curtain.current;
    busy.current = true;
    gsap.timeline({ onComplete: () => (busy.current = false) })
      .set(c, { display: 'flex', yPercent: 100 })
      .to(c, { yPercent: 0, duration: 0.55, ease: EASE.inOut })
      .add(swap)
      .to(c, { yPercent: -100, duration: 0.7, ease: EASE.inOut, delay: 0.12 })
      .add(() => { holdScroll('route', false); releaseGate(); }, '-=0.45')
      .set(c, { display: 'none' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  useEffect(() => {
    const [t, d] = seo(shown.pathname);
    document.title = t;
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'description'); document.head.appendChild(m); }
    m.setAttribute('content', d);
    // canonical on the live origin; none on the 404 page
    const known = !!titles[shown.pathname] || (shown.pathname.startsWith('/products/') && !!productBySlug(shown.pathname.slice('/products/'.length)));
    let c = document.querySelector('link[rel="canonical"]');
    if (known) {
      if (!c) { c = document.createElement('link'); c.setAttribute('rel', 'canonical'); document.head.appendChild(c); }
      c.setAttribute('href', SITE_ORIGIN + shown.pathname);
    } else if (c) c.remove();
  }, [shown.pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Preloader onDone={() => { holdScroll('preloader', false); releaseGate(); setTimeout(() => scrollToHash(window.location.hash), 500); }} />
      <Header path={shown.pathname} />
      <main id="main" tabIndex={-1} key={shown.pathname}>
        <Routes location={shown}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/manufacturing" element={<Manufacturing />} />
          <Route path="/quality" element={<Quality />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/raw-material-suppliers" element={<Suppliers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WaFloat />
      <EnquiryModal />
      <div className="curtain" ref={curtain} aria-hidden="true">
        <span className="curtain-mark"><Mark /> HN Greenfuel</span>
      </div>
    </>
  );
}
