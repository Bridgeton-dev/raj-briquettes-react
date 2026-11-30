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

const titles = {
  '/': 'HN Greenfuel — Biomass briquettes & pellets, Bihar | Clean fuel. Real fire.',
  '/about': 'About — HN Greenfuel',
  '/products': 'Products — Briquettes & pellets | HN Greenfuel',
  '/manufacturing': 'Manufacturing — Seven stages | HN Greenfuel',
  '/quality': 'Quality — HN Greenfuel',
  '/industries': 'Industries we supply — HN Greenfuel',
  '/sustainability': 'Sustainability — HN Greenfuel',
  '/gallery': 'Gallery — HN Greenfuel',
  '/faq': 'FAQ — HN Greenfuel',
  '/raw-material-suppliers': 'Sell raw biomass — HN Greenfuel',
  '/contact': 'Contact & quotes — HN Greenfuel',
  '/privacy': 'Privacy Policy — HN Greenfuel',
  '/terms': 'Terms of Service — HN Greenfuel',
};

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
      if (scrollToHash(a.getAttribute('href'))) e.preventDefault();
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
    document.title = titles[shown.pathname] || (shown.pathname.startsWith('/products/') ? 'Product specifications — HN Greenfuel' : 'HN Greenfuel');
  }, [shown.pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Preloader onDone={() => { holdScroll('preloader', false); releaseGate(); setTimeout(() => scrollToHash(window.location.hash), 500); }} />
      <Header path={shown.pathname} />
      <main id="main" key={shown.pathname}>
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
      <div className="curtain" ref={curtain} aria-hidden="true">
        <span className="curtain-mark"><Mark /> HN Greenfuel</span>
      </div>
    </>
  );
}
