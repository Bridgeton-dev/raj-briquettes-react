import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Photo from './Photo.jsx';
import { gallery, galleryCats, IMG, credits } from '../data.js';
import { ScrollTrigger, gsap, prefersReduced, holdScroll } from '../lib/motion.js';

export default function GalleryGrid({ limit, filters = true }) {
  const [cat, setCat] = useState('All');
  const [idx, setIdx] = useState(-1);
  const grid = useRef(null);
  const list = (cat === 'All' ? gallery : gallery.filter((g) => g.cat === cat)).slice(0, limit || 99);

  const pick = (c) => {
    if (c === cat) return;
    setCat(c);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (!prefersReduced() && grid.current) gsap.fromTo(grid.current.children, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.04, ease: 'power3.out' });
    });
  };

  return (
    <>
      {filters && (
        <div className="filters" role="group" aria-label="Filter gallery" data-fade>
          {galleryCats.map((c) => (
            <button key={c} type="button" className={c === cat ? 'on' : ''} aria-pressed={c === cat} onClick={() => pick(c)}>
              {c}<span className="cnt">{c === 'All' ? gallery.length : gallery.filter((g) => g.cat === c).length}</span>
            </button>
          ))}
        </div>
      )}
      <ul className="ggrid" ref={grid} data-stagger={filters ? undefined : ''}>
        {list.map((g, i) => (
          <li key={g.img + cat} className="gitem">
            {/* the whole card is the lightbox trigger (native button: Enter / Space open it) */}
            <button type="button" className="gbtn" onClick={() => setIdx(i)} aria-label={`Open image: ${g.t}`} aria-haspopup="dialog">
              <Photo name={g.img} alt={g.alt} ratio="4 / 3" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              <span className="gcap"><span className="gcat">{g.cat}</span><b>{g.t}</b></span>
            </button>
          </li>
        ))}
      </ul>
      {idx > -1 && createPortal(<Lightbox items={list} index={idx} setIndex={setIdx} />, document.body)}
    </>
  );
}

function Lightbox({ items, index, setIndex }) {
  const n = items.length;
  const g = items[index];
  const m = IMG[g.img];
  const box = useRef(null);
  const closeBtn = useRef(null);
  const touch = useRef(null);
  const close = useCallback(() => setIndex(-1), [setIndex]);
  const go = useCallback((d) => setIndex((i) => (i + d + n) % n), [n, setIndex]);

  useEffect(() => {
    const prev = document.activeElement;
    document.documentElement.classList.add('lock'); holdScroll('lightbox', true);
    closeBtn.current && closeBtn.current.focus();
    const key = (e) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab') {
        const f = [...box.current.querySelectorAll('button, a')];
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); document.documentElement.classList.remove('lock'); holdScroll('lightbox', false); prev && prev.focus && prev.focus(); };
  }, [close, go]);

  const c = m.credit !== undefined ? credits[m.credit] : null;
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={`Image viewer: ${g.t}`} ref={box}
      onClick={(e) => e.target === e.currentTarget && close()}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => { if (touch.current === null) return; const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); touch.current = null; }}>
      <div className="lb-bar">
        <span className="lb-count">{String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
        <button ref={closeBtn} type="button" className="lb-x" onClick={close} aria-label="Close viewer">✕</button>
      </div>
      <figure className="lb-fig" key={g.img} onClick={(e) => e.target === e.currentTarget && close()}>
        <img src={`/img/${g.img}.webp`} alt={g.alt} width={m.w} height={m.h} />
        <figcaption>
          <span className="gcat">{g.cat}</span> <b>{g.t}</b>
          <small>{m.label || 'Photo'}{c ? <> · <a href={c.url} target="_blank" rel="noopener noreferrer">{c.by}</a> ({c.lic})</> : null}</small>
        </figcaption>
      </figure>
      <button type="button" className="lb-nav lb-prev" onClick={() => go(-1)} aria-label="Previous image">‹</button>
      <button type="button" className="lb-nav lb-next" onClick={() => go(1)} aria-label="Next image">›</button>
    </div>
  );
}
