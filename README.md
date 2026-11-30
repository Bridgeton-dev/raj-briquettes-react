# HN Greenfuel

**HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED**

Marketing website for a maker of biomass briquettes and pellets in Bihar, India. The fuel is pressed from crop and wood residue and replaces coal in industrial boilers, kilns and furnaces.

**Live demo:** https://raj-briquettes-react.vercel.app

![React 18](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Vite 5](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![React Router 6](https://img.shields.io/badge/React_Router-6-CA4245?logo=reactrouter&logoColor=white)
![GSAP 3.13](https://img.shields.io/badge/GSAP-3.13-88CE02?logo=greensock&logoColor=white)
![Lenis 1.3](https://img.shields.io/badge/Lenis-1.3-111111)
![Deployed on Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

![HN Greenfuel home page on desktop](docs/screenshot-desktop.jpg)

<p align="center"><img src="docs/screenshot-mobile-loader.jpg" alt="Mobile home page and the brand preloader" width="640" /></p>

---

## Features

### Pages
A multi-page single-page app with 15 routes:

| Route | Page |
| --- | --- |
| `/` | Home: hero, key specs, comparison with coal, process, products, industries, pricing, FAQ |
| `/about` | Company story and values |
| `/products` | Product range and a briquettes vs pellets comparison table |
| `/products/:slug` | Spec pages: `sawdust-briquettes`, `rice-husk-briquettes`, `agro-mix-briquettes`, `biomass-pellets` |
| `/manufacturing` | The seven production stages on a scroll-driven process line |
| `/quality` | Testing and quality parameters |
| `/industries` | Industries supplied, with deep links (for example `/industries#rice-mills`) |
| `/sustainability` | Environmental impact figures |
| `/gallery` | Filterable gallery with a keyboard-friendly lightbox |
| `/faq` | Frequently asked questions |
| `/raw-material-suppliers` | Form for farmers and mills selling biomass |
| `/contact` | Quote form, pre-filled from product pages |
| `/privacy`, `/terms` | Legal pages |

### Motion
- **Brand preloader**: the bars logo draws in, the wordmark rises letter by letter (SplitText), the legal name fades in and a thin amber line counts from 0 to 100. A clip-path wipe then reveals the hero, and the hero headline starts its reveal straight after. It takes about 2 seconds and has a Skip button. A static first frame in `index.html` means the screen is never blank, even before JavaScript loads.
- **Smooth scrolling**: one Lenis instance runs on `gsap.ticker` and keeps ScrollTrigger in sync. Phones keep native touch scrolling (`syncTouch: false`). Scrolling is paused while the preloader, the route curtain, the mobile menu or the lightbox is open.
- **Page transitions**: a curtain wipe between routes that scrolls back to the top.
- **Scroll effects**: masked line reveals on headings, staggered cards, count-ups, bars, parallax photos, marquee rows that speed up with scroll velocity, and a pinned horizontal process section on desktop.
- **Reduced motion**: with `prefers-reduced-motion` turned on, animations and smooth scrolling are off and all content shows straight away.

### Header
- Transparent over the hero. After scrolling it turns into a blurred cream "glass" bar with a soft shadow and gets a little shorter.
- Hides when you scroll down and comes back when you scroll up.
- Nav links have an animated amber underline and a text roll on hover. A "More" dropdown holds the secondary pages. The amber **Get a Quote** button has a sliding arrow.
- Mobile: a "Menu" pill whose lines morph into an X opens a full-screen menu. Links reveal in a stagger, followed by Quote, Call and WhatsApp buttons, with the legal name at the bottom.

### Responsive and accessible
- Tested from 360 px phones to 1280 px+ desktops, with no horizontal overflow.
- Tap targets are at least 44 px. Focus styles are visible, there is a skip link, and text colour pairs meet WCAG AA contrast.
- The layout uses the dynamic viewport units `svh` and `lvh`, so the mobile browser's address bar doesn't break full-screen sections.

## Tech stack
- [React 18](https://react.dev) + [React Router 6](https://reactrouter.com)
- [Vite 5](https://vitejs.dev)
- [GSAP 3.13](https://gsap.com): ScrollTrigger, SplitText, CustomEase
- [Lenis 1.3](https://github.com/darkroomengineering/lenis) for smooth scrolling
- Plain CSS with custom properties (no CSS framework)
- Self-hosted fonts: Inter Tight and Instrument Serif

## Project structure
```
.
├── index.html               # entry HTML + static first frame of the preloader
├── public/
│   ├── fonts/               # self-hosted woff2 fonts
│   ├── img/                 # optimised .webp photos (full + -sm sizes)
│   └── og.jpg               # social share image
├── src/
│   ├── main.jsx             # React root + BrowserRouter
│   ├── App.jsx              # routes, page-transition curtain, preloader hand-off
│   ├── data.js              # all copy, specs, nav, image credits, contact details
│   ├── styles.css           # design tokens + all styles
│   ├── lib/motion.js        # Lenis instance, scroll holds, per-page GSAP effects, intro gate
│   ├── components/
│   │   ├── Chrome.jsx       # header, mobile menu, footer, preloader, WhatsApp button
│   │   ├── ui.jsx           # shared sections (stats, compare table, pricing, FAQ…)
│   │   ├── ProcessLine.jsx  # scroll-driven 7-stage manufacturing line
│   │   ├── GalleryGrid.jsx  # gallery filters + lightbox
│   │   ├── Photo.jsx        # responsive <img> with a one-time reveal
│   │   └── ContactForm.jsx, SupplierForm.jsx, Quote.jsx
│   └── pages/               # one file per route
├── docs/                    # README screenshots
└── vercel.json              # SPA rewrites + cache headers
```

## Getting started
You need Node.js 18 or newer.

```bash
npm install
npm run dev      # start the dev server at http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build locally
```

## Deployment
The site is deployed on **[Vercel](https://vercel.com)** as a static Vite build:

- Build command: `npm run build`
- Output directory: `dist`
- `vercel.json` rewrites deep links such as `/products/biomass-pellets` to `index.html` so client-side routing works, and sets long-cache headers for `/assets` and `/img`.

## Content notes
- **Contact details are placeholders.** The phone number, email, address, GSTIN and WhatsApp number in `site` (`src/data.js`) are stand-ins. Replace them with the real details before going live.
- Images labelled "Illustrative image" are representative visuals, not photographs of the HN Greenfuel plant.

## Image credits
Photos come from Wikimedia Commons and have been adapted (resized and re-encoded):

- [Briquettes](https://commons.wikimedia.org/wiki/File:Compressed_wood_briquettes_from_bush_biomass_Namibia.jpg) by GIZ Bush Control and Biomass Utilisation Project, CC BY-SA 4.0
- [Rice husk](https://commons.wikimedia.org/wiki/File:Rice_chaffs.jpg) by Green (Wikimedia Commons), CC BY-SA 3.0
- [Sawdust](https://commons.wikimedia.org/wiki/File:Sawdust_pile_at_BBQ_charcoal_factory_in_Springfield,_OR._(15108977618).jpg) by Robert Ashworth, CC BY 2.0
- [Fire](https://commons.wikimedia.org/wiki/File:Fires_wood_flames_burning_embers_coals.jpg) by Jon Sullivan, public domain
- [Embers](https://commons.wikimedia.org/wiki/File:Embers_And_Fire.jpg) by Konstantine Gagua, CC BY-SA 4.0
- [Brick kiln](https://commons.wikimedia.org/wiki/File:India_-_Sights_%26_Culture_-_Rural_Brick_Making_Kiln_01_(4040778938).jpg) by McKay Savage, CC BY 2.0
- [Crop-residue burning](https://commons.wikimedia.org/wiki/File:NP_India_burning_8_(6314802183).jpg) by CIAT, CC BY-SA 2.0

## Licence
© HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED. **All rights reserved.** You may not copy, modify or redistribute the source code, design or content without written permission. The third-party photos listed above remain under their own licences.
