import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
gsap.config({ nullTargetWarn: false });
ScrollTrigger.config({ ignoreMobileResize: true });

export const EASE = {
  inOut: CustomEase.create('hnInOut', '0.76,0,0.24,1'),
  out: CustomEase.create('hnOut', '0.25,1,0.5,1'),
  in: CustomEase.create('hnIn', '0.5,0,0.75,0'),
};
export const DUR = { s: 0.4, l: 1.1, stagger: 0.08 };
export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = (n) => Math.round(n).toLocaleString('en-IN');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- Lenis (one instance for the whole app, driven by gsap.ticker — no second rAF loop)
let lenis = null;
const holds = new Set();
function applyHolds() { if (!lenis) return; holds.size ? lenis.stop() : lenis.start(); }
/** hold/release smooth scroll by reason ('preloader' | 'route' | 'menu' | 'lightbox'); scroll runs only when nothing holds it */
export function holdScroll(reason, on) {
  on ? holds.add(reason) : holds.delete(reason);
  applyHolds();
}
export function startLenis() {
  if (lenis || prefersReduced()) return lenis;
  lenis = new Lenis({
    lerp: 0.095,            // gentle, frame-rate independent inertia on wheel/trackpad
    smoothWheel: true,
    syncTouch: false,       // phones keep native touch scrolling + momentum
    wheelMultiplier: 1,
    autoRaf: false,
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  window.__lenis = lenis;
  applyHolds();
  // fonts and late images change layout: refresh trigger positions once they settle
  const refresh = () => ScrollTrigger.refresh();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  if (document.readyState === 'complete') setTimeout(refresh, 0); else window.addEventListener('load', refresh, { once: true });
  return lenis;
}
export const getLenis = () => lenis;
export function scrollToTarget(target, immediate = false) {
  if (lenis) lenis.scrollTo(target, { immediate, force: true, duration: 1.3, offset: typeof target === 'number' ? 0 : -90 });
  else if (typeof target === 'number') window.scrollTo(0, target);
  else target && target.scrollIntoView({ block: 'start' });
}

// ---------- intro gate: page heroes wait for the preloader / route curtain before playing
let gate = Promise.resolve();
let openGate = () => {};
export function closeGate() { gate = new Promise((r) => (openGate = r)); }
export function releaseGate() { openGate(); }
export const afterGate = () => gate;

// ---------- per-page effects, scoped to the page root and reverted on unmount
export function pageFx(root) {
  const reduced = prefersReduced();
  const ctx = gsap.context(() => {}, root);
  let alive = true;
  if (reduced) return () => ctx.revert();

  const q = (s) => [...root.querySelectorAll(s)];

  ctx.add(() => {
    // initial states before first paint
    gsap.set(q('[data-split]'), { autoAlpha: 0 });
    gsap.set(q('[data-fade]'), { y: 26, autoAlpha: 0 });
    q('[data-stagger]').forEach((g) => gsap.set(g.children, { y: 34, autoAlpha: 0 }));
    gsap.set(q('[data-bar]'), { scaleX: 0 });
  });

  (async () => {
    await Promise.race([document.fonts ? document.fonts.ready : null, wait(2500)]);
    if (!alive) return;
    ctx.add(() => build(root, q));
  })();

  return () => { alive = false; ctx.revert(); };
}

function build(root, q) {
  const heroEls = q('.hero [data-split], .hero [data-fade]');

  // ---- headings: masked line reveal (SplitText)
  q('[data-split]').forEach((h) => {
    const inHero = !!h.closest('.hero');
    SplitText.create(h, {
      type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: (self) => {
        gsap.set(h, { autoAlpha: 1 });
        const vars = { yPercent: 110, duration: DUR.l, ease: EASE.out, stagger: DUR.stagger };
        if (inHero) return gated(gsap.from(self.lines, { ...vars, paused: true, delay: 0.05 }));
        return gsap.from(self.lines, { ...vars, scrollTrigger: { trigger: h, start: 'top 90%', once: true } });
      },
    });
  });

  // ---- hero fades wait for the gate
  const heroFades = q('.hero [data-fade]');
  if (heroFades.length) gated(gsap.to(heroFades, { y: 0, autoAlpha: 1, duration: DUR.l, ease: EASE.out, stagger: 0.09, delay: 0.25, paused: true }));

  // ---- hero media: scale-down reveal + scroll parallax
  q('.hero-media img').forEach((img) => {
    gated(gsap.fromTo(img, { scale: 1.18 }, { scale: 1.06, duration: 2.2, ease: EASE.out, paused: true }));
    gsap.to(img.parentElement, { yPercent: 16, ease: 'none', scrollTrigger: { trigger: img.closest('.hero'), start: 'top top', end: 'bottom top', scrub: true } });
  });

  // ---- fades outside the hero, batched
  const fades = q('[data-fade]').filter((el) => !heroEls.includes(el));
  if (fades.length) ScrollTrigger.batch(fades, {
    start: 'top 92%', once: true,
    onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: DUR.l, ease: EASE.out, stagger: 0.08, overwrite: true }),
  });

  // ---- staggered groups (cards, lists)
  q('[data-stagger]').forEach((g) => {
    const kids = [...g.children];
    ScrollTrigger.batch(kids, {
      start: 'top 94%', once: true,
      onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: DUR.l, ease: EASE.out, stagger: 0.09, overwrite: true }),
    });
  });

  // ---- image parallax inside framed photos
  q('[data-parallax] img').forEach((img) => {
    gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  // ---- count-ups
  q('[data-count]').forEach((el) => {
    const final = el.textContent;
    const pre = el.dataset.pre || '';
    const to = +el.dataset.count;
    const from = el.dataset.from ? +el.dataset.from : null;
    const o = { a: 0, b: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 92%', once: true,
      onEnter: () => gsap.to(o, {
        a: from ?? to, b: to, duration: 1.6, ease: EASE.out,
        onUpdate: () => (el.textContent = from !== null ? `${fmt(o.a)}–${fmt(o.b)}` : pre + fmt(o.b)),
        onComplete: () => (el.textContent = final),
      }),
    });
  });

  // ---- stat cards: amber accent line draws and the icon pops in as each card arrives
  q('.scards').forEach((g) => {
    const lines = g.querySelectorAll('.scard-line');
    const icons = g.querySelectorAll('.scard-ic');
    gsap.set(lines, { scaleX: 0 });
    gsap.set(icons, { scale: 0.6, autoAlpha: 0 });
    ScrollTrigger.create({
      trigger: g, start: 'top 90%', once: true,
      onEnter: () => {
        gsap.to(lines, { scaleX: 1, duration: 1.1, ease: EASE.out, stagger: 0.12, delay: 0.25 });
        gsap.to(icons, { scale: 1, autoAlpha: 1, duration: 0.7, ease: 'back.out(2)', stagger: 0.12, delay: 0.15 });
      },
    });
  });

  // ---- bars
  q('[data-bar]').forEach((b) => gsap.to(b, { scaleX: 1, duration: 1.4, ease: EASE.out, scrollTrigger: { trigger: b, start: 'top 94%', once: true } }));

  // ---- marquee loops (speed up with scroll velocity)
  q('.mq-row').forEach((row, i) => {
    const track = row.querySelector('.mq-track');
    const loop = gsap.fromTo(track, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 30, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      trigger: row, start: 'top bottom', end: 'bottom top',
      onToggle: (s) => (s.isActive ? loop.play() : loop.pause()),
      onUpdate: (s) => gsap.to(loop, { timeScale: 1 + Math.min(3, Math.abs(s.getVelocity()) / 700), duration: 0.2, overwrite: true, onComplete: () => gsap.to(loop, { timeScale: 1, duration: 0.8 }) }),
    });
  });

  // ---- horizontal process (desktop, tall enough screens only)
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (min-height: 640px)', () => {
    q('[data-hpin]').forEach((sec) => {
      const track = sec.querySelector('.hp-track');
      const bar = sec.querySelector('.hp-progress i');
      const dist = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: {
          trigger: sec, pin: true, start: 'top top', end: () => `+=${dist()}`, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (s) => bar && (bar.style.transform = `scaleX(${s.progress})`),
        },
      });
    });
  });

  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  // images that finish later must not shift trigger positions
  let t;
  q('img').forEach((img) => !img.complete && img.addEventListener('load', () => { clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 120); }, { once: true }));
}

// play paused hero tweens once the gate opens
function gated(tw) { afterGate().then(() => tw.play()); return tw; }

export { gsap, ScrollTrigger, SplitText };
