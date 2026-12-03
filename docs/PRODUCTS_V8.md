# v8: Biomass vs coal comparison + product detail pages

Scope: only Raj's two tasks. No change to routes, colours, fonts, header, footer, hero design, gallery, floating WhatsApp button, animations, dependencies or build config. Existing components and styles are reused; new CSS is one appended block at the end of `src/styles.css`.

Screenshot montage: `docs/products-v8.jpg` (full size `shots/v8_products.jpg`, git-ignored): comparison at 1280 and 360, the calculator (filled, 1280 + 360), and the sawdust and rice husk pages at 360 (all sections) and 1280.

## 0. Files found and current structure (step 0)

| What | Where (before v8) |
|---|---|
| Comparison section (table + Environment/Cost/Handling cards) | Component `Compare` in `src/components/ui.jsx`; data `compareRows`, `compareBars` (empty), `compareWhy`, `compareNote` in `src/data.js`. Rendered on **`/` (Home, "Why biomass")**, **`/products`** and **`/sustainability`** |
| Product pages | One route `/products/:slug` (already dynamic) → `src/pages/ProductDetail.jsx`; per-route title/meta in `src/App.jsx` (`seo()`) |
| Product data | `products` array in `src/data.js` (cards, product page, enquiry list) |
| Product listing | `ProductCards` in `src/components/ui.jsx` (Home, `/products`, About), grid `.pcards` |
| Enquiry | `src/components/EnquiryModal.jsx` + `ContactForm.jsx` (`initialProduct`), `src/lib/enquiry.js` (`openEnquiry`), `src/lib/whatsapp.js` (`buildWhatsAppMessage`, `waUrl`); option list `enquiryProductGroups` in `data.js` |

Products that existed: **Sawdust briquettes, Rice husk briquettes, Agro-mix briquettes, Biomass pellets** (4). The enquiry list also had "Biomass briquettes (any grade)" and "Agro-mix briquettes — groundnut shell / mustard stalk / cotton stalk / bagasse".

Existing product spec values were all placeholders (`[PLACEHOLDER: kcal/kg]`, `[PLACEHOLDER: ash %]`, `[PLACEHOLDER: diameter]`, pellets feed `[PLACEHOLDER: pellet raw-material mix]`), so they were **not owner content** and were replaced by typical ranges. The intro paragraphs, card one-liners, raw material, "best for", uses and supply lines were real site copy and were **kept**.

## 1. Product slugs now live (8)

| Product | Route | Status |
|---|---|---|
| Sawdust briquettes | `/products/sawdust-briquettes` | existing, rebuilt on the template |
| Rice husk briquettes | `/products/rice-husk-briquettes` | existing, rebuilt |
| Groundnut shell briquettes | `/products/groundnut-shell-briquettes` | **new** |
| Mustard stalk briquettes | `/products/mustard-stalk-briquettes` | **new** |
| Cotton stalk briquettes | `/products/cotton-stalk-briquettes` | **new** |
| Bagasse briquettes | `/products/bagasse-briquettes` | **new** |
| Agro-mix briquettes | `/products/agro-mix-briquettes` | existing, rebuilt |
| Biomass pellets | `/products/biomass-pellets` | existing, rebuilt |

No route change was needed: `/products/:slug` was already dynamic, so the new products are data entries only. `/products`, the Home product grid and About pick them up from data. The `.pcards` grid (1 / 2 / 4 columns) holds 8 cards cleanly (2 rows of 4 on desktop), so no grid fix was needed.

## 2. Changes per file

| File | Change |
|---|---|
| `src/data/products.js` (**new**) | The ONE product data file: fields `slug, name, short, titleName, d (card line), form, rawMaterial, best, heroImage{img,alt,tag?}, intro, overview[2], quickFacts, specs[{key,label,min,max,unit,qual?,text?,verified?}], applications, industries, usageTips[[title,text]], benefits, checkPoints, packaging, faqs[[q,a]], related[slugs]`. Also `specValue()` (formats a range), `RANGE_NOTE`, `orderSteps`, `supplyNote`, `productBySlug()`. `quickFacts` default from the product's own fields (pellets give their own). No imports, so no circular import. |
| `src/data.js` | Imports/re-exports the product file; old placeholder product array removed. `SITE_ORIGIN`, `countWord`, `briquetteCount`, `pelletCount`. Enquiry list: every product name from data; the "Agro-mix — feedstock" options are generated only for feedstocks without their own product (now none, so that group is dropped). `compareRows` rewritten with Raj's rows, `compareWhy` as 3 bullet cards + illustrative example, `compareRangeNote`, `trialLink`. |
| `src/components/ui.jsx` | `Compare`: new rows, stacked mobile layout (explicit table roles + `data-label`), range note under the table, bullet cards with the illustrative example, `CostCalc`, "Request trial load" button. New exports `CostCalc`, `parseNum`, `per1000kcal`, `pctDiff`. `ProductCards`: reads `heroImage` / `rawMaterial`. |
| `src/pages/ProductDetail.jsx` | Rewritten as ONE template (`ProductView`) with 11 sections, each rendered only when its data exists; `productJsonLd()` + `useJsonLd()` (Product + FAQPage, removed on unmount/route change). Hero kept (breadcrumb, eyebrow, H1, intro, Get a quote, Request trial load, image). |
| `src/App.jsx` | `seo()` only: product title "{Name} in Bihar: Uses, Specs and Quote \| HN Greenfuel" and a unique description with that product's GCV/ash; `<link rel="canonical">` on `https://raj-briquettes-react.vercel.app` + path for every known route (removed on 404); `/products` meta lists the 8 products. Routes untouched. |
| `src/pages/Home.jsx`, `src/pages/Products.jsx` | "Four grades / Three briquette grades and one pellet grade" would now be false, so the count comes from data ("Eight grades", "Seven briquette grades and one pellet grade"). Copy only; layout untouched. |
| `src/styles.css` | Appended v8 block: stacked comparison rows < 560px, card bullets/example, calculator grid/output, quick-facts grid, spec table, two-column cards, usage tips, industry chips, "points to check" marker, long CTA label wrap. |
| `docs/PRODUCTS_V8.md`, `docs/products-v8.jpg` | This report and the montage. |
| Tests (`/workspace/work/tools`) | `rbt5.js`, `v5chk.js`, `v7chk.js`: route lists extended with the 4 new product routes. `rbt6v5.js`: template sections + final CTA check. New `v8chk.js` and `v8ssr/` (unit render). |

### 2a. Comparison section

Rows (briquettes | pellets | Indian thermal coal), typical values exactly as Raj gave them:

| Parameter | Biomass briquettes | Biomass pellets | Indian thermal coal |
|---|---|---|---|
| Source | Crop and wood residue | same | Mined fossil fuel |
| Renewable | Yes, residue is produced every season | same | No |
| Typical GCV | About 3,300–4,800 kcal/kg (wood and sawdust high, rice husk low) | Follows the raw material: about 3,300–4,800 kcal/kg | About 3,500–5,500 kcal/kg |
| Typical ash | Sawdust/wood about 1–3%; groundnut shell, mustard and cotton stalk about 3–8%; rice husk about 15–22% | Follows the raw material: about 1–3% for wood, higher for agro-residue | About 25–45% |
| Moisture | About 6–12% | About 6–12% | About 5–15% (varies by storage and grade) |
| Sulphur | Generally below 0.1–0.2% | same | About 0.3–0.8% |
| Form and size | Uniform cylindrical logs | Uniform pellets, 6–10 mm | Irregular lumps with fines |
| Density | About 900–1,200 kg/m³ (piece density) | About 550–700 kg/m³ (bulk density) | Varies by grade and size |
| Carbon source | Biogenic (plant-based, short carbon cycle) | same | Fossil |
| Ash handling | Lower ash volume for wood grades. Rice husk ash is silica-rich and may have uses (bricks, cement blending), subject to local checks | Lower ash volume for wood pellets; agro-residue pellets leave more | Large ash volume to remove and dispose of |
| Best suited for | Boilers, thermic fluid heaters, kilns, furnaces and dryers | … with automatic feeders | Coal-fired systems |

- Table design, the Briquettes/Pellets toggle and the highlighted biomass column are unchanged. The old "Calorific value" placeholder row, "Ash", "Carbon type" and "Size and handling" rows were replaced by the rows above.
- **Mobile (< 560px): stacked layout.** Each row becomes a block: parameter, then the highlighted biomass value (labelled), then coal (labelled). No sideways scroll in the table or the page (tested 360/390). ≥ 560px it is the normal table. Explicit `role` attributes keep table semantics for screen readers when the cells are `display:block`; a hidden `<caption>` names the table.
- Under the table: "Typical ranges for this fuel type. Actual values vary by batch. Test data for your lot available on request."
- Cards: Environment / Cost / Handling, 3 bullets each, with Raj's wording (biogenic carbon, generally lower sulphur, usually less ash than coal, compare cost per unit of heat). Cost carries the formula and a boxed **"Illustrative example, not a quote"**: biomass ₹8,000/t at 4,000 kcal/kg = ₹2.00 per 1,000 kcal; coal ₹10,000/t at 4,500 kcal/kg = ₹2.22 per 1,000 kcal.
- **Calculator "Fuel cost per unit of heat": included** (about 50 lines, no dependencies). Four labelled inputs (biomass ₹/tonne, biomass GCV prefilled 4,000, coal ₹/tonne, coal GCV), each 50px tall. ₹/tonne ÷ kcal/kg = ₹ per 1,000 kcal. Output: ₹ per 1,000 kcal for each and "Biomass is X% lower/higher than coal per unit of heat at these inputs." Empty input → "—"; zero, negative or text → "—" plus "Enter a number above 0." (`aria-invalid`); commas and ₹ are accepted. Never NaN/Infinity. Note: "For comparison only. Not a quote." Results are in an `aria-live` region.
- Footnote kept ("…Ask us for test data on your lot.") plus a **Request trial load** button (`btn btn-amber`, `/contact?product=Biomass briquettes (any grade)&trial=1`, the same prefill link pattern the product hero uses).
- The comparison appears on `/`, `/products` and `/sustainability` (one component), so all three got the update and the calculator.

### 2b. Product template sections (in order)

Hero (kept) → 1 Quick facts (6 cards) → 2 Overview (2 paragraphs) → 3 Typical specifications table (`<th scope>`, standard note, optional "HN Greenfuel tested value: X") → 4 Applications + industries → 5 Usage guidance (compatibility, feeding, air and ash, trial with coal, storage) → 6 Benefits + points to check → 7 Supply and packaging + 8 How to order (3 steps) → 9 FAQs (5–6, accordion + FAQPage JSON-LD) → 10 Related (3 cards) → 11 Final CTA ("Get a quote for {product}" opens the existing enquiry modal with the product pre-selected; "WhatsApp us" uses the existing `buildWhatsAppMessage` with `Product: {name}` and the canonical page URL).

Every section is conditional: a missing or empty field renders nothing (section heading included). Supply/order and CTA always render (shared content).

SEO/A11y: unique title, meta description and canonical per product; exactly one H1; H2 per section, H3 inside cards; Product JSON-LD (name, description, brand HN Greenfuel, category, url, image; **no price, offers, rating or reviews**) + FAQPage, injected in `<head>` per route and removed on route change; WCAG AA checked for the new colour pairs (leaf on tinted cells 5.4:1, mute on sand 5.5:1, leaf chips 5.2:1).

Supply: "Supplied in bags or as loose truckloads" (per product, from existing copy) + "Trial loads are available. We deliver across Bihar and to other states in India; confirm delivery to your location on enquiry." **No MOQ or lead time**: the site only had placeholders for these.

## 3. Per-product table

