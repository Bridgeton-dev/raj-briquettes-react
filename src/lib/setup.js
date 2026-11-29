import { gsap, ScrollTrigger, SplitText, EASE, DUR, isDesktop, prefersReduced, watchBreakpoint, startLenis, bindAnchors } from './motion.js';
import { createSlats } from './slats.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const fmt = (n) => Math.round(n).toLocaleString('en-IN');

export function setupSite({ closeMenu } = {}) {
  const html = document.documentElement;
  const reduced = prefersReduced();
  const desk = isDesktop();
  const off = [];
  let ctx = null, lenis = null, slats = null, alive = true;

  off.push(watchBreakpoint());

  (async () => {
    // --- preloader counter runs while fonts + first textures load
    const countEl = document.querySelector('.pre-count');
    const bar = document.querySelector('.pre-bar i');
    const prog = { v: 0 };
    const draw = () => {
      if (countEl) countEl.textContent = String(Math.round(prog.v)).padStart(2, '0');
      if (bar) bar.style.transform = `scaleX(${prog.v / 100})`;
    };
    const crawl = gsap.to(prog, { v: 88, duration: reduced ? 0.3 : 1.6, ease: EASE.out, onUpdate: draw });

    // Start everything only after the fonts load.
    await Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), wait(4000)]);
    if (!alive) return;

    slats = createSlats({ reduced, mobile: !desk });
    if (!slats) html.classList.add('no-gl');
    const slatEls = [...document.querySelectorAll('[data-slat]')];
    const itemOf = new Map();
    let heroReady = Promise.resolve();
    if (slats) {
      slatEls.forEach((el) => {
        const { it, ready } = slats.add(el);
        itemOf.set(el, it);
        if (el.classList.contains('hero-slat')) heroReady = ready;
      });
      gsap.ticker.add(slats.render);
    }
    await Promise.race([heroReady, wait(3500)]);
    if (!alive) return;
    crawl.kill();
    await new Promise((r) => gsap.to(prog, { v: 100, duration: reduced ? 0.1 : 0.45, ease: EASE.inOut, onUpdate: draw, onComplete: r }));

    if (!reduced) lenis = startLenis();
    off.push(bindAnchors(lenis, closeMenu));

    // stop smooth scroll while the mobile menu is open
    const mo = new MutationObserver(() => {
      if (!lenis) return;
      html.classList.contains('menu-open') ? lenis.stop() : lenis.start();
    });
    mo.observe(html, { attributes: true, attributeFilter: ['class'] });
    off.push(() => mo.disconnect());

    ctx = gsap.context(() => build({ reduced, desk, itemOf, lenis }));
    html.classList.add('ready');
  })();

  return () => {
    alive = false;
    off.forEach((f) => f());
    ctx && ctx.revert();
    if (lenis) lenis.destroy();
    if (slats) { gsap.ticker.remove(slats.render); slats.canvas.remove(); }
  };
}

