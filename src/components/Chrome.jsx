import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { site, ph, routes, mainNav, moreNav, label, footCompany, footExplore, credits, imageNote, waLink, telLink, has } from '../data.js';
import { gsap, EASE, prefersReduced, ScrollTrigger, SplitText, holdScroll } from '../lib/motion.js';
import { Arrow, Mark } from './ui.jsx';
import { GENERIC_MSG } from '../lib/whatsapp.js';

const lock = (on) => document.documentElement.classList.toggle('lock', on);

export function Header({ path }) {
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const moreRef = useRef(null);
  const hovered = useRef(false);
  const burger = useRef(null);
  const moreBtn = useRef(null);

  useEffect(() => { setOpen(false); setMore(false); }, [path]);
  useEffect(() => {
    lock(open);
    holdScroll('menu', open);
    if (open) setHidden(false);
    if (!open && burger.current && document.activeElement && document.activeElement.closest('.menu')) burger.current.focus();
    if (!open) return undefined;
    // keyboard: move focus into the menu once it is visible, and keep Tab inside burger + menu while open
    const focusables = () => [burger.current, ...document.querySelectorAll('#menu a[href], #menu button')].filter(Boolean);
    const t = setTimeout(() => { const f = document.querySelector('#menu .menu-list a'); if (f && document.activeElement === burger.current) f.focus({ preventScroll: true }); }, 120);
    const trap = (e) => {
      if (e.key !== 'Tab') return;
      const els = focusables();
      const i = els.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); els[els.length - 1].focus(); }
      else if (!e.shiftKey && (i === els.length - 1 || i === -1)) { e.preventDefault(); els[0].focus(); }
    };
    document.addEventListener('keydown', trap);
    return () => { clearTimeout(t); document.removeEventListener('keydown', trap); };
  }, [open]);

  // glass + shrink after the hero edge; hide on scroll down, show on scroll up (with a small dead-zone so it never flickers)
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const read = () => {
      raf = 0;
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 40);
      const d = y - last;
      if (y < 120) { setHidden(false); last = y; return; }
      if (Math.abs(d) < 8) return;
      setHidden(d > 0);
      last = y;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => { setHidden(false); }, [path]);

  useEffect(() => {
    const out = (e) => { if (moreRef.current && !moreRef.current.contains(e.target)) setMore(false); };
    const key = (e) => {
      if (e.key !== 'Escape') return;
      // Esc closes the dropdown / menu and hands focus back to the button that opened it
      if (moreRef.current && moreRef.current.contains(document.activeElement) && moreBtn.current) moreBtn.current.focus();
      setMore(false); setOpen(false);
    };
    document.addEventListener('pointerdown', out);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', key); };
  }, []);

  const moreActive = moreNav.includes(path);
  return (
    <>
      <header className={`hdr${scrolled ? ' scrolled' : ''}${hidden && !open && !more ? ' hide' : ''}${open ? ' menu-open' : ''}`} onFocus={() => setHidden(false)}>
        <div className="hdr-in">
          <Link to="/" className="logo" aria-label="HN Greenfuel — home"><Mark /><span><b>HN</b> Greenfuel</span></Link>
          <nav className="nav" aria-label="Main">
            {mainNav.map((p) => <NavLink key={p} to={p} end={p === '/'} className="nav-a"><span className="nav-t"><span data-t={label(p)}>{label(p)}</span></span></NavLink>)}
            <div className={`more${more ? ' open' : ''}`} ref={moreRef} onMouseEnter={() => { hovered.current = true; setMore(true); }} onMouseLeave={() => { hovered.current = false; setMore(false); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setMore(false); }}>
              <button ref={moreBtn} type="button" className={`nav-a more-btn${moreActive ? ' active' : ''}`} aria-expanded={more} aria-controls="more-pop" aria-label={moreActive ? `More pages (current: ${label(path)})` : 'More pages'} onClick={() => { const h = hovered.current; hovered.current = false; setMore((m) => (h ? true : !m)); }}>
                <span className="nav-t"><span data-t="More">More</span></span> <span className="chev" aria-hidden="true">▾</span>
              </button>
              <div className="more-pop" id="more-pop">
                {moreNav.map((p) => <NavLink key={p} to={p} className="more-a" onClick={() => setMore(false)}>{label(p)}<Arrow /></NavLink>)}
              </div>
            </div>
          </nav>
          <Link to="/contact" className="btn btn-amber btn-sm hdr-cta" aria-label="Get a quote — go to the contact page">
            <span>Get a Quote</span>
            <span className="hdr-cta-ar" aria-hidden="true"><Arrow /><Arrow /></span>
          </Link>
          <button ref={burger} type="button" className={`burger${open ? ' x' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
            <span className="burger-t" aria-hidden="true"><span>Menu</span><span>Close</span></span>
            <span className="burger-ic" aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </header>
      <MobileMenu open={open} path={path} close={() => setOpen(false)} />
    </>
  );
}

function MobileMenu({ open, close }) {
  const t = open ? 0 : -1;
  return (
    <>
    {/* dim the page behind the rounded menu panel; a tap outside the panel closes it */}
    <div className={`menu-scrim${open ? ' open' : ''}`} aria-hidden="true" onClick={close} />
    <div id="menu" className={`menu${open ? ' open' : ''}`} role="dialog" aria-modal={open ? 'true' : undefined} aria-label="Site menu" aria-hidden={!open} inert={open ? undefined : ''} data-lenis-prevent>
      <nav className="menu-in" aria-label="Mobile">
        <ol className="menu-list">
          {routes.map(([p, l], i) => (
            <li key={p} style={{ '--i': i }}>
              <NavLink to={p} end={p === '/'} onClick={close} tabIndex={t}>
                <span className="menu-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="menu-mask"><span className="menu-l">{l}</span></span>
                <span className="menu-go" aria-hidden="true"><Arrow /></span>
              </NavLink>
            </li>
          ))}
        </ol>
        <div className="menu-foot" style={{ '--i': routes.length }}>
          <Link to="/contact" className="btn btn-amber btn-block" onClick={close} tabIndex={t}>Get a Quote <Arrow /></Link>
          <div className="menu-2">
            <a className="btn btn-line" href={telLink()} onClick={close} tabIndex={t} aria-label={has(ph.phone) ? `Call us: ${ph.phone}` : 'Call us'}>Call us</a>
            <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener noreferrer" tabIndex={t}>WhatsApp ↗</a>
          </div>
          <div className="menu-legal">
            <span className="menu-legal-n">{site.legal}</span>
            <span>{site.region}{has(ph.phone) && <> · Phone: {ph.phone}</>}</span>
          </div>
        </div>
      </nav>
    </div>
    </>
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
            {[site.phone, site.email, site.address, site.gst, site.hours].filter(has).map((v) => <span key={v}>{v}</span>)}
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
    <a className="wa-float" href={waLink(GENERIC_MSG)} target="_blank" rel="noopener noreferrer" aria-label="Chat with HN Greenfuel on WhatsApp">
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 5c2.1.9 2.9.9 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.6-.5Z" /></svg>
    </a>
  );
}

// Brand preloader: the bars mark draws in, the wordmark rises letter by letter, a thin amber line counts 0→100,
// then the panel wipes up (clip-path) into the hero. The first painted frame already shows the tile, track and counter,
// and the content stays visible while the wipe passes over it — there is never an empty green frame.
export function PreMarkup({ boot }) {
  return (
    <>
      <div className="pre-edge" />
      <div className="pre-panel">
        <div className="pre-stage">
          <div className="pre-center">
            <svg className="pre-mark" viewBox="0 0 64 64" width="72" height="72" aria-hidden="true">
              <rect className="pm-fill" x="2" y="2" width="60" height="60" rx="16" />
              <rect className="pm-tile" x="2" y="2" width="60" height="60" rx="16" pathLength="1" />
              {[[18, 46, 24], [26, 46, 18], [34, 46, 30], [42, 46, 36], [50, 46, 41]].map(([x, y1, y2], i) => (
                <path key={i} className="pm-bar" d={`M${x} ${y1}V${y2}`} pathLength="1" />
              ))}
              <circle className="pm-dot" cx="47" cy="21" r="5" />
            </svg>
            <p className="pre-word" style={boot ? { visibility: 'hidden' } : undefined}><b>HN</b> Greenfuel</p>
            <p className="pre-legal" style={boot ? { visibility: 'hidden' } : undefined}>{site.legal}</p>
            <div className="pre-prog">
              <span className="pre-bar"><i /></span>
              <span className="pre-count"><span className="pre-num">00</span>%</span>
            </div>
          </div>
          <span className="pre-skip-slot" />
        </div>
      </div>
    </>
  );
}

export function Preloader({ onDone }) {
  const el = useRef(null);
  const [gone, setGone] = useState(false);
  const skip = useRef(null);
  useLayoutEffect(() => {
    const root = el.current;
    // the static boot frame (index.html) has been drawing the mark with CSS; read how far it got, then take over
    const boot = document.getElementById('boot');
    let bootElapsed = 0;
    if (boot) {
      const a = boot.querySelector('.pm-tile');
      const anim = a && a.getAnimations ? a.getAnimations()[0] : null;
      if (anim && typeof anim.currentTime === 'number') bootElapsed = anim.currentTime / 1000;
      boot.remove();
    }
    const reduced = prefersReduced();
    const q = (s) => root.querySelector(s);
    const panel = q('.pre-panel'), edge = q('.pre-edge'), center = q('.pre-center');
    const tile = q('.pm-tile'), bars = root.querySelectorAll('.pm-bar'), dot = q('.pm-dot');
    const word = q('.pre-word'), legal = q('.pre-legal'), line = q('.pre-bar i'), num = q('.pre-num'), skipBtn = q('.pre-skip');
    const p = { v: 0 };
    const draw = () => { num.textContent = String(Math.round(p.v)).padStart(2, '0'); line.style.transform = `scaleX(${p.v / 100})`; };
    let done = false;
    let split = null;
    let markTl = null;
    let textTl = null;
    let released = false;
    const release = () => { if (released) return; released = true; if (onDone) onDone(); };

    if (reduced) {
      p.v = 100; draw();
    } else {
      split = SplitText.create(word, { type: 'chars', mask: 'chars' });
      gsap.set(tile, { strokeDashoffset: 1 });
      gsap.set(bars, { strokeDashoffset: 1 });
      gsap.set(dot, { scale: 0, transformOrigin: '50% 50%' });
      gsap.set(split.chars, { yPercent: 110 });
      gsap.set(legal, { autoAlpha: 0, y: 8 });
      gsap.set(skipBtn, { autoAlpha: 0 });
      draw();
      // the mark + progress continue exactly where the static boot frame's CSS animation already is
      markTl = gsap.timeline()
        .to(tile, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' }, 0)
        .to(bars, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out', stagger: 0.07 }, 0.12)
        .to(dot, { scale: 1, duration: 0.5, ease: 'back.out(2.4)' }, 0.5)
        .to(p, { v: 92, duration: 1.15, ease: 'power2.out', onUpdate: draw }, 0);
      if (bootElapsed > 0) markTl.time(Math.min(bootElapsed, 1.1));
      textTl = gsap.timeline({ delay: bootElapsed > 0.3 ? 0 : 0.18 - Math.min(0.18, bootElapsed) })
        .to(split.chars, { yPercent: 0, duration: 0.65, ease: EASE.out, stagger: 0.028 }, 0)
        .to(legal, { autoAlpha: 1, y: 0, duration: 0.5, ease: EASE.out }, 0.32)
        .to(skipBtn, { autoAlpha: 1, duration: 0.4 }, 0.2);
    }

    const finish = () => {
      if (done) return; done = true;
      if (reduced) {
        release();
        gsap.to(root, { autoAlpha: 0, duration: 0.3, ease: 'none', onComplete: () => setGone(true) });
        return;
      }
      // snap the intro to its final pose (content is never faded out before the wipe)
      markTl.progress(1).kill(); textTl.progress(1).kill();
      const vh = window.innerHeight;
      const w = { v: 0 };
      // one value drives the clip-path wipe and the thin amber edge riding on it
      const wipe = () => {
        panel.style.clipPath = `inset(0% 0% ${w.v}% 0%)`;
        edge.style.transform = `translateY(${-w.v}%)`;
      };
      gsap.timeline({ onComplete: () => { setGone(true); requestAnimationFrame(() => ScrollTrigger.refresh()); } })
        .to(p, { v: 100, duration: 0.2, ease: 'power1.out', onUpdate: draw })
        .to(skipBtn, { autoAlpha: 0, duration: 0.2 }, '<')
        .addLabel('wipe', '+=0.04')
        .set(edge, { autoAlpha: 1 }, 'wipe')
        .to(w, { v: 100, duration: 0.75, ease: EASE.inOut, onUpdate: wipe }, 'wipe')
        .to(center, { y: -vh * 0.18, duration: 0.75, ease: EASE.inOut }, 'wipe')
        .add(release, 'wipe+=0.22');
    };
    skip.current = finish;

    const hero = new Promise((r) => {
      const img = document.querySelector('.hero-media img');
      if (!img || (img.complete && img.naturalWidth)) return r();
      img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true });
    });
    const fonts = document.fonts ? document.fonts.ready : null;
    // ready = fonts + hero image + a short minimum (lets the mark finish drawing); never wait past the cap
    Promise.race([
      Promise.all([fonts, hero, new Promise((r) => setTimeout(r, reduced ? 150 : 900))]),
      new Promise((r) => setTimeout(r, reduced ? 600 : 1200)),
    ]).then(finish);
    return () => { if (markTl) markTl.kill(); if (textTl) textTl.kill(); if (split) split.revert(); };
  }, []);
  if (gone) return null;
  return (
    <div className="pre" ref={el} role="status" aria-label="Loading HN Greenfuel">
      <PreMarkup />
      <button type="button" className="pre-skip" onClick={() => skip.current && skip.current()}>Skip</button>
    </div>
  );
}