| Product | Image (reused) | GCV kcal/kg | Ash | Moisture | Sulphur | Density | Size / form | FAQs | Related |
|---|---|---|---|---|---|---|---|---|---|
| Sawdust | `sizes` (existing) | 4,000–4,800 | 1–3% | 6–10% | < 0.1% | 1,000–1,200 kg/m³ piece | logs, size confirmed with quote | 6 | rice husk, groundnut, pellets |
| Rice husk | `stack` (existing) | 3,200–3,800 | 15–22% | 8–12% | < 0.1% | 900–1,200 piece* | logs | 6 | sawdust, agro-mix, groundnut |
| Groundnut shell (new) | `briquettes` (site's CC BY-SA briquette photo), tag "Illustrative image" | 3,800–4,400 | 3–6% | 8–12% | < 0.1% | 900–1,200 piece* | logs | 6 | sawdust, mustard, cotton |
| Mustard stalk (new) | `raw` (raw residues) | 3,800–4,300 | 4–8% | 8–12% | generally < 0.1–0.2%* | 900–1,200 piece* | logs | 6 | cotton, groundnut, bagasse |
| Cotton stalk (new) | `press` (briquetting press) | 3,800–4,300 | 4–8% | 8–12% | generally < 0.1–0.2%* | 900–1,200 piece* | logs | 6 | mustard, groundnut, sawdust |
| Bagasse (new) | `stack` | 3,500–4,200 | 3–10% | 8–12% | generally < 0.1–0.2%* | 900–1,200 piece* | logs | 6 | groundnut, agro-mix, sawdust |
| Agro-mix | `raw` (existing) | 3,500–4,400* | 3–10%* | 8–12%* | generally < 0.1–0.2%* | 900–1,200 piece* | logs | 6 | groundnut, bagasse, cotton |
| Pellets | `pellets` (existing) | follows raw material (3,200–4,800 across grades) | follows raw material | 6–12%* | generally < 0.1–0.2%* | 550–700 kg/m³ bulk | 6–10 mm | 6 | sawdust, agro-mix, groundnut |

`*` = not given per product by Raj; filled from his general comparison ranges or (agro-mix) the envelope of its components. Every product also got: 6 quick facts, 2 overview paragraphs, 4–5 applications, 4–6 industries, 5 usage tips, 3–4 benefits, 2–3 points to check, packaging, 3 related.

Images: no new images were added. Every hero/related image carries the "Illustrative image" label and an alt text starting "Illustrative image: …". `dryer`, `truck` and `flame` were not used. The `briquettes` photo normally shows "Representative photo"; on the groundnut page and its related card the tag is set to "Illustrative image" as asked.

## 4. Numbers to replace with lab values (add `verified: '…'` to the spec row in `src/data/products.js`)

For **each of the 8 products**: GCV, ash, moisture, sulphur, density, size/diameter (briquette diameter and length are not stated anywhere yet), colour/appearance. That is 56 rows; the most important are GCV, ash and moisture, because they also feed the quick facts, overview text, FAQs and meta descriptions (these quote the typical range, not a lab value, and need no change when `verified` is added).

Unsure claims to confirm with the owner:
1. **Whether HN Greenfuel actually sells groundnut shell, mustard stalk, cotton stalk and bagasse as separate grades** (Raj asked for the pages; before v8 these were only inside agro-mix). Cotton stalk availability in Bihar especially.
2. Raj's comparison GCV lower bound (3,300) is above his rice husk range (3,200–3,800). Both used as given; consider "3,200–4,800" in the table.
3. Agro-mix ranges are derived from the component ranges, not given.
4. Sulphur for mustard, cotton, bagasse, agro-mix and pellets, piece density for all briquette grades except sawdust, and pellet moisture use Raj's general ranges.
5. Coal density shows "Varies by grade and size" (Raj gave no number). Coal ash handling "Large ash volume to remove and dispose of" is qualitative.
6. Colour/appearance texts are generic descriptions.
7. Delivery "across Bihar and to other states in India; confirm on enquiry" is from Raj's brief, not from company records.
8. Rice husk "an economical fuel per tonne"; groundnut/mustard/bagasse seasonality lines.
9. The illustrative cost example uses round demo numbers, labelled as such.

Placeholders: the old product placeholders (`PH_CV`, `PH_ASH`, placeholder `sizes`, pellets `feed`) were removed from data because `verified` replaces them. `facts.cvTypical` stays in `facts` (no longer used by the table). No placeholder renders anywhere (v7chk 0 hits).

## 5. Testing

Build passes (`npm run build`). All headless Chrome against `dist/`, scripts in `/workspace/work/tools` (run `source env_rb.sh` first).

- **rbt5** (updated route list): 21 routes × 360 / 390 / 768 / 1280: 0 console/page errors, 0 broken or covered images, 0 page overflow, 0 taps under 44px.
- **v5chk** (updated): 22 routes incl. 404 × 390 / 1280: one H1, meta description present, all alts, no heading jumps, no text overflow in cards.
- **v7chk** (extended with the 4 new routes): 22 routes × 360 / 390 / 768 / 1280: 0 TBC/PLACEHOLDER/XXXX/[your-domain hits (390/1280 text scan), 0 header/hero overlaps, menu clean; gallery part 2 passes.
- **kbd5**: unchanged results vs v7 (menu trap, Esc, Space, scrim, dropdown, skip link). Its "belowHeader: false" line is measured after the menu closes and is identical on the v7 build (checked); v7chk measures the open panel at top 74px under a 66px header.
- **enq6**: 34/34 at 390 and 34/34 at 1280.
- **rbt6v5** (updated for the template): compare toggle (pellets column, new last row), hero Get a quote → modal pre-selected, **v8: all 10 data-pd sections present, final CTA → modal with "Rice husk briquettes", WhatsApp link has the product**, deep hash, back, menu, reduced motion; no errors.
- **v8chk** (new, `tools/v8chk.js`), 192 checks, all pass:
  - a) each of the 8 product pages: 1 H1, all 10 sections, no heading jumps, every `<th>` has `scope`, 4–6 quick facts, 2–3 related, 5–6 FAQs; JSON-LD parses (2 scripts), Product brand HN Greenfuel with no offers/rating/review, FAQPage count = FAQs on page; canonical = live origin + path; title pattern; titles, canonicals and descriptions unique across products and vs `/`, `/products`, `/sustainability`, `/about`; "Illustrative image" labels/alt; range note visible; no NaN/undefined. Client-side route change product → product swaps the JSON-LD; product → `/products` removes it; 404 has no canonical.
  - b) comparison on `/`, `/products`, `/sustainability` at 360/390/768/1280: no page scroll-x, table fits its container (stacked < 560px), 11 rows, min font 13px+; Raj's rows present; range note, Environment/Cost/Handling, "Illustrative example, not a quote", trial button. Calculator at every width: 4 labelled inputs ≥ 44px; initial state "—"; **₹8,000/t + 4,000 kcal/kg → ₹2.00**; coal ₹10,000/t + 4,500 → ₹2.22, "10.0% lower"; "8,000" parses; empty → "—" with no error; 0, "abc", "-5" → "—" with an error; no NaN/Infinity; higher case ₹11,250 → ₹2.81, "26.6% higher".
  - c) every product at 390 and 1280: "Get a quote for {product}" opens the modal with that product selected; the WhatsApp href contains "Product: {name}"; hero Get a quote pre-selects too; the enquiry list on /contact contains all 8 product names.
  - d) banned phrases ("zero emission", "100% carbon neutral", "pollution free", "cheaper than coal") on all 21 routes (text, title, meta, JSON-LD, aria/alt/title/placeholder): 0. Source grep of `src/` and `index.html`: 0.
- **Unit render (empty fields)** (`tools/v8ssr/`: copy `entry.jsx` + `run.mjs` into the project as `.v8ssr/`, `npx vite build --ssr .v8ssr/entry.jsx --outDir .v8ssr/out`, `node .v8ssr/run.mjs`): 55/55. For all 8 products every section renders, one H1, no placeholder/undefined/NaN, JSON-LD valid. Removing each field in turn (quickFacts, overview, specs, applications+industries, usageTips, benefits+checkPoints, faqs, related) removes exactly that section; `applications: []` keeps only the industries card; spec rows without a value hide the table; `verified` shows "HN Greenfuel tested value: X" on that row only and nothing when absent; empty packaging and missing heroImage render cleanly.
- Montage reviewed at full size: fixed two issues found (card bullets inherited the card style; the example label inherited paragraph size) and the FAQ heading wording.

### Manual checklist for Raj
1. Phone (360): `/sustainability` comparison shows stacked rows, biomass highlighted, no sideways scroll. Calculator: enter 8000 / 4000 → ₹2.00.
2. Desktop: table with Briquettes/Pellets toggle; pellets column changes.
3. Open each of the 8 product pages: quick facts, overview, spec table with the note, applications, usage, benefits/checks, supply + 3 steps, FAQs, related, final CTA.
4. "Get a quote for …" opens the form with the product selected; "WhatsApp us" opens WhatsApp with "Product: …".
5. View source in the browser dev tools: one Product and one FAQPage JSON-LD in `<head>`, canonical on the live origin.
6. To add a lab value: in `src/data/products.js`, add `verified: '4,350 kcal/kg'` to that spec row.

## 6. a) Changed / b) Not touched

**a) Changed:** the comparison data and component (rows, mobile stacked layout, cards, range note, calculator, trial button); the product data (new single file, 4 new products, typical ranges, enquiry list from data); the product page template; product SEO (title, description, canonical, JSON-LD); the product-count copy on Home and `/products`; the appended v8 CSS block; test scripts.

**b) Not touched:** routes and routing logic, colours, fonts, header and mobile menu, footer, page heroes (markup/CSS; the product hero keeps its structure and buttons), preloader, gallery and lightbox, floating WhatsApp button, GSAP/Lenis animations and page transitions, the enquiry modal, ContactForm and WhatsApp builder code, `package.json`, Vite and Vercel config.

## 7. Judgment calls
- **Images:** reused only site images (see section 3): 6 images for 8 products, so bagasse shares `stack` with rice husk and mustard shares `raw` with agro-mix. Related products were chosen so that no page shows the same image twice (hero + 3 related cards, checked by script). `briquettes` tag overridden to "Illustrative image".
- **Route changes:** none needed.
- **Calculator:** included (light, no dependencies), on all three pages that show the comparison.
- **MOQ / lead time:** omitted (only placeholders existed).
- **Agro-mix kept** as its own product (real existing grade); its "Agro-mix — feedstock" enquiry options were removed because each feedstock now has its own product (generated automatically: they return if a product is removed).
- **Comparison mobile:** stacked layout chosen over horizontal scroll (11 rows of long text are easier to read stacked).
- **Quick facts heading** is visually hidden (`sr-only` H2) to keep the strip compact; every other section has a visible H2.
- **Pellets** have their own quick facts (GCV/ash "Follows the raw material").
- Product titles in the brief's format use `titleName` ("Agro-mix Briquettes in Bihar: …").

## 8. Deploy and the live domain

- Commit `3695c92` on `main`; Vercel deployment `dpl_CmCpiHs1rnVaF6Y8fHoWY2k4cAv3` **READY** (bundle `index-0QVFs_QY.js`, same as the tested build).
- **Domain finding:** the Vercel project's only domain is now **https://briquettes.vercel.app** (200 on `/`, `/sustainability` and the product routes, serving v8). **https://raj-briquettes-react.vercel.app now returns Vercel 404**: that domain is no longer attached to the project. v8 did not change any domain setting; it was changed outside this work.
- As instructed, canonical URLs and JSON-LD use `https://raj-briquettes-react.vercel.app`, which currently 404s. **Decide which origin is the real one**: either re-attach `raj-briquettes-react.vercel.app` in Vercel → Project → Domains, or change the single constant `SITE_ORIGIN` in `src/data.js` to `https://briquettes.vercel.app` (or the final custom domain) and redeploy.

## Appendix A: `src/pages/ProductDetail.jsx` (full)