function build({ reduced, desk, itemOf, lenis }) {
  const html = document.documentElement;
  const pre = document.querySelector('.pre');
  const heroSlat = document.querySelector('.hero-slat');
  const heroItem = heroSlat && itemOf.get(heroSlat);

  // ---------- reduced motion: everything at its final state, no Lenis / scrubs / loops
  if (reduced) {
    gsap.set(pre, { autoAlpha: 0, display: 'none' });
    itemOf.forEach((it) => (it.p = 1));
    if (!desk) trackDots();
    header();
    faqRefresh();
    return;
  }

  // ---------- intro
  const intro = gsap.timeline({ delay: DUR.delayReveal });
  intro.to('.pre-in', { yPercent: -30, autoAlpha: 0, duration: DUR.s * 1.5, ease: EASE.in })
    .to(pre, { yPercent: -100, duration: DUR.l, ease: EASE.inOut }, '-=0.1')
    .set(pre, { display: 'none' });
  if (heroItem) intro.to(heroItem, { p: 1, duration: 2.6, ease: EASE.out }, '-=0.9');

  const heroTitle = document.querySelector('[data-split-hero]');
  if (heroTitle) {
    SplitText.create(heroTitle, {
      type: 'lines,words', mask: 'lines', autoSplit: true,
      onSplit: (self) => intro.from(self.words, { yPercent: 110, duration: DUR.l, ease: EASE.out, stagger: DUR.stagger * 0.6 }, '-=1.9'),
    });
  }
  intro.from('.hero-eyebrow, .hero [data-fade]', { y: 24, autoAlpha: 0, duration: DUR.l, ease: EASE.out, stagger: DUR.stagger }, '-=1.1')
    .from('.hdr', { autoAlpha: 0, duration: DUR.l * 0.8, ease: EASE.out }, '-=1.0')
    .from('.scroll-cue', { autoAlpha: 0, duration: DUR.s }, '-=0.4');

  // ---------- hero parallax on scroll
  gsap.to('.hero-media', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-in', { yPercent: -14, autoAlpha: 0.15, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'center center', end: 'bottom top', scrub: true } });

  header();

  // pin first: triggers further down the page must be measured with the pin spacing in place
  const horizontal = desk ? processPin(itemOf) : null;

  // ---------- section headings: line reveal
  document.querySelectorAll('[data-split]').forEach((h) => {
    SplitText.create(h, {
      type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, {
        yPercent: 105, duration: DUR.l, ease: EASE.out, stagger: DUR.stagger,
        scrollTrigger: { trigger: h, start: 'top 88%', once: true },
      }),
    });
  });

  // ---------- fades / reveals (outside the hero)
  const fades = gsap.utils.toArray('[data-fade], [data-reveal]').filter((el) => !el.closest('.hero'));
  gsap.set(fades, { y: 28, autoAlpha: 0 });
  ScrollTrigger.batch(fades, {
    start: 'top 92%', once: true,
    onEnter: (els) => {
      // a fast jump (anchor link) enters many at once: show the passed ones now, stagger only what is on screen
      const on = els.filter((el) => el.getBoundingClientRect().bottom > 0);
      gsap.set(els.filter((el) => !on.includes(el)), { y: 0, autoAlpha: 1 });
      gsap.to(on, { y: 0, autoAlpha: 1, duration: DUR.l, ease: EASE.out, stagger: Math.min(DUR.stagger, 0.6 / Math.max(1, on.length)), overwrite: true });
    },
  });

  // ---------- slat draw-in, scrubbed by scroll
  itemOf.forEach((it, el) => {
    if (el.classList.contains('hero-slat')) return;
    if (horizontal && el.closest('.pr-track')) return; // handled by the horizontal timeline
    gsap.to(it, {
      p: 1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 96%', end: el.offsetHeight > window.innerHeight * 0.8 ? 'top 15%' : 'center 50%', scrub: 0.8 },
    });
  });
  if (!desk) processMobile();

  // ---------- count-ups
  document.querySelectorAll('.stat-n').forEach((el) => {
    const pre = el.dataset.pre || '';
    const final = el.textContent;
    if (el.dataset.from && el.dataset.to) {
      const a = +el.dataset.from, b = +el.dataset.to, o = { a: 0, b: 0 };
      const dash = final.includes('–') ? '–' : '-';
      ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { a, b, duration: 1.6, ease: EASE.out, onUpdate: () => (el.textContent = `${fmt(o.a)}${dash}${fmt(o.b)}`), onComplete: () => (el.textContent = final) }) });
    } else if (el.dataset.count) {
      const to = +el.dataset.count, o = { v: 0 };
      ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: to, duration: 1.6, ease: EASE.out, onUpdate: () => (el.textContent = pre + fmt(o.v)), onComplete: () => (el.textContent = final) }) });
    }
  });

  // ---------- comparison rows: bars sweep in
  gsap.utils.toArray('.cmp-row[data-row]').forEach((r, i) => {
    gsap.from(r.querySelectorAll('b'), { yPercent: 60, autoAlpha: 0, duration: DUR.l, ease: EASE.out, stagger: DUR.stagger, scrollTrigger: { trigger: r, start: 'top 92%', once: true } });
  });

  // ---------- marquee loops
  gsap.utils.toArray('.mq-row').forEach((row, i) => {
    const track = row.querySelector('.mq-track');
    const loop = gsap.fromTo(track, { xPercent: i ? -33.333 : 0 }, { xPercent: i ? 0 : -33.333, duration: 28, ease: 'none', repeat: -1 });
    ScrollTrigger.create({
      trigger: row, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => gsap.to(loop, { timeScale: 1 + Math.min(4, Math.abs(self.getVelocity()) / 600), duration: 0.2, overwrite: true, onComplete: () => gsap.to(loop, { timeScale: 1, duration: 0.8 }) }),
    });
  });

  // ---------- sustainability parallax
  gsap.fromTo('.sus-media', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.sus', start: 'top bottom', end: 'bottom top', scrub: true } });

  // ---------- footer wordmark
  gsap.from('.ftr-word span', { yPercent: 100, ease: EASE.out, stagger: 0.08, duration: DUR.l, scrollTrigger: { trigger: '.ftr-word', start: 'top 95%', once: true } });

  faqRefresh();
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
}

