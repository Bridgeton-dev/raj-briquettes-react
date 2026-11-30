# HN Greenfuel — React site

Vite + React 18 + React Router 6 site for HN Greenfuel (HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED — biomass briquettes & pellets, Bihar).
Motion: GSAP 3.13 (ScrollTrigger, CustomEase, SplitText) + Lenis 1.3.15, with `prefers-reduced-motion` support.

## Pages
`/`, `/about`, `/products`, `/products/:slug` (sawdust-briquettes, rice-husk-briquettes, agro-mix-briquettes, biomass-pellets),
`/manufacturing`, `/quality`, `/industries`, `/sustainability`, `/gallery`, `/faq`, `/raw-material-suppliers`, `/contact`, `/privacy`, `/terms`.
`vercel.json` rewrites deep links to `index.html` (SPA).

## Structure
- `src/data.js` — all copy, specs, images and credits. **Contact details are placeholders** — replace phone, email, address, GSTIN and the WhatsApp number in `site` when real ones are available.
- `src/components/Photo.jsx` — every image is a plain `<img>` (srcset, lazy, fixed aspect ratio, `object-fit: cover`). A short CSS "slat" sweep reveals it once on first view, then nothing covers the photo.
- `src/lib/motion.js` — Lenis instance, per-page GSAP effects (SplitText headings, fades, staggered cards, count-ups, bars, marquee, parallax, horizontal process pin on desktop), intro gate for the preloader / route curtain.
- `src/components/Chrome.jsx` — header with "More" dropdown, full-screen numbered mobile menu, footer, preloader (with Skip), floating WhatsApp button.

## Palette
Forest `#14382a`, deep `#0e2a1f`, cream `#f5f0e4`, sand `#ebe4d3`, leaf `#2e6b45`, amber `#e3a33a` (CTAs, dark text `#1c1608`). All text pairs meet WCAG AA.

## Images
`public/img`. Images marked "Illustrative image" (product/process/dispatch visuals) are representative, not plant photos. Real photos are from Wikimedia Commons and credited in the footer (`credits` in `src/data.js`).

```
npm install
npm run dev
npm run build   # -> dist/
```