```jsx
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import { Page, Head, Arrow, FaqList, WaIcon } from '../components/ui.jsx';
import { productBySlug, specValue, orderSteps, supplyNote, RANGE_NOTE, SITE_ORIGIN, has } from '../data.js';
import { openEnquiry } from '../lib/enquiry.js';
import { buildWhatsAppMessage, waUrl } from '../lib/whatsapp.js';
import NotFound from './NotFound.jsx';

// ONE template for every /products/:slug page. All content comes from src/data/products.js.
// Every section renders only when its field has data; an empty or missing field renders nothing.
const list = (a) => (Array.isArray(a) ? a.filter(has) : []);
const pairs = (a) => (Array.isArray(a) ? a.filter((x) => Array.isArray(x) && has(x[0]) && has(x[1])) : []);

/** Product + FAQPage JSON-LD for this route; removed again when the page unmounts (route change). */
export function productJsonLd(p) {
  const url = `${SITE_ORIGIN}/products/${p.slug}`;
  const out = [{
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.intro,
    brand: { '@type': 'Brand', name: 'HN Greenfuel' },
    category: 'Biomass fuel',
    url,
    ...(p.heroImage && p.heroImage.img ? { image: `${SITE_ORIGIN}/img/${p.heroImage.img}.webp` } : {}),
  }];
  const faqs = pairs(p.faqs);
  if (faqs.length) {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  }
  return out;
}

function useJsonLd(p) {
  useEffect(() => {
    if (!p) return undefined;
    const nodes = productJsonLd(p).map((d) => {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-route-ld', p.slug);
      s.textContent = JSON.stringify(d);
      document.head.appendChild(s);
      return s;
    });
    return () => nodes.forEach((n) => n.remove());
  }, [p]);
}

export default function ProductDetail() {
  const { slug } = useParams();
  const p = productBySlug(slug);
  useJsonLd(p);
  if (!p) return <NotFound />;
  return <ProductView p={p} />;
}

export function ProductView({ p }) {
  const sizes = list(p.sizes);
  const [size, setSize] = useState(sizes[0] || '');
  const trialTo = `/contact?product=${encodeURIComponent(p.name)}&trial=1`;
  const quickFacts = pairs(p.quickFacts);
  const overview = list(p.overview);
  const specs = (p.specs || []).filter((s) => has(specValue(s)));
  const applications = list(p.applications);
  const industries = list(p.industries);
  const tips = pairs(p.usageTips);
  const benefits = list(p.benefits);
  const checks = list(p.checkPoints);
  const faqs = pairs(p.faqs);
  const related = list(p.related).map((s) => productBySlug(s)).filter(Boolean).slice(0, 3);
  const hero = p.heroImage || {};
  const waHref = waUrl(buildWhatsAppMessage({ product: p.name, pageUrl: `${SITE_ORIGIN}/products/${p.slug}` }));
  let band = 0; // alternate plain / sand backgrounds for the sections that render
  const bg = () => ((band++) % 2 ? 'sec sec-sand' : 'sec');

  return (
    <Page>
      <section className="hero hero-plain hero-pd">
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-in pd-grid">
          <div className="pd-l">
            <nav className="crumbs" aria-label="Breadcrumb" data-fade><Link to="/">Home</Link><span>/</span><Link to="/products">Products</Link><span>/</span><span aria-current="page">{p.short}</span></nav>
            <p className="eyebrow eyebrow-l" data-fade>Biomass fuel · HN Greenfuel</p>
            <h1 data-split>{p.name}</h1>
            {has(p.intro) && <p className="hero-lede" data-fade>{p.intro}</p>}
            {sizes.length > 0 && <div className="sizepick" data-fade>
              <p id="sz">Available sizes</p>
              <div className="seg seg-l" role="radiogroup" aria-labelledby="sz">
                {sizes.map((s) => <button key={s} type="button" role="radio" aria-checked={size === s} className={size === s ? 'on' : ''} onClick={() => setSize(s)}>{s}</button>)}
              </div>
            </div>}
            <div className="hero-act" data-fade>
              <button type="button" className="btn btn-amber" onClick={(e) => openEnquiry(p.name, e.currentTarget)} aria-haspopup="dialog">Get a quote <Arrow /></button>
              <Link to={trialTo} className="btn btn-glass">Request trial load</Link>
            </div>
          </div>
          {hero.img && <div className="pd-r" data-fade>
            <Photo name={hero.img} alt={hero.alt} tag={hero.tag} ratio="4 / 3" eager sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>}
        </div>
      </section>

      {/* 1. Quick facts */}
      {quickFacts.length > 0 && <section className={bg()} data-pd="facts" aria-labelledby="pd-facts">
        <div className="wrap">
          <h2 id="pd-facts" className="sr-only">Quick facts</h2>
          <ul className="why3 qf" data-stagger>
            {quickFacts.map(([l, v]) => <li key={l}><span className="qf-l">{l}</span><span className="qf-v">{v}</span></li>)}
          </ul>
          <p className="note">{RANGE_NOTE}</p>
        </div>
      </section>}

      {/* 2. Overview */}
      {overview.length > 0 && <section className={bg()} data-pd="overview">
        <div className="wrap">
          <Head eyebrow="Overview" title={<>About {p.name.toLowerCase()}</>} />
          <div className="pd-prose" data-fade>{overview.map((x) => <p key={x.slice(0, 40)}>{x}</p>)}</div>
        </div>
      </section>}

      {/* 3. Technical specifications */}
      {specs.length > 0 && <section className={bg()} data-pd="specs">
        <div className="wrap">
          <Head eyebrow="Technical details" title={<>Typical <em>specifications</em></>} />
          <div className="cmp-table spec-tbl" data-fade>
            <table>
              <caption className="sr-only">Typical specifications of {p.name.toLowerCase()}</caption>
              <thead><tr><th scope="col">Parameter</th><th scope="col">Typical range</th></tr></thead>
              <tbody>
                {specs.map((s) => (
                  <tr key={s.key || s.label}>
                    <th scope="row">{s.label}</th>
                    <td>{specValue(s)}{has(s.verified) && <span className="spec-ver">HN Greenfuel tested value: {s.verified}</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="note">{RANGE_NOTE}</p>
        </div>
      </section>}

      {/* 4. Applications and industries */}
      {(applications.length > 0 || industries.length > 0) && <section className={bg()} data-pd="applications">
        <div className="wrap">
          <Head eyebrow="Applications" title={<>Where it <em>works well</em></>} />
          <div className="pd-two" data-stagger>
            {applications.length > 0 && <div className="card"><h3 className="h4">Best applications</h3><ul className="ticks">{applications.map((u) => <li key={u}>{u}</li>)}</ul></div>}
            {industries.length > 0 && <div className="card"><h3 className="h4">Industries</h3><p className="chips chips-ind">{industries.map((u) => <span key={u}>{u}</span>)}</p></div>}
          </div>
        </div>
      </section>}

      {/* 5. Usage guidance */}
      {tips.length > 0 && <section className={bg()} data-pd="usage">
        <div className="wrap">
          <Head eyebrow="Usage guidance" title={<>Using it in <em>your plant</em></>} />
          <ul className="why3 pd-tips" data-stagger>
            {tips.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
        </div>
      </section>}

      {/* 6. Benefits and points to check */}
      {(benefits.length > 0 || checks.length > 0) && <section className={bg()} data-pd="benefits">
        <div className="wrap">
          <Head eyebrow="Benefits and checks" title={<>Why buyers choose it, <em>and what to check</em></>} />
          <div className="pd-two" data-stagger>
            {benefits.length > 0 && <div className="card"><h3 className="h4">Benefits</h3><ul className="ticks">{benefits.map((u) => <li key={u}>{u}</li>)}</ul></div>}
            {checks.length > 0 && <div className="card"><h3 className="h4">Points to check</h3><ul className="ticks ticks-warn">{checks.map((u) => <li key={u}>{u}</li>)}</ul></div>}
          </div>
        </div>
      </section>}

      {/* 7. Supply and packaging + 8. How to order */}
      <section className={bg()} data-pd="supply">
        <div className="wrap">
          <Head eyebrow="Supply and ordering" title={<>Packing, delivery and <em>how to order</em></>} />
          <div className="pd-two">
            <div className="card" data-fade>
              <h3 className="h4">Supply and packaging</h3>
              <ul className="ticks">
                {has(p.packaging) && <li>{p.packaging}</li>}
                <li>{supplyNote}</li>
              </ul>
            </div>
            <div data-fade>
              <h3 className="h4">How to order</h3>
              <ol className="price-list">
                {orderSteps.map(([t, d], i) => <li key={t}><span className="price-n">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><span>{d}</span></li>)}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQs (FAQPage JSON-LD is added in <head> by useJsonLd) */}
      {faqs.length > 0 && <section className={bg()} data-pd="faqs">
        <div className="wrap">
          <Head eyebrow="FAQ" title={<>Common questions about <em>{p.name.toLowerCase()}</em></>} />
          <FaqList items={faqs} />
        </div>
      </section>}

      {/* 10. Related products */}
      {related.length > 0 && <section className={bg()} data-pd="related">
        <div className="wrap">
          <Head eyebrow="Related products" title={<>Other biomass fuels <em>we make.</em></>} action={<Link to="/products" className="btn btn-line">All products <Arrow /></Link>} />
          <ul className="mini" data-stagger>
            {related.map((o) => (
              <li key={o.slug}>
                <Link to={`/products/${o.slug}`} className="mini-a">
                  <Photo name={o.heroImage.img} alt={o.heroImage.alt} tag={o.heroImage.tag} ratio="16 / 10" sizes="(min-width: 1024px) 30vw, 100vw" />
                  <span className="mini-b"><b>{o.name}</b><span className="mute">{o.d}</span><span className="link">View {o.short} <Arrow /></span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>}

      {/* 11. Final CTA (existing cta-band style; quote opens the enquiry modal, WhatsApp uses the shared message builder) */}
      <section className="cta-band pd-cta" data-pd="cta">
        <div className="wrap cta-in">
          <div>
            <p className="eyebrow eyebrow-l" data-fade>Enquiry</p>
            <h2 data-split>Need {p.name.toLowerCase()}? <em>Tell us your requirement.</em></h2>
          </div>
          <div className="cta-btns" data-fade>
            <button type="button" className="btn btn-amber btn-lg" onClick={(e) => openEnquiry(p.name, e.currentTarget)} aria-haspopup="dialog">Get a quote for {p.name.toLowerCase()} <Arrow /></button>
            <a className="btn btn-glass btn-lg" href={waHref} target="_blank" rel="noopener noreferrer" data-wa-product={p.name}><WaIcon /> WhatsApp us</a>
          </div>
        </div>
      </section>
    </Page>
  );
}
```

## Appendix B: `Compare` + `CostCalc` from `src/components/ui.jsx` (full)

```jsx
export function Compare({ calc = true }) {
  const [mode, setMode] = useState('briquettes');
  const col = mode === 'briquettes' ? 1 : 2;
  return (
    <div className="cmp">
      <div className="cmp-top" data-fade>
        <div>
          <p className="eyebrow">Fuel comparison</p>
          <h3 className="h3">Biomass fuels vs. fossil coal</h3>
          <p className="mute">A general comparison of briquettes and pellets with typical Indian thermal coal.</p>
        </div>
        <div className="seg" role="tablist" aria-label="Choose fuel">
          {[['briquettes', 'Briquettes'], ['pellets', 'Pellets']].map(([k, l]) => (
            <button key={k} type="button" role="tab" aria-selected={mode === k} className={mode === k ? 'on' : ''} onClick={() => { setMode(k); requestAnimationFrame(() => ScrollTrigger.refresh()); }}>{l}</button>
          ))}
        </div>
      </div>
      {/* ≥560px: the table; below that each row stacks (CSS only, explicit roles keep the table semantics) */}
      <div className="cmp-table cmp-stack" data-fade>
        <table role="table">
          <caption className="sr-only">Biomass {mode} compared with Indian thermal coal. {compareRangeNote}</caption>
          <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">Parameter</th><th scope="col" role="columnheader" className="hl">Biomass {mode}</th><th scope="col" role="columnheader">Indian thermal coal</th></tr></thead>
          <tbody role="rowgroup">
            {compareRows.filter((r) => has(r[col])).map((r) => (
              <tr key={r[0]} role="row"><th scope="row" role="rowheader">{r[0]}</th><td role="cell" className="hl" key={mode} data-label={`Biomass ${mode}`}>{r[col]}</td><td role="cell" data-label="Indian thermal coal">{r[3]}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note cmp-range" data-fade>{compareRangeNote}</p>
      {compareBars.length > 0 && <div className="bars" data-fade>
        <p className="bars-t">Quick visual: ash &amp; calorific value</p>
        <p className="bars-key"><span className="k k-coal">Indian thermal coal</span><span className="k k-bio">Biomass briquettes / pellets</span></p>
        {compareBars.map((b) => (
          <div className="bar-grp" key={b.k}>
            <p className="bar-k">{b.k}</p>
            {[['coal', b.coal], ['bio', b.bio]].map(([k, v]) => (
              <div className={`bar bar-${k}`} key={k}>
                <span className="bar-track"><i data-bar style={{ width: `${(v[2] / b.max) * 100}%` }}><em style={{ left: `${(v[1] / v[2]) * 100}%` }} /></i></span>
                <b>{v[0]}</b>
              </div>
            ))}
          </div>
        ))}
      </div>}
      <ul className="why3" data-stagger>
        {compareWhy.map((c) => (
          <li key={c.t}>
            <h4>{c.t}</h4>
            <ul className="why3-pts">{c.points.filter(has).map((x) => <li key={x}>{x}</li>)}</ul>
            {c.example && <div className="why3-ex"><p className="why3-ex-l">{c.example.label}</p>{c.example.lines.map((x) => <p key={x}>{x}</p>)}</div>}
          </li>
        ))}
      </ul>
      {calc && <CostCalc />}
      <p className="note">{compareNote}</p>
      <div className="cmp-act" data-fade><Link to={trialLink} className="btn btn-amber">Request trial load <Arrow /></Link></div>
    </div>
  );
}

// ---------- "Fuel cost per unit of heat": client-side only, no dependencies.
// ₹ per tonne ÷ kcal per kg = ₹ per 1,000 kcal (₹/t = ₹ per 1,000 kg). Empty, zero or invalid input shows "—", never NaN.
export const parseNum = (v) => {
  const t = String(v == null ? '' : v).replace(/[,₹\s]/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) && n > 0 ? n : NaN; // null = empty, NaN = invalid / zero
};
export const per1000kcal = (pricePerTonne, gcvKcalKg) => {
  const p = parseNum(pricePerTonne), g = parseNum(gcvKcalKg);
  return p > 0 && g > 0 ? p / g : null;
};
export const pctDiff = (bio, coal) => (bio > 0 && coal > 0 ? ((bio - coal) / coal) * 100 : null);
const rupees = (n) => (n == null ? '—' : `₹${n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);

