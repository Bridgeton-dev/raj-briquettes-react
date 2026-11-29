import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText);
gsap.config({ nullTargetWarn: false });

export const EASE = {
  inOut: CustomEase.create('rajInOut', '0.76,0,0.24,1'),
  out: CustomEase.create('rajOut', '0.25,1,0.5,1'),
  in: CustomEase.create('rajIn', '0.5,0,0.75,0'),
};
export const DUR = { s: 0.4, l: 1.2, stagger: 0.1, delayReveal: 0.2 };

export const BP = 992;
export const isDesktop = () => window.innerWidth >= BP;
export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Crossing the 992px breakpoint on resize reloads the page (layouts and pins differ).
export function watchBreakpoint() {
  const start = isDesktop();
  let t;
  const on = () => { clearTimeout(t); t = setTimeout(() => { if (isDesktop() !== start) window.location.reload(); }, 150); };
  window.addEventListener('resize', on);
  return () => window.removeEventListener('resize', on);
}

export function startLenis() {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 2,
    autoRaf: false,
  });
  lenis.on('scroll', ScrollTrigger.update);
  window.__lenis = lenis;
  window.__ST = ScrollTrigger;
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

// Every in-page # link scrolls with lenis.scrollTo(target, {duration: 1.6}) (or natively when Lenis is off).
export function bindAnchors(lenis, onNav) {
  const click = (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    const target = id === '#top' || id === '#' ? 0 : document.querySelector(id);
    if (target === null) return;
    e.preventDefault();
    onNav && onNav();
    if (lenis) { lenis.start(); lenis.scrollTo(target, { duration: 1.6, force: true }); }
    else if (target === 0) window.scrollTo(0, 0);
    else target.scrollIntoView();
    if (id !== '#top') history.replaceState(null, '', id);
  };
  document.addEventListener('click', click);
  return () => document.removeEventListener('click', click);
}

export { gsap, ScrollTrigger, SplitText };
