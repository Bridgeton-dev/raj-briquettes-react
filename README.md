# RAJ Briquettes — React site

Vite + React 18 site for RAJ Briquettes (biomass briquettes & pellets, Bihar).
Motion: GSAP 3.13 (ScrollTrigger, CustomEase, SplitText) + Lenis 1.3.15.
Signature effect: a WebGL "slat" renderer (`src/lib/slats.js`) that redraws photos as vertical lines whose width follows brightness, drawn in on scroll. Falls back to the plain image without WebGL; static under `prefers-reduced-motion`.

```
npm install
npm run dev
npm run build   # -> dist/
```

- Copy and specs: `src/data.js` (taken from the earlier site). **Contact details are placeholders** — replace phone, email, address, GSTIN and the WhatsApp number in `site` when real ones are available.
- Photos: `public/img`. Product/process/field images from the earlier RAJ Briquettes site; the rest from Wikimedia Commons, credited in the footer (`credits` in `src/data.js`).
- Fonts self-hosted in `public/fonts` (Inter Tight, Instrument Serif — SIL OFL).