export function CostCalc() {
  const uid = useId().replace(/:/g, '');
  const [v, setV] = useState({ bp: '', bg: '4000', cp: '', cg: '' });
  const fields = [
    ['bp', 'Biomass price (₹ per tonne)', 'e.g. 8000'],
    ['bg', 'Biomass GCV (kcal/kg)', 'e.g. 4000'],
    ['cp', 'Coal price (₹ per tonne)', 'e.g. 10000'],
    ['cg', 'Coal GCV (kcal/kg)', 'e.g. 4500'],
  ];
  const bio = per1000kcal(v.bp, v.bg);
  const coal = per1000kcal(v.cp, v.cg);
  const d = pctDiff(bio, coal);
  const diffText = d == null ? 'Fill in all four fields to compare.'
    : Math.abs(d) < 0.5 ? 'About the same cost per unit of heat at these inputs.'
      : `Biomass is ${Math.abs(d).toFixed(1)}% ${d < 0 ? 'lower' : 'higher'} than coal per unit of heat at these inputs.`;
  return (
    <div className="card calc" data-fade>
      <h4 className="h4" id={`${uid}-t`}>Fuel cost per unit of heat</h4>
      <p className="mute">Enter your prices and the GCV of each fuel. The result is the fuel cost per 1,000 kcal.</p>
      <div className="calc-grid" role="group" aria-labelledby={`${uid}-t`}>
        {fields.map(([k, l, ph]) => {
          const bad = Number.isNaN(parseNum(v[k]));
          return (
            <label className="f" key={k} htmlFor={`${uid}-${k}`}>
              <span>{l}</span>
              <input id={`${uid}-${k}`} type="text" inputMode="decimal" autoComplete="off" value={v[k]} placeholder={ph}
                aria-invalid={bad} aria-describedby={bad ? `${uid}-${k}-e` : undefined}
                onChange={(e) => setV({ ...v, [k]: e.target.value })} />
              {bad && <span className="f-err" id={`${uid}-${k}-e`}>Enter a number above 0.</span>}
            </label>
          );
        })}
      </div>
      <dl className="calc-out" aria-live="polite">
        <div><dt>Biomass</dt><dd data-calc="bio">{rupees(bio)}{bio != null && <small> per 1,000 kcal</small>}</dd></div>
        <div><dt>Coal</dt><dd data-calc="coal">{rupees(coal)}{coal != null && <small> per 1,000 kcal</small>}</dd></div>
        <div className="calc-diff"><dt>Difference</dt><dd data-calc="diff">{diffText}</dd></div>
      </dl>
      <p className="note">For comparison only. Not a quote.</p>
    </div>
  );
}
```

## Appendix C: `src/data/products.js` (full data file)

```js
// HN Greenfuel product data: ONE source for the product cards, the /products/:slug template, the enquiry list and SEO.
// Values are TYPICAL RANGES for each fuel type (not lab results for HN Greenfuel lots).
// When HN Greenfuel has a real lab value for a spec, add `verified: '4,350 kcal/kg'` to that spec row and the page shows
// "HN Greenfuel tested value: …" next to the range. Absent = nothing extra is shown.
// Any field left out (or empty) renders nothing on the page.
// No imports here (data.js re-exports this file), so there is no circular import.

export const RANGE_NOTE = 'Typical ranges for this fuel type. Actual values vary by batch. Test data for your lot available on request.';

// ---------- spec helpers
const gcv = (min, max) => ({ key: 'gcv', label: 'Gross calorific value (GCV)', min, max, unit: 'kcal/kg' });
const ash = (min, max) => ({ key: 'ash', label: 'Ash', min, max, unit: '%' });
const moisture = (min, max) => ({ key: 'moisture', label: 'Moisture', min, max, unit: '%' });
const sulphurBelow = (max) => ({ key: 'sulphur', label: 'Sulphur', max, unit: '%' });
const SULPHUR_GENERAL = { key: 'sulphur', label: 'Sulphur', text: 'Generally below 0.1–0.2%' };
const PIECE_DENSITY = { key: 'density', label: 'Density', min: 900, max: 1200, unit: 'kg/m³', qual: 'piece density' };
const LOG_SIZE = { key: 'size', label: 'Size / diameter', text: 'Cylindrical logs. Diameter and length confirmed with your quote to suit your feeder or fire door' };
const BRIQUETTE_FORM = 'Cylindrical briquettes (logs)';

const fmtNum = (n) => Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 });
const withUnit = (v, unit) => (unit === '%' ? `${v}%` : `${v} ${unit}`);
/** "4,000–4,800 kcal/kg", "Below 0.1%", or the row's own text. Returns '' when the row has no value. */
export function specValue(s) {
  if (!s) return '';
  if (s.text) return s.text;
  let v = '';
  if (s.min != null && s.max != null) v = `About ${withUnit(`${fmtNum(s.min)}–${fmtNum(s.max)}`, s.unit)}`;
  else if (s.max != null) v = `Below ${withUnit(fmtNum(s.max), s.unit)}`;
  else if (s.min != null) v = `Above ${withUnit(fmtNum(s.min), s.unit)}`;
  if (v && s.qual) v += ` (${s.qual})`;
  return v;
}
const shortValue = (s) => specValue(s).replace(/^About /, '');

// ---------- shared usage text (each product picks what applies)
const TRIAL_COAL = 'For a first trial, many plants mix briquettes with their current coal and raise the share step by step while watching steam pressure, flue gas and ash.';
const STORAGE = 'Keep under a roof, on pallets or a raised, covered floor. Avoid long outdoor storage: damp briquettes swell, crumble and give less heat.';
const FEED_LOGS = 'Fed by hand or by a suitable feeder. Confirm the log diameter and length your feeder or fire door can take.';
const BOILER_FAQ = (name) => [`Can I use ${name.toLowerCase()} in my coal boiler?`, 'Often, yes. Many grate-fired and multi-fuel boilers can burn briquettes with air and feed adjustments. Share your boiler type, make and capacity and we will suggest a trial.'];
const STORAGE_FAQ = ['How should I store them?', 'Under a roof, on pallets or a covered floor, away from rain and damp ground. Avoid long outdoor storage, as damp briquettes swell and give less heat.'];
const TRIAL_FAQ = ['Can we test a trial load first?', 'Yes. A trial load lets your team check combustion, steam output and ash in your own boiler before regular supply. Ask for one with your enquiry.'];

