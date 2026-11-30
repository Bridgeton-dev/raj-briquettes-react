import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { site, routes, mainNav, moreNav, label, footCompany, footExplore, credits, imageNote, waLink, telLink } from '../data.js';
import { gsap, EASE, prefersReduced, ScrollTrigger } from '../lib/motion.js';
import { Arrow, Mark, Stats } from './ui.jsx';

const lock = (on) => document.documentElement.classList.toggle('lock', on);

export function Header({ path }) {
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const moreRef = useRef(null);
  const hovered = useRef(false);
  const burger = useRef(null);

  useEffect(() => { setOpen(false); setMore(false); }, [path]);
  useEffect(() => { lock(open); if (!open && burger.current && document.activeElement && document.activeElement.closest('.menu')) burger.current.focus(); }, [open]);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setHidden(y > last && y > 320);
      last = y;
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    const out = (e) => { if (moreRef.current && !moreRef.current.contains(e.target)) setMore(false); };
    const key = (e) => { if (e.key === 'Escape') { setMore(false); setOpen(false); } };
    document.addEventListener('pointerdown', out);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', key); };
  }, []);

  const moreActive = moreNav.includes(path);
  return (
    <>
      <header className={`hdr${scrolled ? ' scrolled' : ''}${hidden && !open && !more ? ' hide' : ''}`}>
        <div className="hdr-in wrap">
          <Link to="/" className="logo" aria-label="HN Greenfuel — home"><Mark /><span><b>HN</b> Greenfuel</span></Link>
          <nav className="nav" aria-label="Main">
            {mainNav.map((p) => <NavLink key={p} to={p} end={p === '/'} className="nav-a">{label(p)}</NavLink>)}
            <div className={`more${more ? ' open' : ''}`} ref={moreRef} onMouseEnter={() => { hovered.current = true; setMore(true); }} onMouseLeave={() => { hovered.current = false; setMore(false); }}>
              <button type="button" className={`nav-a more-btn${moreActive ? ' active' : ''}`} aria-expanded={more} aria-haspopup="true" onClick={() => { const h = hovered.current; hovered.current = false; setMore((m) => (h ? true : !m)); }}>
                More <span className="chev" aria-hidden="true">▾</span>
              </button>
              <div className="more-pop" role="menu">
                {moreNav.map((p) => <NavLink key={p} to={p} role="menuitem" className="more-a" onClick={() => setMore(false)}>{label(p)}<Arrow /></NavLink>)}
              </div>
            </div>
          </nav>
          <Link to="/contact" className="btn btn-amber btn-sm hdr-cta">Get a Quote</Link>
          <button ref={burger} type="button" className={`burger${open ? ' x' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
            <i /><i />
          </button>
        </div>
      </header>
      <MobileMenu open={open} path={path} close={() => setOpen(false)} />
    </>
  );
}

function MobileMenu({ open, path, close }) {
  return (
    <div id="menu" className={`menu${open ? ' open' : ''}`} aria-hidden={!open} inert={open ? undefined : ''}>
      <div className="menu-in wrap">
        <ol className="menu-list">
          {routes.map(([p, l], i) => (
            <li key={p} style={{ '--i': i }}>
              <NavLink to={p} end={p === '/'} onClick={close} tabIndex={open ? 0 : -1}>
                <span className="menu-n">{String(i + 1).padStart(2, '0')}</span><span className="menu-l">{l}</span>
              </NavLink>
            </li>
          ))}
        </ol>
        <div className="menu-foot" style={{ '--i': routes.length }}>
          <Link to="/contact" className="btn btn-amber btn-block" onClick={close} tabIndex={open ? 0 : -1}>Get a Quote <Arrow /></Link>
          <div className="menu-2">
            <a className="btn btn-line" href={telLink()} onClick={close} tabIndex={open ? 0 : -1}>Call</a>
            <a className="btn btn-line" href={waLink()} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>WhatsApp</a>
          </div>
          <p className="menu-note">Contact details shown are placeholders.</p>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const word = useRef(null);
  useEffect(() => {
    if (prefersReduced()) return;
    const ctx = gsap.context(() => {
      gsap.from(word.current.querySelectorAll('span'), { yPercent: 100, ease: EASE.out, stagger: 0.06, duration: 1.1, scrollTrigger: { trigger: word.current, start: 'top 98%', toggleActions: 'play none none reset' } });
    });
    return () => ctx.revert();
  }, []);
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div className="ftr-brand">
            <Link to="/" className="logo logo-lg"><Mark size={34} /><span><b>HN</b> Greenfuel</span></Link>
            <p className="ftr-legalname">{site.legal}</p>
            <p>Makers of biomass briquettes and pellets from crop and wood residue for industrial boilers, kilns and furnaces. Based in {site.region}.</p>
            <div className="ftr-cta">
              <Link to="/contact" className="btn btn-amber">Get a Quote <Arrow /></Link>
              <a className="btn btn-line" href={waLink()} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
            </div>
          </div>
          <nav className="ftr-col" aria-label="Company"><h3>Company</h3>{footCompany.map((p) => <Link key={p} to={p}>{label(p)}</Link>)}</nav>
          <nav className="ftr-col" aria-label="Explore"><h3>Explore</h3>{footExplore.map((p) => <Link key={p} to={p}>{label(p)}</Link>)}</nav>
          <div className="ftr-col ftr-contact">
            <h3>Contact</h3>
            <span>{site.phone}</span><span>{site.email}</span><span>{site.address}</span><span>{site.gst}</span><span>{site.hours}</span>
            <small>Contact details shown are placeholders.</small>
          </div>
        </div>
        <div className="ftr-word" ref={word} aria-hidden="true">{'HN Greenfuel'.split(' ').map((w) => <span key={w}>{w}</span>)}</div>
        <p className="credits">
          {imageNote} Photos from Wikimedia Commons, adapted (resized, re-encoded):{' '}
          {credits.map((c, i) => (
            <span key={c.url}><a href={c.url} target="_blank" rel="noopener noreferrer">{c.what}</a> by {c.by} ({c.lic}){i < credits.length - 1 ? '; ' : '.'}</span>
          ))}
        </p>
        <div className="ftr-bot">
          <span>© {site.year} {site.legal}. All rights reserved.</span>
          <span className="ftr-legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms &amp; Conditions</Link></span>
        </div>
      </div>
    </footer>
  );
}

export function WaFloat() {
  return (
    <a className="wa-float" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with HN Greenfuel on WhatsApp">
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9.9 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.5Z" /></svg>
    </a>
  );
}

// Preloader cards reuse the Stats component 1:1; the first card's number is the load progress.
const PRE_CARDS = [
  { icon: 'flame', to: 100, display: '0', unit: '%', label: 'Loading HN Greenfuel' },
  { icon: 'drop', pre: '<', to: 10, display: '<0', unit: '%', label: 'Moisture across all grades' },
  { icon: 'leaf', to: 6, display: '0', unit: 'feedstocks', label: 'Agro & wood residues pressed' },
];
const PRE_FINAL = ['100', '<10', '6'];

export function Preloader({ onDone }) {
  const el = useRef(null);
  const [gone, setGone] = useState(false);
  const skip = useRef(null);
  useLayoutEffect(() => {
    const root = el.current;
    const reduced = prefersReduced();
    const cards = [...root.querySelectorAll('.scard')];
    const nums = cards.map((c) => c.querySelector('.scard-n'));
    const lines = cards.map((c) => c.querySelector('.scard-line'));
    const icons = cards.map((c) => c.querySelector('.scard-ic'));
    const head = root.querySelectorAll('.pre-name, .pre-legal');
    const p = { v: 0 };
    const sub = { a: 0, b: 0 };
    const drawP = () => { nums[0].textContent = String(Math.round(p.v)); gsap.set(lines[0], { scaleX: p.v / 100 }); };
    const drawSub = () => { nums[1].textContent = `<${Math.round(sub.a)}`; nums[2].textContent = String(Math.round(sub.b)); };
    const intro = [];
    let done = false;
    const end = () => { if (onDone) onDone(); ScrollTrigger.refresh(); };

    if (reduced) {
      // static final state, then a quick fade
      nums.forEach((n, i) => (n.textContent = PRE_FINAL[i]));
      gsap.set(lines[0], { scaleX: 1 });
    } else {
      // same choreography as the stat cards (pageFx), compressed to fit the load window
      gsap.set(cards, { y: 34, autoAlpha: 0 });
      gsap.set(head, { y: 14, autoAlpha: 0 });
      gsap.set(lines.slice(1), { scaleX: 0 });
      gsap.set(icons, { scale: 0.6, autoAlpha: 0 });
      drawP();
      intro.push(
        gsap.to(head, { y: 0, autoAlpha: 1, duration: 0.6, ease: EASE.out, stagger: 0.06 }),
        gsap.to(cards, { y: 0, autoAlpha: 1, duration: 0.75, ease: EASE.out, stagger: 0.09, delay: 0.05 }),
        gsap.to(icons, { scale: 1, autoAlpha: 1, duration: 0.6, ease: 'back.out(2)', stagger: 0.12, delay: 0.15 }),
        gsap.to(lines.slice(1), { scaleX: 1, duration: 0.9, ease: EASE.out, stagger: 0.12, delay: 0.37 }),
        gsap.to(sub, { a: 10, b: 6, duration: 1.1, ease: EASE.out, delay: 0.2, onUpdate: drawSub }),
        gsap.to(p, { v: 88, duration: 1.05, ease: 'power2.out', delay: 0.1, onUpdate: drawP }),
      );
    }

    const finish = () => {
      if (done) return; done = true;
      if (reduced) {
        gsap.to(root, { autoAlpha: 0, duration: 0.3, ease: 'none', onComplete: () => { end(); setGone(true); } });
        return;
      }
      intro.forEach((t) => t.kill());
      nums[1].textContent = PRE_FINAL[1]; nums[2].textContent = PRE_FINAL[2];
      gsap.set([...cards, ...head, ...icons], { y: 0, autoAlpha: 1, scale: 1 });
      gsap.set(lines.slice(1), { scaleX: 1 });
      const t = gsap.timeline({ onComplete: () => setGone(true) });
      t.to(p, { v: 100, duration: 0.25, ease: EASE.out, onUpdate: drawP })
        .to(cards, { scale: 0.94, y: -10, autoAlpha: 0, duration: 0.32, ease: EASE.in, stagger: 0.05 }, '+=0.05')
        .to(head, { y: -10, autoAlpha: 0, duration: 0.28, ease: EASE.in }, '<')
        .to(root, { yPercent: -100, duration: 0.7, ease: EASE.inOut }, '-=0.1')
        .add(end, '-=0.5');
    };
    skip.current = finish;

    const hero = new Promise((r) => {
      const img = document.querySelector('.hero-media img');
      if (!img || (img.complete && img.naturalWidth)) return r();
      img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true });
    });
    const fonts = document.fonts ? document.fonts.ready : null;
    // ready = fonts + hero image + a short minimum; never wait past the cap
    Promise.race([
      Promise.all([fonts, hero, new Promise((r) => setTimeout(r, reduced ? 150 : 900))]),
      new Promise((r) => setTimeout(r, reduced ? 700 : 1250)),
    ]).then(finish);
    return () => { intro.forEach((t) => t.kill()); };
  }, []);
  if (gone) return null;
  return (
    <div className="pre" ref={el} role="status" aria-label="Loading HN Greenfuel">
      <div className="pre-in">
        <p className="pre-name"><Mark size={30} /> HN Greenfuel</p>
        <p className="pre-legal">{site.legal}</p>
        <div className="pre-cards" aria-hidden="true"><Stats items={PRE_CARDS} dark /></div>
      </div>
      <button type="button" className="pre-skip" onClick={() => skip.current && skip.current()}>Skip</button>
    </div>
  );
}