function processPin(itemOf) {
  const sec = document.querySelector('.process');
  const track = sec.querySelector('.pr-track');
  const dots = [...sec.querySelectorAll('.pr-dots li')];
  const dist = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);
  const tl = gsap.to(track, {
    x: () => -dist(), ease: 'none',
    scrollTrigger: {
      trigger: sec, pin: '.pr-pin', start: 'top top', end: () => `+=${dist()}`, scrub: 0.6,
      invalidateOnRefresh: true, anticipatePin: 1,
      onUpdate: (self) => {
        const k = Math.min(dots.length - 1, Math.floor(self.progress * dots.length * 0.999 + 0.12));
        dots.forEach((d, i) => { d.classList.toggle('on', i <= k); d.classList.toggle('cur', i === k); });
      },
    },
  });
  sec.querySelectorAll('.pr-step').forEach((step) => {
    const el = step.querySelector('[data-slat]');
    const it = el && itemOf.get(el);
    if (it) gsap.to(it, { p: 1, ease: 'none', scrollTrigger: { trigger: step, containerAnimation: tl, start: 'left 98%', end: 'center 55%', scrub: 0.6 } });
    gsap.from(step.querySelector('.pr-txt'), { y: 30, autoAlpha: 0, duration: DUR.l, ease: EASE.out, scrollTrigger: { trigger: step, containerAnimation: tl, start: 'left 85%', once: true } });
  });
  return tl;
}

function trackDots() {
  const dots = [...document.querySelectorAll('.pr-dots li')];
  document.querySelectorAll('.pr-step').forEach((step, i) => {
    ScrollTrigger.create({ trigger: step, start: 'top 60%', end: 'bottom 60%', onToggle: (s) => s.isActive && dots.forEach((d, j) => { d.classList.toggle('on', j <= i); d.classList.toggle('cur', j === i); }) });
  });
}

function processMobile() {
  trackDots();
  document.querySelectorAll('.pr-step').forEach((step) => {
    gsap.from(step.querySelector('.pr-txt'), { y: 30, autoAlpha: 0, duration: DUR.l, ease: EASE.out, scrollTrigger: { trigger: step, start: 'top 80%', once: true } });
  });
}

function header() {
  const hdr = document.querySelector('.hdr');
  let last = 0;
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      const y = self.scroll();
      hdr.classList.toggle('scrolled', y > 40);
      const down = y > last && y > 300;
      hdr.classList.toggle('hide', down && !document.documentElement.classList.contains('menu-open'));
      last = y;
    },
  });
}

function faqRefresh() {
  const list = document.querySelector('.faq-list');
  if (!list) return;
  let t;
  list.addEventListener('transitionend', (e) => {
    if (!e.target.classList.contains('qa-a')) return;
    clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 50);
  });
}