export const products = [
  {
    slug: 'sawdust-briquettes', short: 'Sawdust', name: 'Sawdust briquettes', titleName: 'Sawdust Briquettes',
    d: 'Dense fuel logs pressed from wood sawdust, for boilers and furnaces.',
    form: BRIQUETTE_FORM, rawMaterial: 'Sawdust and wood shavings from timber mills', best: 'Boilers, thermic fluid heaters and furnaces',
    heroImage: { img: 'sizes', alt: 'Illustrative image: hollow cylindrical biomass briquettes in three diameters' },
    intro: 'Pressed from clean wood sawdust and shavings. Sawdust briquettes are dense, uniform logs that give steady heat in solid-fuel boilers, thermic fluid heaters and furnaces. Wood residue usually burns with less ash than crop-residue fuels.',
    overview: [
      'Sawdust briquettes are solid fuel logs made from dry sawdust and wood shavings. The material is dried, crushed and screened to an even size, then pressed under high pressure so the natural lignin in the wood binds it into a dense log. The logs are cooled before packing. No chemical binder is added.',
      'Buyers choose sawdust briquettes for the lowest ash among biomass grades and steady heat. Typical GCV is about 4,000–4,800 kcal/kg with about 1–3% ash, so grates need cleaning less often than with high-ash fuels.',
    ],
    specs: [gcv(4000, 4800), ash(1, 3), moisture(6, 10), sulphurBelow(0.1), { ...PIECE_DENSITY, min: 1000 }, LOG_SIZE, { key: 'form', label: 'Form', text: BRIQUETTE_FORM }, { key: 'colour', label: 'Colour / appearance', text: 'Light to medium brown, smooth surface' }],
    applications: ['Steam and hot-water boilers', 'Thermic fluid heaters', 'Furnaces and process heaters', 'Dryers and hot-air generators'],
    industries: ['Food processing', 'Textile and dyeing', 'Dairy', 'Paper and packaging', 'Foundries (pre-heating and drying)', 'Hotels, hospitals and canteens'],
    usageTips: [
      ['Compatibility', 'Suits most solid-fuel and multi-fuel boilers, thermic fluid heaters and furnaces with a grate. Share your boiler make and capacity so we can confirm.'],
      ['Feeding', FEED_LOGS],
      ['Air and ash', 'Wood burns with long flames and little ash. Set secondary air for clean burning, and set ash-clearing intervals from what you see in the trial.'],
      ['Trial with coal', TRIAL_COAL],
      ['Storage', STORAGE],
    ],
    benefits: ['Lowest ash among biomass grades, about 1–3%', 'High heating value for a biomass fuel, about 4,000–4,800 kcal/kg', 'Steady, even heat in boilers, thermic fluid heaters and furnaces', 'Low sulphur, typically below 0.1%'],
    checkPoints: ['Keep dry: wood briquettes take up moisture if stored in the open.', 'Confirm the log size for your feeder or fire door before the first load.'],
    packaging: 'Supplied in bags or as loose truckloads, based on your unloading setup.',
    faqs: [
      ['What is the calorific value of sawdust briquettes?', 'Typical GCV is about 4,000–4,800 kcal/kg. It depends on the wood and the moisture of each batch, so ask for test data on your lot or check it on a trial load.'],
      ['How much ash do sawdust briquettes leave?', 'Typically about 1–3%, the lowest among biomass grades. Indian thermal coal is often about 25–45% ash.'],
      BOILER_FAQ('Sawdust briquettes'),
      ['What size are the briquettes?', 'They are cylindrical logs. We confirm the diameter and length with your quote so they suit your feeder or fire door.'],
      STORAGE_FAQ,
      TRIAL_FAQ,
    ],
    related: ['rice-husk-briquettes', 'groundnut-shell-briquettes', 'biomass-pellets'],
  },
  {
    slug: 'rice-husk-briquettes', short: 'Rice husk', name: 'Rice husk briquettes', titleName: 'Rice Husk Briquettes',
    d: 'Economical white coal made from rice husk, a plentiful residue in Bihar.',
    form: BRIQUETTE_FORM, rawMaterial: 'Rice husk from local rice mills', best: 'Rice mills, kilns and large boilers',
    heroImage: { img: 'stack', alt: 'Illustrative image: neatly stacked hollow biomass briquettes' },
    intro: 'Pressed from dried rice husk, one of the most plentiful crop residues in Bihar. Rice husk briquettes are an economical fuel for rice mills, brick kilns and large solid-fuel boilers. Rice husk naturally carries more ash than wood, so it suits systems that handle ash easily.',
    overview: [
      'Rice husk briquettes are made from the outer husk of paddy. The husk is dried, ground to an even size, pressed under high pressure into dense logs and cooled before packing. Pressing makes husk much easier to transport, store and feed than loose husk.',
      'Buyers choose rice husk briquettes because the raw material is widely available and economical. Typical GCV is about 3,200–3,800 kcal/kg. Ash is high for a biomass fuel, about 15–22%, so this grade suits boilers and kilns with good ash removal.',
    ],
    specs: [gcv(3200, 3800), ash(15, 22), moisture(8, 12), sulphurBelow(0.1), PIECE_DENSITY, LOG_SIZE, { key: 'form', label: 'Form', text: BRIQUETTE_FORM }, { key: 'colour', label: 'Colour / appearance', text: 'Grey-brown to brown' }],
    applications: ['Industrial steam boilers with good ash removal', 'Brick kilns', 'Parboiling and paddy drying', 'Dryers and agro-processing'],
    industries: ['Rice mills', 'Brick kilns', 'Food processing', 'Agro-processing', 'Paper and packaging'],
    usageTips: [
      ['Compatibility', 'Best in boilers and kilns built for high-ash solid fuels, with enough grate area and ash removal capacity.'],
      ['Feeding', FEED_LOGS],
      ['Air and ash', 'Plan more frequent ash removal than with wood grades. Rice husk ash is rich in silica, so watch for slagging or clinker on the grate at high temperatures.'],
      ['Trial with coal', TRIAL_COAL],
      ['Storage', STORAGE],
    ],
    benefits: ['Raw material widely available in Bihar', 'An economical fuel per tonne', 'Denser and easier to handle than loose husk', 'Low sulphur, typically below 0.1%'],
    checkPoints: ['High ash, about 15–22%: check your ash removal capacity.', 'Silica-rich ash can cause slagging at high temperatures. Check it on a trial load.', 'The ash may have secondary uses (bricks, cement blending), subject to local checks.'],
    packaging: 'Supplied in bags or as loose bulk truckloads.',
    faqs: [
      ['What is the calorific value of rice husk briquettes?', 'Typical GCV is about 3,200–3,800 kcal/kg, lower than wood grades. Ask for test data on your lot.'],
      ['Why is the ash higher than in sawdust briquettes?', 'Rice husk is naturally rich in silica, so ash is typically about 15–22%. That is more than wood grades, but usually less than Indian thermal coal at about 25–45%.'],
      ['Will rice husk ash cause clinker?', 'Silica-rich ash can fuse at high grate temperatures in some boilers. Check grate temperature and ash removal on a trial load, and adjust the air supply if needed.'],
      ['Can the ash be used?', 'Rice husk ash is silica-rich and may have uses such as brick making or cement blending, subject to local checks with the user of the ash.'],
      ['Which boilers suit rice husk briquettes?', 'Boilers and kilns built for high-ash solid fuels, with enough grate area and ash removal. Share your boiler type and we will advise.'],
      TRIAL_FAQ,
    ],
    related: ['sawdust-briquettes', 'agro-mix-briquettes', 'groundnut-shell-briquettes'],
  },
  {
    slug: 'groundnut-shell-briquettes', short: 'Groundnut shell', name: 'Groundnut shell briquettes', titleName: 'Groundnut Shell Briquettes',
    d: 'Briquettes pressed from groundnut shells, with good heating value and moderate ash.',
    form: BRIQUETTE_FORM, rawMaterial: 'Groundnut shells from decorticating units and oil mills', best: 'Boilers, furnaces and dryers',
    heroImage: { img: 'briquettes', alt: 'Illustrative image: a heap of pressed biomass briquettes', tag: 'Illustrative image' },
    intro: 'Groundnut shell briquettes are pressed from the shells left after groundnuts are decorticated. They have a good heating value for an agro-residue fuel and moderate ash, which makes them a practical fuel for solid-fuel boilers, furnaces and dryers.',
    overview: [
      'Groundnut shells are a by-product of decorticating units and oil mills. The shells are dried, crushed to an even size, pressed under high pressure into dense logs and cooled before packing. The natural fibre in the shell holds the briquette together, with no chemical binder.',
      'Buyers choose groundnut shell briquettes for their heating value, typically about 3,800–4,400 kcal/kg, with moderate ash of about 3–6%. On ash they sit between wood grades and rice husk.',
    ],
    specs: [gcv(3800, 4400), ash(3, 6), moisture(8, 12), sulphurBelow(0.1), PIECE_DENSITY, LOG_SIZE, { key: 'form', label: 'Form', text: BRIQUETTE_FORM }, { key: 'colour', label: 'Colour / appearance', text: 'Brown to dark brown' }],
    applications: ['Steam and hot-water boilers', 'Thermic fluid heaters', 'Furnaces', 'Dryers'],
    industries: ['Food processing', 'Textile and dyeing', 'Dairy', 'Oil mills and agro-processing'],
    usageTips: [
      ['Compatibility', 'Suits most grate-fired and multi-fuel boilers, furnaces and dryers.'],
      ['Feeding', FEED_LOGS],
      ['Air and ash', 'Ash is moderate, so clear the grate on a regular schedule. Adjust primary and secondary air during the trial for a steady fire bed.'],
      ['Trial with coal', TRIAL_COAL],
      ['Storage', STORAGE],
    ],
    benefits: ['Good heating value, about 3,800–4,400 kcal/kg', 'Moderate ash, about 3–6%', 'Low sulphur, typically below 0.1%', 'Gives groundnut shells a use as fuel'],
    checkPoints: ['Availability depends on the groundnut crop. Share your monthly need so supply can be planned.', 'Confirm the log size for your feeder before the first load.'],
    packaging: 'Supplied in bags or as loose truckloads.',
    faqs: [
      ['What is the calorific value of groundnut shell briquettes?', 'Typical GCV is about 3,800–4,400 kcal/kg, depending on the shells and the moisture of each batch. Ask for test data on your lot.'],
      ['How much ash do they leave?', 'Typically about 3–6%: more than sawdust grades, and much less than rice husk grades or Indian thermal coal.'],
      BOILER_FAQ('Groundnut shell briquettes'),
      ['Are binders used?', 'No. Pressure and heat bind the natural fibre in the shells.'],
      STORAGE_FAQ,
      TRIAL_FAQ,
    ],
    related: ['sawdust-briquettes', 'mustard-stalk-briquettes', 'cotton-stalk-briquettes'],
  },
  {
    slug: 'mustard-stalk-briquettes', short: 'Mustard stalk', name: 'Mustard stalk briquettes', titleName: 'Mustard Stalk Briquettes',
    d: 'Briquettes from mustard stalk, a locally abundant crop residue.',
    form: BRIQUETTE_FORM, rawMaterial: 'Mustard stalks collected after harvest', best: 'Boilers, kilns and furnaces',
    heroImage: { img: 'raw', alt: 'Illustrative image: raw agricultural residues used to make biomass briquettes' },
    intro: 'Mustard stalk briquettes are pressed from the stalks left in the field after the mustard harvest. The residue is locally abundant, and pressing turns it into a dense, uniform fuel with moderate ash for boilers, kilns and furnaces.',
    overview: [
      'After harvest, mustard stalks are collected, dried, chopped and crushed to an even size, then pressed under high pressure into dense logs and cooled before packing. No chemical binder is added.',
      'Buyers choose mustard stalk briquettes as a local, renewable fuel with moderate ash. Typical GCV is about 3,800–4,300 kcal/kg with about 4–8% ash. Buying the stalks also gives farmers an alternative to burning them in the field.',
    ],
    specs: [gcv(3800, 4300), ash(4, 8), moisture(8, 12), SULPHUR_GENERAL, PIECE_DENSITY, LOG_SIZE, { key: 'form', label: 'Form', text: BRIQUETTE_FORM }, { key: 'colour', label: 'Colour / appearance', text: 'Brown' }],
    applications: ['Industrial steam boilers', 'Brick kilns', 'Furnaces', 'Dryers'],
    industries: ['Brick kilns', 'Food processing', 'Textile and dyeing', 'Agro-processing'],
    usageTips: [
      ['Compatibility', 'Suits grate-fired and multi-fuel boilers, kilns and furnaces.'],
      ['Feeding', FEED_LOGS],
      ['Air and ash', 'Ash is higher than in wood grades, so plan regular ash removal and set the air supply during the trial.'],
      ['Trial with coal', TRIAL_COAL],
      ['Storage', STORAGE],
    ],
    benefits: ['Locally abundant crop residue', 'Moderate ash, about 4–8%', 'Generally low sulphur', 'Helps reduce open burning of stalks'],
    checkPoints: ['Ash is higher than in wood grades: plan ash removal.', 'Supply follows the mustard harvest. Share your monthly need early.'],
    packaging: 'Supplied in bags or as loose truckloads.',
    faqs: [
      ['What is the calorific value of mustard stalk briquettes?', 'Typical GCV is about 3,800–4,300 kcal/kg. It varies by batch, so ask for test data on your lot.'],
      ['How much ash do they leave?', 'Typically about 4–8%: more than sawdust grades, much less than rice husk grades or Indian thermal coal.'],
      BOILER_FAQ('Mustard stalk briquettes'),
      ['Does buying mustard stalk briquettes help reduce stubble burning?', 'Regular demand for stalks gives farmers a reason to collect and sell them instead of burning them in the field.'],
      STORAGE_FAQ,
      TRIAL_FAQ,
    ],
    related: ['cotton-stalk-briquettes', 'groundnut-shell-briquettes', 'bagasse-briquettes'],
  },
  {
    slug: 'cotton-stalk-briquettes', short: 'Cotton stalk', name: 'Cotton stalk briquettes', titleName: 'Cotton Stalk Briquettes',
    d: 'Dense briquettes from fibrous cotton stalk, with moderate ash.',
    form: BRIQUETTE_FORM, rawMaterial: 'Cotton stalks collected after the cotton harvest', best: 'Boilers, kilns and furnaces',
    heroImage: { img: 'press', alt: 'Illustrative image: a briquetting press forming a cylindrical biomass briquette' },
    intro: 'Cotton stalk briquettes are made from the woody stalks left after the cotton harvest. The fibrous stalk presses into a dense, firm log with moderate ash, suited to boilers, kilns and furnaces.',
    overview: [
      'The stalks are dried, chopped and crushed, then pressed under high pressure. Their woody fibre packs tightly, so the briquettes come out dense and firm. They are cooled before packing, with no chemical binder.',
      'Buyers choose cotton stalk briquettes for a dense, woody agro fuel with moderate ash. Typical GCV is about 3,800–4,300 kcal/kg with about 4–8% ash.',
    ],
    specs: [gcv(3800, 4300), ash(4, 8), moisture(8, 12), SULPHUR_GENERAL, PIECE_DENSITY, LOG_SIZE, { key: 'form', label: 'Form', text: BRIQUETTE_FORM }, { key: 'colour', label: 'Colour / appearance', text: 'Brown to dark brown' }],
    applications: ['Industrial steam boilers', 'Thermic fluid heaters', 'Brick kilns', 'Furnaces'],
    industries: ['Textile and dyeing', 'Food processing', 'Brick kilns', 'Paper and packaging'],
    usageTips: [
      ['Compatibility', 'Suits grate-fired and multi-fuel boilers, thermic fluid heaters, kilns and furnaces.'],
      ['Feeding', FEED_LOGS],
      ['Air and ash', 'Ash is moderate. Plan regular ash removal and set the air supply during the trial for a steady fire bed.'],
      ['Trial with coal', TRIAL_COAL],
      ['Storage', STORAGE],
    ],
    benefits: ['Fibrous stalk presses into a dense, firm briquette', 'Moderate ash, about 4–8%', 'Generally low sulphur', 'Gives cotton stalks a use other than burning'],
    checkPoints: ['Ash is higher than in wood grades: plan ash removal.', 'Availability depends on the season and the source region. Confirm on enquiry.'],
    packaging: 'Supplied in bags or as loose truckloads.',
    faqs: [
      ['What is the calorific value of cotton stalk briquettes?', 'Typical GCV is about 3,800–4,300 kcal/kg. It varies by batch, so ask for test data on your lot.'],
      ['How much ash do they leave?', 'Typically about 4–8%: more than sawdust grades, much less than rice husk grades or Indian thermal coal.'],
      BOILER_FAQ('Cotton stalk briquettes'),
      ['Why are cotton stalk briquettes dense?', 'Cotton stalk is woody and fibrous, so it packs tightly under pressure and holds its shape.'],
      STORAGE_FAQ,
      TRIAL_FAQ,
    ],
    related: ['mustard-stalk-briquettes', 'groundnut-shell-briquettes', 'sawdust-briquettes'],
  },
  {
    slug: 'bagasse-briquettes', short: 'Bagasse', name: 'Bagasse briquettes', titleName: 'Bagasse Briquettes',
    d: 'Briquettes from sugarcane bagasse, a sugar-mill by-product.',
    form: BRIQUETTE_FORM, rawMaterial: 'Sugarcane bagasse from sugar mills and jaggery units', best: 'Boilers, furnaces and dryers',
    heroImage: { img: 'stack', alt: 'Illustrative image: stacked hollow biomass briquettes' },
    intro: 'Bagasse briquettes are pressed from the fibre left after sugarcane is crushed. Bagasse is a sugar-mill by-product. Dried and densified, it becomes a compact fuel for boilers, furnaces and dryers.',
    overview: [
      'Fresh bagasse from the mill is very wet, so it is first dried to a low moisture level. It is then crushed to an even size, pressed under high pressure into dense logs and cooled before packing.',
      'Buyers choose bagasse briquettes where cane residue is available nearby. Typical GCV is about 3,500–4,200 kcal/kg. Ash ranges widely, about 3–10%, depending on the source and how much soil comes in with the cane.',
    ],
    specs: [gcv(3500, 4200), ash(3, 10), moisture(8, 12), SULPHUR_GENERAL, PIECE_DENSITY, LOG_SIZE, { key: 'form', label: 'Form', text: BRIQUETTE_FORM }, { key: 'colour', label: 'Colour / appearance', text: 'Light brown to brown' }],
    applications: ['Steam and hot-water boilers', 'Furnaces', 'Dryers', 'Brick kilns'],
    industries: ['Food processing', 'Dairy', 'Paper and packaging', 'Agro-processing'],
    usageTips: [
      ['Compatibility', 'Suits grate-fired and multi-fuel boilers, furnaces and dryers.'],
      ['Feeding', FEED_LOGS],
      ['Air and ash', 'Ash depends on the source. Set ash-clearing intervals and the air supply from what you see in the trial.'],
      ['Trial with coal', TRIAL_COAL],
      ['Storage', STORAGE],
    ],
    benefits: ['Uses a by-product of sugar mills', 'Good heating value for an agro fuel, about 3,500–4,200 kcal/kg', 'Generally low sulphur'],
    checkPoints: ['Supply can be seasonal, following the cane crushing season. Plan stock with us.', 'Ash depends on the source: ask for test data on your lot.'],
    packaging: 'Supplied in bags or as loose truckloads.',
    faqs: [
      ['What is the calorific value of bagasse briquettes?', 'Typical GCV is about 3,500–4,200 kcal/kg. It varies by source and batch, so ask for test data on your lot.'],
      ['How much ash do they leave?', 'Typically about 3–10%, depending on the source and how much soil comes in with the cane.'],
      ['Is bagasse supply available all year?', 'Bagasse comes from the cane crushing season, so supply can be seasonal. Share your monthly need so stock can be planned.'],
      BOILER_FAQ('Bagasse briquettes'),
      STORAGE_FAQ,
      TRIAL_FAQ,
    ],
    related: ['groundnut-shell-briquettes', 'agro-mix-briquettes', 'sawdust-briquettes'],
  },
  {
    slug: 'agro-mix-briquettes', short: 'Agro-mix', name: 'Agro-mix briquettes', titleName: 'Agro-mix Briquettes',
    d: 'Fuel made from groundnut shell, crop stalks and bagasse.',
    form: BRIQUETTE_FORM, rawMaterial: 'Groundnut shell, mustard stalk, cotton stalk and bagasse', best: 'Multi-fuel boilers and kilns',
    heroImage: { img: 'raw', alt: 'Illustrative image: raw agricultural residues used in agro-mix briquettes' },
    intro: 'Made from screened blends of groundnut shell, mustard stalk, cotton stalk and sugarcane bagasse. Using several residues helps keep supply steady across harvest seasons. A practical general-purpose fuel for multi-fuel boilers and kilns.',
    overview: [
      'Agro-mix briquettes blend several crop residues. Each residue is dried and crushed, the blend is screened to an even size, then pressed under high pressure into dense logs and cooled before packing.',
      'Buyers choose agro-mix briquettes when steady supply across seasons matters more than one fixed raw material. Heating value and ash follow the mix: typically about 3,500–4,400 kcal/kg and about 3–10% ash.',
    ],
    specs: [gcv(3500, 4400), ash(3, 10), moisture(8, 12), SULPHUR_GENERAL, PIECE_DENSITY, LOG_SIZE, { key: 'form', label: 'Form', text: BRIQUETTE_FORM }, { key: 'colour', label: 'Colour / appearance', text: 'Brown, varies with the mix' }],
    applications: ['Multi-fuel industrial boilers', 'Brick kilns', 'Process heating', 'Furnaces and dryers'],
    industries: ['Food processing', 'Dairy', 'Paper and packaging', 'Brick kilns', 'Textile and dyeing'],
    usageTips: [
      ['Compatibility', 'Suits multi-fuel and grate-fired boilers, kilns and furnaces.'],
      ['Feeding', FEED_LOGS],
      ['Air and ash', 'Ash varies with the mix. Plan ash removal for the higher end of the range and set the air supply during the trial.'],
      ['Trial with coal', TRIAL_COAL],
      ['Storage', STORAGE],
    ],
    benefits: ['Several residues help keep supply steady across seasons', 'Moderate ash for most mixes', 'Generally low sulphur', 'A practical general-purpose fuel for multi-fuel boilers and kilns'],
    checkPoints: ['The mix changes with the season, so heating value and ash vary more than in single-residue grades. Ask for test data on your lot.', 'Plan ash removal for the higher end of the range.'],
    packaging: 'Available in bags or loose truckloads, as a trial load or regular monthly supply.',
    faqs: [
      ['What goes into agro-mix briquettes?', 'Screened blends of groundnut shell, mustard stalk, cotton stalk and bagasse, depending on what is in season.'],
      ['What calorific value and ash should I expect?', 'Typically about 3,500–4,400 kcal/kg and about 3–10% ash, depending on the mix. Ask for test data on your lot.'],
      ['Why choose a mix instead of one residue?', 'Using several residues helps keep supply steady across harvest seasons.'],
      BOILER_FAQ('Agro-mix briquettes'),
      STORAGE_FAQ,
      TRIAL_FAQ,
    ],
    related: ['groundnut-shell-briquettes', 'bagasse-briquettes', 'cotton-stalk-briquettes'],
  },
  {
    slug: 'biomass-pellets', short: 'Pellets', name: 'Biomass pellets', titleName: 'Biomass Pellets',
    d: 'Small, free-flowing pellets for automatic feeders and burners.',
    form: 'Cylindrical pellets, 6–10 mm', rawMaterial: 'Wood or agro-residue, by grade. Confirm the raw material for your lot', best: 'Automatic burners and feeders',
    heroImage: { img: 'pellets', alt: 'Illustrative image: close-up of dense cylindrical biomass fuel pellets' },
    intro: 'Small cylindrical pellets for screw feeders, automatic pellet burners, hot-air generators and gasifiers. Their small, even size allows controlled feeding and less manual firing.',
    overview: [
      'Biomass pellets are small cylinders, 6–10 mm across, made from dried and finely ground wood or agro-residue. A pellet mill presses the material through a die under high pressure, and the pellets are cooled and screened before packing.',
      'Buyers choose pellets because they are easy to feed and store and suit automatic feeders. Bulk density is about 550–700 kg/m³. Heating value and ash follow the raw material, so ask which raw material your lot is made from.',
    ],
    quickFacts: [['Raw material', 'Wood or agro-residue, by grade'], ['Form', 'Pellets, 6–10 mm'], ['Typical GCV', 'Follows the raw material'], ['Typical ash', 'Follows the raw material'], ['Typical moisture', '6–12%'], ['Best for', 'Automatic burners and feeders']],
    specs: [
      { key: 'gcv', label: 'Gross calorific value (GCV)', text: 'Follows the raw material: about 3,200–4,800 kcal/kg across grades' },
      { key: 'ash', label: 'Ash', text: 'Follows the raw material: about 1–3% for wood, higher for agro-residue' },
      moisture(6, 12), SULPHUR_GENERAL,
      { key: 'density', label: 'Density', min: 550, max: 700, unit: 'kg/m³', qual: 'bulk density' },
      { key: 'size', label: 'Size / diameter', min: 6, max: 10, unit: 'mm' },
      { key: 'form', label: 'Form', text: 'Cylindrical pellets' },
      { key: 'colour', label: 'Colour / appearance', text: 'Light to dark brown, by raw material' },
    ],
    applications: ['Automatic pellet burners', 'Screw-fed boilers and hot-air generators', 'Biomass gasifiers', 'Commercial kitchens and bakeries', 'Co-firing in boilers'],
    industries: ['Hotels and canteens', 'Hospitals', 'Food processing and bakeries', 'Dairy', 'Textile and dyeing'],
    usageTips: [
      ['Compatibility', 'Made for automatic feeders, pellet burners, screw-fed boilers and gasifiers. Share your burner make so we can confirm the grade.'],
      ['Feeding', 'The small, even size flows through hoppers and screw feeders. Confirm the diameter your feeder takes.'],
      ['Air and ash', 'Set the air supply for the pellet grade. Ash follows the raw material, so set cleaning intervals from the trial.'],
      ['Trial', 'Start with a trial batch in your burner and check flame, feed rate and ash before regular supply.'],
      ['Storage', 'Keep bags dry, off the floor and under a roof. Wet pellets swell and break into fines that can block feeders.'],
    ],
    benefits: ['Easy to feed and store', 'Suits automatic feeders and burners', 'Uniform size, 6–10 mm, for controlled feeding', 'Generally low sulphur'],
    checkPoints: ['Heating value and ash follow the raw material: ask which raw material your lot is made from.', 'Keep pellets dry: wet pellets break into fines that can block feeders.'],
    packaging: 'Packed in bags. Bulk supply on request.',
    faqs: [
      ['What size are the pellets?', 'Typically 6–10 mm in diameter. Confirm the size your feeder or burner takes when you enquire.'],
      ['What calorific value and ash do pellets have?', 'They follow the raw material: about 1–3% ash for wood pellets and more for agro-residue pellets. Ask for test data on your lot.'],
      ['Do pellets work in automatic feeders?', 'Yes. Their small, even size suits hoppers, screw feeders and pellet burners. Share your burner make so we can confirm.'],
      ['What is the bulk density?', 'Typically about 550–700 kg/m³, so a bag or silo holds more fuel than the same volume of loose residue.'],
      ['How should pellets be stored?', 'Dry, off the floor and under a roof. Wet pellets swell and break into fines.'],
      TRIAL_FAQ,
    ],
    related: ['sawdust-briquettes', 'agro-mix-briquettes', 'groundnut-shell-briquettes'],
  },
];

// Quick facts default from the product's own fields (a product can give its own quickFacts instead).
const specBy = (p, key) => (p.specs || []).find((s) => s.key === key);
products.forEach((p) => {
  if (p.quickFacts) return;
  p.quickFacts = [
    ['Raw material', p.rawMaterial],
    ['Form', p.form],
    ['Typical GCV', shortValue(specBy(p, 'gcv'))],
    ['Typical ash', shortValue(specBy(p, 'ash'))],
    ['Typical moisture', shortValue(specBy(p, 'moisture'))],
    ['Best for', p.best],
  ];
});

export const productBySlug = (slug) => products.find((p) => p.slug === slug);

// Shared "how to order" steps on every product page
export const orderSteps = [
  ['Share your requirement', 'Tell us the product, monthly quantity, your boiler or kiln type and the delivery location.'],
  ['Receive a trial load or quote', 'We suggest a grade and size and send a quote. A trial load can be arranged so you can test the fuel in your own plant.'],
  ['Regular supply', 'Agree price, quality and delivery terms in writing, then receive supply on your schedule.'],
];
export const supplyNote = 'Trial loads are available. We deliver across Bihar and to other states in India; confirm delivery to your location on enquiry.';
```

## Appendix D: appended CSS (`src/styles.css`)

```css
/* ---------- v8: comparison rows + calculator, product detail template ---------- */
.cmp-range { margin-top: 12px; }
.cmp-act { margin-top: 18px; }
/* comparison table below 560px: each row stacks (parameter, then biomass, then coal); no sideways scroll */
@media (max-width: 559px) {
  .cmp-stack { background: var(--paper); }
  .cmp-stack table, .cmp-stack tbody, .cmp-stack tr, .cmp-stack th, .cmp-stack td { display: block; width: auto; min-width: 0; }
  .cmp-stack thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
  .cmp-stack tbody tr { padding: 14px 14px 12px; border-bottom: 1px solid var(--line); }
  .cmp-stack tbody tr:last-child { border-bottom: 0; }
  .cmp-stack tbody th { width: auto; padding: 0 0 8px; border: 0; font-size: 15px; }
  .cmp-stack td { padding: 8px 10px; border: 0; border-radius: 10px; font-size: 14px; }
  .cmp-stack td + td { margin-top: 4px; }
  .cmp-stack td::before { content: attr(data-label); display: block; font-size: 11.5px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--mute); margin-bottom: 2px; }
  .cmp-stack td.hl::before { color: var(--leaf); }
}
.why3-pts { display: grid; gap: 8px; margin-top: 4px; }
.why3 .why3-pts li { position: relative; padding: 0 0 0 16px; background: none; box-shadow: none; border-radius: 0; color: var(--mute); font-size: 15px; }
.why3 .why3-pts li::before { content: ''; position: absolute; left: 0; top: 0.62em; width: 6px; height: 6px; border-radius: 50%; background: var(--leaf); }
.why3-ex { margin-top: 14px; padding: 12px 14px; border-radius: 12px; background: rgba(46, 107, 69, 0.08); font-size: 14px; color: var(--forest); display: grid; gap: 4px; }
.why3-ex-l { font-size: 11.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--leaf); }
.calc { margin-top: 20px; }
.calc-grid { display: grid; gap: 14px; margin-top: 18px; }
@media (min-width: 560px) { .calc-grid { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1024px) { .calc-grid { grid-template-columns: repeat(4, 1fr); } }
.calc-out { display: grid; gap: 1px; margin: 18px 0 0; border-top: 1px solid var(--line-2); }
.calc-out div { display: grid; grid-template-columns: 110px 1fr; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--line-2); align-items: baseline; }
.calc-out dt { color: var(--mute); font-size: 14px; }
.calc-out dd { margin: 0; font-weight: 600; font-size: 18px; color: var(--forest); }
.calc-out dd small { font-weight: 400; font-size: 13px; color: var(--mute); }
.calc-out .calc-diff dd { font-size: 15px; }
/* product detail template (reuses .why3, .card, .ticks, .chips, .price-list, .mini, .cmp-table) */
.qf { margin-top: 0; }
@media (min-width: 560px) { .qf { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1024px) { .qf { grid-template-columns: repeat(3, 1fr); } }
.qf li { display: flex; flex-direction: column; gap: 4px; padding: 18px 20px; }
.qf dt, .qf .qf-l { font-size: 12.5px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--leaf); font-weight: 600; }
.qf .qf-v { font-size: 18px; font-weight: 600; color: var(--forest); line-height: 1.3; }
.pd-prose { display: grid; gap: 16px; max-width: 46em; }
.pd-prose p { color: var(--mute); font-size: 17px; }
.spec-tbl table { min-width: 0; }
.spec-tbl tbody th { width: 40%; }
.spec-ver { display: block; margin-top: 4px; font-size: 13px; font-weight: 600; color: var(--leaf); }
.pd-two { display: grid; gap: 16px; }
@media (min-width: 900px) { .pd-two { grid-template-columns: 1fr 1fr; gap: 20px; align-items: start; } }
.pd-tips li h3 { font-size: 18px; color: var(--forest); margin-bottom: 6px; }
.pd-tips li p { color: var(--mute); font-size: 15px; }
@media (min-width: 768px) and (max-width: 1179px) { .pd-tips { grid-template-columns: 1fr 1fr; } }
.chips-ind { margin-top: 4px; }
.chips-ind span { font-size: 14px; padding: 7px 14px; }
.ticks-warn li::before { width: 10px; height: 10px; border: 2px solid var(--mute); border-radius: 50%; transform: none; top: 15px; }
.pd-cta .btn { white-space: normal; text-align: center; padding-top: 10px; padding-bottom: 10px; }
.why3 .why3-ex p { font-size: 14px; color: var(--forest); }
.why3 .why3-ex .why3-ex-l { font-size: 11.5px; color: var(--leaf); }
```

## Appendix E: other diffs (`App.jsx`, `data.js`, `Home.jsx`, `Products.jsx`; `ProductCards` image/raw-material field rename in `ui.jsx` is in the main diff)

```diff
diff --git a/src/App.jsx b/src/App.jsx
index d513fae..aa174a9 100644
--- a/src/App.jsx
+++ b/src/App.jsx
@@ -17,7 +17,7 @@ import Suppliers from './pages/Suppliers.jsx';
 import Contact from './pages/Contact.jsx';
 import { Privacy, Terms } from './pages/Legal.jsx';
 import NotFound from './pages/NotFound.jsx';
-import { products } from './data.js';
+import { productBySlug, specValue, SITE_ORIGIN } from './data.js';
 import EnquiryModal from './components/EnquiryModal.jsx';
 
 // per-route <title> and meta description (set on route change below; no extra dependency)
@@ -39,7 +39,7 @@ const titles = {
 const descs = {
   '/': 'HN Greenfuel makes biomass briquettes and pellets (white coal) in Bihar from rice husk, sawdust, groundnut shell, mustard and cotton stalk and bagasse: a renewable alternative to coal for boilers, kilns and furnaces.',
   '/about': 'About HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED: our mission, values, why we are based in Bihar, and how we turn crop and wood residue into biomass fuel.',
-  '/products': 'Sawdust, rice husk and agro-mix briquettes and biomass pellets: uses, raw materials, packing and supply options. Request specifications or a trial load.',
+  '/products': 'Sawdust, rice husk, groundnut shell, mustard stalk, cotton stalk, bagasse and agro-mix briquettes and biomass pellets: uses, typical specs and supply options. Request a quote or a trial load.',
   '/manufacturing': 'Sourcing, drying, crushing, densification, cooling, packing and dispatch: how HN Greenfuel makes biomass briquettes and pellets.',
   '/quality': 'How HN Greenfuel checks moisture, ash, calorific value and density on biomass briquettes and pellets, and how to book a trial load.',
   '/industries': 'Biomass briquettes and pellets for industrial boilers, brick kilns, foundries, food processing, textile, dairy, rice mills, hotels and hospitals.',
@@ -52,8 +52,13 @@ const descs = {
   '/terms': 'Terms of use for the HN Greenfuel website, enquiries and quotations.',
 };
 function seo(path) {
-  const p = path.startsWith('/products/') ? products.find((x) => `/products/${x.slug}` === path) : null;
-  if (p) return [`${p.name} — uses, raw material & specs | HN Greenfuel`, `${p.name} from HN Greenfuel, Bihar. ${p.d} Best for ${p.best.toLowerCase()}. Request a quote or trial load.`];
+  const p = path.startsWith('/products/') ? productBySlug(path.slice('/products/'.length)) : null;
+  if (p) {
+    const g = (p.specs || []).find((x) => x.key === 'gcv');
+    const a = (p.specs || []).find((x) => x.key === 'ash');
+    const typ = g && g.min != null && a ? ` Typical GCV ${specValue(g).replace(/^About /, '')}, ash ${specValue(a).replace(/^About /, '')}.` : '';
+    return [`${p.titleName} in Bihar: Uses, Specs and Quote | HN Greenfuel`, `${p.name} from HN Greenfuel, Bihar.${typ} Uses, typical specs, storage tips and FAQs. Get a quote or a trial load.`];
+  }
   if (titles[path]) return [titles[path], descs[path]];
   return ['Page not found | HN Greenfuel', 'This page could not be found. Browse HN Greenfuel biomass briquettes and pellets or request a quote.'];
 }
@@ -130,6 +135,13 @@ export default function App() {
     let m = document.querySelector('meta[name="description"]');
     if (!m) { m = document.createElement('meta'); m.setAttribute('name', 'description'); document.head.appendChild(m); }
     m.setAttribute('content', d);
+    // canonical on the live origin; none on the 404 page
+    const known = !!titles[shown.pathname] || (shown.pathname.startsWith('/products/') && !!productBySlug(shown.pathname.slice('/products/'.length)));
+    let c = document.querySelector('link[rel="canonical"]');
+    if (known) {
+      if (!c) { c = document.createElement('link'); c.setAttribute('rel', 'canonical'); document.head.appendChild(c); }
+      c.setAttribute('href', SITE_ORIGIN + shown.pathname);
+    } else if (c) c.remove();
   }, [shown.pathname]);
 
   return (
diff --git a/src/data.js b/src/data.js
index a100727..176808e 100644
--- a/src/data.js
+++ b/src/data.js
@@ -139,25 +139,46 @@ export const stats = [
   { icon: 'field', display: '04', unit: 'Consistent supply', label: 'Supply planned around your monthly requirement, so your boiler or kiln is not left short of fuel.' },
 ];
 
-// Comparison table: columns per mode — general, verifiable points only. Lab values are placeholders.
+// Comparison table: [parameter, biomass briquettes, biomass pellets, Indian thermal coal]. Typical ranges, not lab results.
 export const compareRows = [
   ['Source', 'Crop and wood residue', 'Crop and wood residue', 'Mined fossil fuel'],
   ['Renewable', 'Yes, residue is produced every season', 'Yes, residue is produced every season', 'No'],
-  ['Carbon type', 'Biogenic (from plants)', 'Biogenic (from plants)', 'Fossil'],
-  ['Sulphur', 'Generally low', 'Generally low', 'Present; varies by grade'],
-  ['Ash', 'Usually lower than Indian coal; varies by raw material', 'Usually lower than Indian coal; varies by raw material', 'Indian thermal coal is typically high-ash'],
-  ['Calorific value', facts.cvTypical, facts.cvTypical, 'Varies widely by grade'], // row hidden until the biomass value is real
-  ['Size and handling', 'Uniform logs; bagged or loose', 'Small, free-flowing; suits auto feeders', 'Irregular lumps and fines'],
-  ['Best suited for', 'Boilers, kilns and furnaces', 'Automatic feeders and burners', 'Coal-fired systems'],
+  ['Typical GCV', 'About 3,300–4,800 kcal/kg (wood and sawdust high, rice husk low)', 'Follows the raw material: about 3,300–4,800 kcal/kg', 'About 3,500–5,500 kcal/kg'],
+  ['Typical ash', 'Sawdust/wood about 1–3%; groundnut shell, mustard and cotton stalk about 3–8%; rice husk about 15–22%', 'Follows the raw material: about 1–3% for wood, higher for agro-residue', 'About 25–45%'],
+  ['Moisture', 'About 6–12%', 'About 6–12%', 'About 5–15% (varies by storage and grade)'],
+  ['Sulphur', 'Generally below 0.1–0.2%', 'Generally below 0.1–0.2%', 'About 0.3–0.8%'],
+  ['Form and size', 'Uniform cylindrical logs', 'Uniform pellets, 6–10 mm', 'Irregular lumps with fines'],
+  ['Density', 'About 900–1,200 kg/m³ (piece density)', 'About 550–700 kg/m³ (bulk density)', 'Varies by grade and size'],
+  ['Carbon source', 'Biogenic (plant-based, short carbon cycle)', 'Biogenic (plant-based, short carbon cycle)', 'Fossil'],
+  ['Ash handling', 'Lower ash volume for wood grades. Rice husk ash is silica-rich and may have uses (bricks, cement blending), subject to local checks', 'Lower ash volume for wood pellets; agro-residue pellets leave more', 'Large ash volume to remove and dispose of'],
+  ['Best suited for', 'Boilers, thermic fluid heaters, kilns, furnaces and dryers', 'Boilers, thermic fluid heaters, kilns, furnaces and dryers with automatic feeders', 'Coal-fired systems'],
 ];
 // Number bars stay hidden until real lab data is available (fill both and the bars render again).
 export const compareBars = [];
+// Cards under the table: title, 3 short points, optional illustrative example
 export const compareWhy = [
-  ['Environment', 'Renewable, plant-based fuel that is generally low in sulphur, and gives crop residue a use other than open burning.'],
-  ['Cost', 'Made from local residue, so the price is not tied to coal mines or imports. Compare your cost per unit of heat on a trial load.'],
-  ['Handling', 'Uniform logs or pellets, bagged or loose, usually with less ash to clear than Indian thermal coal. Rice husk grades carry more ash than sawdust grades.'],
+  { t: 'Environment', points: [
+    'Renewable, plant-based fuel, generally lower in sulphur than coal.',
+    'Gives crop and wood residue a use other than open burning.',
+    'Biogenic carbon: when it replaces coal, net fossil CO₂ is lower. The actual impact depends on the fuel replaced and plant efficiency.',
+  ] },
+  { t: 'Cost', points: [
+    'Made from local residue, so the price is less exposed to coal mine and import movements.',
+    'Compare cost per 1,000 kcal, not per tonne: price per kg ÷ GCV × 1,000.',
+    'Ask for a trial load to check the real cost in your own boiler.',
+  ], example: { label: 'Illustrative example, not a quote', lines: [
+    'Biomass at ₹8,000/t (₹8/kg) and 4,000 kcal/kg: 8 ÷ 4,000 × 1,000 = ₹2.00 per 1,000 kcal.',
+    'Coal at ₹10,000/t (₹10/kg) and 4,500 kcal/kg: 10 ÷ 4,500 × 1,000 = ₹2.22 per 1,000 kcal.',
+  ] } },
+  { t: 'Handling', points: [
+    'Uniform size gives steadier feeding than irregular lumps.',
+    'Usually less ash than coal for wood grades; rice husk grades carry more ash.',
+    'Keep dry, under cover. Supplied loose or bagged.',
+  ] },
 ];
 export const compareNote = 'General comparison. Actual results depend on raw material, coal grade, batch and boiler. Ask us for test data on your lot.';
+export const compareRangeNote = RANGE_NOTE;
+export const trialLink = `/contact?product=${encodeURIComponent('Biomass briquettes (any grade)')}&trial=1`;
 
 // Home: 5 steps; Manufacturing: 7 stages (sourcing → drying → crushing → densification → cooling → packing → dispatch)
 export const steps = [
@@ -182,48 +203,24 @@ export const pressOut = {
   briquettes: { t: 'Briquettes', img: 'press', alt: 'Briquetting press compressing biomass into a solid cylindrical log', d: 'A briquetting press forces the material through a die to form solid logs, cut to length.' },
 };
 
-// ---------- products (tech specs are placeholders until lab-tested values are supplied)
-const PH_CV = '[PLACEHOLDER: kcal/kg]';
-const PH_ASH = '[PLACEHOLDER: ash %]';
-export const products = [
-  {
-    slug: 'sawdust-briquettes', short: 'Sawdust', name: 'Sawdust briquettes', d: 'Dense fuel logs pressed from wood sawdust, for boilers and furnaces.', img: 'sizes', alt: 'Hollow cylindrical biomass briquettes in three diameters',
-    long: 'Pressed from clean wood sawdust and shavings. Sawdust briquettes are dense, uniform logs that give steady heat in solid-fuel boilers, thermic fluid heaters and furnaces. Wood residue usually burns with less ash than crop-residue fuels.',
-    cv: PH_CV, ash: PH_ASH, sizes: ['[PLACEHOLDER: diameter]'], feed: 'Sawdust and wood shavings from timber mills', best: 'Boilers and thermic fluid heaters',
-    uses: ['Steam and hot-water boilers', 'Thermic fluid heaters', 'Textile and dyeing plants', 'Food processing', 'Hotels and hospitals'],
-    supply: 'Supplied in bags or as loose truckloads, based on your unloading setup. Trial loads on request.',
-  },
-  {
-    slug: 'rice-husk-briquettes', short: 'Rice husk', name: 'Rice husk briquettes', d: 'Economical white coal made from rice husk, a plentiful residue in Bihar.', img: 'stack', alt: 'Neatly stacked hollow rice husk briquettes',
-    long: 'Pressed from dried rice husk, one of the most plentiful crop residues in Bihar. Rice husk briquettes are an economical fuel for rice mills, brick kilns and large solid-fuel boilers. Rice husk naturally carries more ash than wood, so it suits systems that handle ash easily.',
-    cv: PH_CV, ash: PH_ASH, sizes: ['[PLACEHOLDER: diameter]'], feed: 'Rice husk from local rice mills', best: 'Rice mills, kilns and large boilers',
-    uses: ['Rice mills and parboiling', 'Brick kilns', 'Industrial steam boilers', 'Drying units', 'Agro-processing'],
-    supply: 'Supplied in bags or as loose bulk truckloads. Trial loads on request.',
-  },
-  {
-    slug: 'agro-mix-briquettes', short: 'Agro-mix', name: 'Agro-mix briquettes', d: 'Fuel made from groundnut shell, crop stalks and bagasse.', img: 'raw', alt: 'Raw agricultural residues used in agro-mix briquettes',
-    long: 'Made from screened blends of groundnut shell, mustard stalk, cotton stalk and sugarcane bagasse. Using several residues helps keep supply steady across harvest seasons. A practical general-purpose fuel for multi-fuel boilers and kilns.',
-    cv: PH_CV, ash: PH_ASH, sizes: ['[PLACEHOLDER: diameter]'], feed: 'Groundnut shell, mustard stalk, cotton stalk and bagasse', best: 'Multi-fuel boilers and kilns',
-    uses: ['Multi-fuel industrial boilers', 'Brick kilns', 'Food and dairy plants', 'Paper and packaging units', 'Process heating'],
-    supply: 'Available in bags or loose truckloads, as a trial load or regular monthly supply.',
-  },
-  {
-    slug: 'biomass-pellets', short: 'Pellets', name: 'Biomass pellets', d: 'Small, free-flowing pellets for automatic feeders and burners.', img: 'pellets', alt: 'Close-up of dense cylindrical biomass fuel pellets',
-    long: 'Small cylindrical pellets for screw feeders, automatic pellet burners, hot-air generators and gasifiers. Their small, even size allows controlled feeding and less manual firing.',
-    cv: PH_CV, ash: PH_ASH, sizes: ['[PLACEHOLDER: diameter]'], feed: '[PLACEHOLDER: pellet raw-material mix]', best: 'Automatic burners and feeders',
-    uses: ['Automatic pellet burners', 'Biomass gasifiers', 'Hotel and hospital water heaters', 'Commercial kitchens and bakeries', 'Co-firing in boilers'],
-    supply: 'Packed in bags; bulk supply on request.',
-  },
-];
+// ---------- products: one data file (src/data/products.js) feeds the cards, the /products/:slug template and the enquiry list
+import { products, RANGE_NOTE } from './data/products.js';
+export { products, productBySlug, specValue, orderSteps, supplyNote, RANGE_NOTE } from './data/products.js';
+export const SITE_ORIGIN = 'https://raj-briquettes-react.vercel.app';
+const NUM_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
+export const countWord = (n) => NUM_WORDS[n] || String(n);
+export const briquetteCount = products.filter((p) => !/pellet/i.test(p.slug)).length;
+export const pelletCount = products.length - briquetteCount;
 export const productOptions = [...products.map((p) => p.name), 'Not sure yet — advise me'];
 
 // ---------- WhatsApp enquiry form options (only products and feedstocks already on the site)
-// Rice husk and sawdust are their own products; the other feedstocks go into the agro-mix grade.
+// Every product in src/data/products.js is listed; a feedstock only gets an "Agro-mix — …" option while it has no product of its own.
+const ownProduct = (f) => products.some((p) => p.name.toLowerCase().startsWith(f.toLowerCase()));
 export const enquiryProductGroups = [
   ['Products', ['Biomass briquettes (any grade)', ...products.map((p) => p.name)]],
-  ['Agro-mix by raw material', feedstocks.filter((f) => !/rice husk|sawdust/i.test(f)).map((f) => `Agro-mix briquettes — ${f.toLowerCase()}`)],
+  ['Agro-mix by raw material', feedstocks.filter((f) => !ownProduct(f)).map((f) => `Agro-mix briquettes — ${f.toLowerCase()}`)],
   ['Other', ['Not sure yet — advise me']],
-];
+].filter(([, o]) => o.length);
 export const enquiryProducts = enquiryProductGroups.flatMap(([, o]) => o);
 export const qtyUnits = ['Tonnes', 'Kg', 'Tonnes per month'];
 export const applications = ['Boiler', 'Brick Kiln', 'Furnace', 'Foundry', 'Food Processing', 'Textile', 'Dairy', 'Other'];
diff --git a/src/pages/Home.jsx b/src/pages/Home.jsx
index 058d297..983fc4a 100644
--- a/src/pages/Home.jsx
+++ b/src/pages/Home.jsx
@@ -3,7 +3,7 @@ import Photo from '../components/Photo.jsx';
 import Quote from '../components/Quote.jsx';
 import GalleryGrid from '../components/GalleryGrid.jsx';
 import { Page, Head, Marquee, Stats, Compare, ProcessScroller, ProductCards, IndustryList, ImpactBand, Pricing, FaqList, WaButton, Arrow } from '../components/ui.jsx';
-import { heroFacts, faqs, site } from '../data.js';
+import { heroFacts, faqs, site, products, countWord, briquetteCount, pelletCount } from '../data.js';
 
 export default function Home() {
   return (
@@ -41,7 +41,7 @@ export default function Home() {
 
       <section className="sec sec-sand" id="products">
         <div className="wrap">
-          <Head eyebrow="Our products" title={<>Four grades. <em>Ready to fire.</em></>} lede="Three briquette grades and one pellet grade, each made from a different mix of local residue." action={<Link to="/products" className="btn btn-line">All products <Arrow /></Link>} />
+          <Head eyebrow="Our products" title={<>{countWord(products.length)} grades. <em>Ready to fire.</em></>} lede={`${countWord(briquetteCount)} briquette grades and ${countWord(pelletCount).toLowerCase()} pellet grade, each made from local crop or wood residue.`} action={<Link to="/products" className="btn btn-line">All products <Arrow /></Link>} />
           <ProductCards />
         </div>
       </section>
diff --git a/src/pages/Products.jsx b/src/pages/Products.jsx
index a8f16b0..097f322 100644
--- a/src/pages/Products.jsx
+++ b/src/pages/Products.jsx
@@ -1,10 +1,11 @@
 import { Page, PageHero, ProductCards, Compare } from '../components/ui.jsx';
 import { CtaBand } from './About.jsx';
+import { products, countWord, briquetteCount, pelletCount } from '../data.js';
 
 export default function Products() {
   return (
     <Page>
-      <PageHero img="sizes" alt="Hollow cylindrical biomass briquettes in three diameters" eyebrow="Products" title={<>Four grades. <em>Made for boilers.</em></>} lede="Three briquette grades and one pellet grade (white coal), pressed from local crop and wood residue without chemical binders. Open any product for its uses, raw material, supply options and specifications." />
+      <PageHero img="sizes" alt="Hollow cylindrical biomass briquettes in three diameters" eyebrow="Products" title={<>{countWord(products.length)} grades. <em>Made for boilers.</em></>} lede={`${countWord(briquetteCount)} briquette grades and ${countWord(pelletCount).toLowerCase()} pellet grade (white coal), pressed from local crop and wood residue without chemical binders. Open any product for its uses, typical specifications, supply options and FAQs.`} />
       <section className="sec"><div className="wrap"><ProductCards h="h2" /></div></section>
       <section className="sec sec-sand"><div className="wrap"><Compare /></div></section>
       <CtaBand title={<>Not sure which grade? <em>We'll suggest one.</em></>} />
```
