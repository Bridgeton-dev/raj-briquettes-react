# HN Greenfuel: header and content update (v5)

Scope, per the brief: (A) the header and (B) the content of every page. Routing, colours, fonts, section layouts, animations, the footer, component structure, file names, dependencies and build config were not changed. Nothing was invented: wherever real data is needed, the site now shows `[PLACEHOLDER: description]`. All of them are listed in section 3c.

---

## 1. Files found and what each page contained before

### Where things live

| File | Contains |
|---|---|
| `src/App.jsx` | Routes (17 incl. 4 product pages and 404), page-transition curtain, skip link, per-route `document.title` map |
| `src/data.js` | **All copy and data**: company info, nav lists, hero facts, stat cards, comparison table, process steps/stages, products, industries, impact stats, pricing, gallery, FAQ, values, quality checks, supplier perks, privacy/terms text |
| `src/components/Chrome.jsx` | `Header` (logo, desktop nav + "More" dropdown, Get a Quote, burger), `MobileMenu`, `Footer`, `WaFloat`, `Preloader` |
| `src/components/ui.jsx` | Shared blocks: `PageHero`, `Head`, `Marquee`, `Stats`, `Compare`, `ProcessScroller`, `ProductCards`, `IndustryList`, `ImpactBand`, `Pricing`, `FaqList`, `WaButton` |
| `src/components/Quote.jsx` | "Get a quote" section (text, contact list, form) |
| `src/components/ContactForm.jsx`, `SupplierForm.jsx` | Enquiry forms (WhatsApp fallback while no backend) |
| `src/components/ProcessLine.jsx` | Scroll-driven 7-stage process on /manufacturing |
| `src/components/GalleryGrid.jsx`, `Photo.jsx` | Gallery + lightbox, image component |
| `src/pages/*.jsx` | One file per page: Home, About, Products, ProductDetail, Manufacturing, Quality, Industries, Sustainability, Gallery, Faq, Suppliers, Contact, Legal (Privacy + Terms), NotFound |
| `src/styles.css` | All styles |

### Mapping Raj's page list onto existing routes (no routes added)

| Raj's page | Existing route |
|---|---|
| Home | `/` |
| About | `/about` |
| Products | `/products` + `/products/:slug` (4 product pages) |
| Applications / Industries | `/industries` |
| Why Biomass vs Coal | `/sustainability` (comparison table + environment/cost/handling cards); the same table also appears on `/` and `/products` |
| Process / Quality | `/manufacturing` (process) + `/quality` (checks) |
| Contact | `/contact` |
| Other existing routes improved too | `/gallery`, `/faq`, `/raw-material-suppliers`, `/privacy`, `/terms`, 404 |

### Summary of each page before the update

- **Home**: tagline hero with 4 "facts" (calorific value 3,800–4,400 kcal/kg, moisture below 10%, 60/70/90 mm, 6/8 mm); raw-material marquee; "Same fire as coal. A fraction of the ash." with 4 stat cards (calorific value, moisture, ash 4–8%, 6 feedstocks) and a coal comparison with number bars; 5-step process; 4 product cards with calorific value and ash; industries list; sustainability band with illustrative 1,000 t / 1,100 t / 1,500 t CO₂ figures; gallery; pricing; FAQ; quote form.
- **About**: who we are, why we do this, mission/vision, 5 values, product cards, how we work with you, quality/sustainability cards, company details (placeholders), CTA.
- **Products**: hero listing sizes and "moisture below 10%", 4 product cards, comparison table.
- **Product pages (4)**: long description with calorific value and ash numbers, size picker (60/70/90 mm or 6/8 mm), spec table (calorific value, moisture, ash, diameters, binder, feedstock), uses, supply.
- **Manufacturing**: 7-stage scroll process (Collect, Dry, Crush, Press, Cool, Pack, Dispatch) with mm sizes and "below 10%" moisture.
- **Quality**: 4 checks showing moisture, ash, calorific value and size numbers. (Its card styling had been lost in v3, so this section rendered as plain text.)
- **Industries**: 8 industry cards (no foundries), filter, "what to share" list.
- **Sustainability**: stubble-burning story, 4 "loop" cards (one claimed coal ash is cut "many times over"), illustrative impact numbers, comparison table.
- **Gallery, FAQ, Suppliers, Contact, Privacy, Terms, 404**: as named; FAQ answers repeated the calorific/moisture/ash/size numbers; Contact and Legal showed placeholder contact details in the old format.

---

## 2. Changes, file by file

### Header (Part A): `src/components/Chrome.jsx`, `src/App.jsx`, `src/styles.css`
The v4 header already met most of Part A (fixed/sticky, glass blur + shadow on scroll, logo linking home, existing routes only, animated active underline + hover, Get a Quote CTA, full-screen mobile menu, 44 px+ tap targets, scroll lock, menu closes on link click, Esc closes, nav `aria-label`, burger `aria-expanded`/`aria-controls`, skip link). Gaps filled:
- **Focus trap** in the mobile menu: Tab/Shift+Tab cycle only between the Close button and menu links while it is open. Focus moves to the first menu link on open and returns to the burger on Esc.
- Mobile menu is now announced as a dialog (`role="dialog"`, `aria-modal`, `aria-label="Site menu"`) with an inner `<nav aria-label="Mobile">`.
- **"More" dropdown**: wrong ARIA menu roles removed (it is a disclosure). It now has `aria-controls`, a clear label ("More pages (current: Quality)" when a page inside is active), closes when focus leaves it, and Esc returns focus to the button.
- **Active page**: `aria-current="page"` comes from React Router's NavLink on desktop and mobile links (verified).
- **Visible focus**: amber rings on dark/transparent states, forest-green rings on the cream scrolled bar and dropdown (amber on cream was too faint). Keyboard focus also shows the nav underline.
- Header un-hides when anything inside it gets keyboard focus (it hides on scroll down).
- **Skip link** now also moves keyboard focus to `<main>` (`tabIndex=-1`), not just scrolls.
- **Click-to-call**: the mobile menu's "Call us" button is labelled `Call us: [PLACEHOLDER: phone number]` and shows the placeholder under the legal name. Its link stays harmless (goes to /contact until a real 10-digit number is set in `site.phone`).
- Get a Quote button has an accessible name; logo stays an accessible link home.

### SEO: `src/App.jsx` (existing `document.title` effect, no new dependency)
- Unique `<title>` for every route, including each product page and the 404.
- A unique meta description per route, set by the same effect.
- Exactly one `<h1>` per route (checked in the built DOM).
- Descriptive `alt` on every image: page-hero images (previously empty), the impact band background, industry cards (were just the industry name), and the stacked process-line images.
- `/raw-material-suppliers` jumped from h1 to h3, so a visually hidden h2 ("Why sell your residue to HN Greenfuel") was added (`.sr-only` utility in `styles.css`).

### Content (Part B)
- **`src/data.js`**
  - New `ph` object: page-content contact placeholders in the `[PLACEHOLDER: …]` format. `site.*` (old format) is left as is because the footer and the tel/WhatsApp link logic read it.
  - Hero facts: replaced spec numbers with factual items (Briquettes & pellets / 6 raw materials / Bihar, India / Trial loads).
  - Home stat cards are now the 4 benefits Raj asked for (01 Cleaner than coal, 02 Renewable, 03 Cost-effective, 04 Consistent supply), each worded carefully. No count-up numbers.
  - Comparison table: general, verifiable rows only (source, renewable, carbon type, sulphur, ash, calorific value = placeholder, handling, best use). The number bars are hidden (`compareBars = []`) until lab data exists. Benefit cards are now Environment / Cost / Handling.
  - Process steps and stages renamed to Raj's sequence (Source, Dry, Crush, **Densify**, Cool, Pack, Dispatch); sizes and moisture became placeholders; machine wording made generic.
  - Products: new descriptions, best uses, raw material (`feed`), packing/supply. All calorific values, ash, sizes and pellet raw-material mix became placeholders. Added a short "best for" line.
  - Industries: each card now says how biomass helps; **Foundries added** (Raj named it); order follows Raj's list; mm sizes removed.
  - Impact stats: invented tonnes/CO₂ figures replaced by `TBC` + placeholders. The 3-card layout is unchanged.
  - Pricing block is now the **trust section** ("Price on request. Trial first.": trial load, open testing, references placeholder).
  - FAQ: all numeric answers rewritten with placeholders; "best rates" removed; minimum order and delivery area as placeholders; the rice husk ash caveat added.
  - Values, work steps, quality checks, quality note, supplier perks, gallery titles/alt text: tightened, numbers removed.
  - Terms: jurisdiction city is now a placeholder.
- **`src/components/ui.jsx`**: product cards show Raw material / Best for instead of calorific value/ash; Enquire links no longer pass a size; comparison bars render only when data exists; impact band copy and alt; trust-section copy.
- **`src/components/Quote.jsx`**: clearer lede with a **response-time promise** (`[PLACEHOLDER: response time, e.g. 1 working day]`); contact list uses the new placeholders.
- **`src/components/ContactForm.jsx`**: product dropdown lists products (sizes are placeholders now); prefill from product pages still works; the "connected" message uses the response-time placeholder. Labels were already proper `<label>`s.
- **`src/components/ProcessLine.jsx`**: every stacked image now has its alt text (they stay `aria-hidden` when not active).
- **`src/pages/Home.jsx`**: sub-headline, benefits heading, product and industries ledes, gallery and FAQ ledes.
- **`src/pages/About.jsx`**: company intro, **Our story** (placeholder), **Why Bihar** (agro-residue availability), **How we make it** (short process overview + link), mission/vision, company details incl. legal name, CIN and GSTIN placeholders.
- **`src/pages/Products.jsx`, `ProductDetail.jsx`**: new ledes; spec table is all placeholders (GCV, moisture, ash, diameter, length, bulk density) plus binder and raw material; added a Raw material card; "Get a quote" CTA.
- **`src/pages/Manufacturing.jsx`, `Quality.jsx`, `Industries.jsx`, `Sustainability.jsx`, `Gallery.jsx`, `Faq.jsx`, `Suppliers.jsx`, `Contact.jsx`, `Legal.jsx`, `NotFound.jsx`**: hero alt text and copy as described above. Contact now has the response-time promise and placeholders for address, phone, email, hours and map.
- **`src/styles.css`**: header focus-ring colours, `main:focus`, `.sr-only`, and the **Quality check card styles restored**. These were accidentally deleted in v3, which left /quality unstyled; this restores the original v2 rules, not a new design.

---

## 3. Summary

### a) What changed
- Header accessibility gaps closed: focus trap, focus return, dialog semantics, dropdown ARIA, theme-coloured focus rings, skip-link focus, click-to-call placeholder.
- Per-route unique titles and meta descriptions, one h1 per route, logical headings, alt text on every image.
- Copy rewritten on all 17 routes + 404 in short, plain B2B English. Every specific technical or company figure is now a `[PLACEHOLDER]`. Foundries added to industries. Trust section and response-time promise added. Bihar advantage and process overview added to About.
- Restored the missing Quality-card CSS (bug fix).

### b) Intentionally left untouched
- Routes, colours, fonts, section layouts, all animations (preloader, curtain, Lenis, ScrollTrigger reveals, process line, header hide/glass behaviour), component structure, file names, `package.json`, Vite config.
- **Footer**: unchanged, including its old-format placeholders (`+91 XXXXX XXXXX`, `hello@[your-domain].in`, `Plot [XX], [Industrial Area], [District], Bihar [PIN]`, `GSTIN: [XXXXXXXXXXXXXXX]`, `Mon–Sat, 9:00–18:00 IST`) and the floating WhatsApp button. `site.*` in `data.js` still feeds the footer and the tel/WhatsApp fallback logic, so no link changed.
- Privacy and Terms text (except the contact card and the jurisdiction city).
- Header hide-on-scroll-down from v4 (it reappears on any upward scroll or keyboard focus).
- Existing claims kept as already published. **Please confirm** each one: "no chemical binders (natural lignin)", trial loads available, supply in bags or loose truckloads, third-party/buyer-site testing welcome, material weighed and checked on receipt.
- Known (pre-existing) limitation: content that fades in on scroll is hidden from keyboard Tab until it has been scrolled into view, because of the reveal animation. Fixing it would mean changing the animation system, which was out of scope.

### c) Full placeholder list

**Company and contact** (About, Contact, Quote section, Legal pages, mobile menu)
1. `[PLACEHOLDER: phone number]`
2. `[PLACEHOLDER: email address]`
3. `[PLACEHOLDER: plant / office address, Bihar]`
4. `[PLACEHOLDER: GSTIN]`
5. `[PLACEHOLDER: CIN]`
6. `[PLACEHOLDER: business hours]`
7. `[PLACEHOLDER: response time, e.g. 1 working day]`
8. `[PLACEHOLDER: Google Maps link]`
9. `[PLACEHOLDER: founding year, founders and how the company started]` (About)
10. `[PLACEHOLDER: city of jurisdiction]` (Terms)
11. WhatsApp number: still `site.whatsapp = '91XXXXXXXXXX'` in `src/data.js` (old format kept so the link stays harmless).

**Product specifications** (product pages, product cards, comparison table, FAQ, Quality, Manufacturing)

12. `[PLACEHOLDER: kcal/kg]`: calorific value (GCV), per product
13. `[PLACEHOLDER: ash %]`: per product
14. `[PLACEHOLDER: max %]`: moisture, on product pages and Quality
15. `[PLACEHOLDER: diameter]`: per product (size chips and size picker)
16. `[PLACEHOLDER: mm]`: length
17. `[PLACEHOLDER: kg/m³]`: bulk density
18. `[PLACEHOLDER: pellet raw-material mix]`
19. `[PLACEHOLDER: typical kcal/kg from lab test]`: comparison table
20. `[PLACEHOLDER: calorific value range in kcal/kg]`, `[PLACEHOLDER: max moisture %]`: FAQ
21. `[PLACEHOLDER: briquette diameters]`, `[PLACEHOLDER: pellet diameters]`: FAQ
22. `[PLACEHOLDER: briquette and pellet diameters]`, `[PLACEHOLDER: target moisture %]`: Manufacturing
23. `[PLACEHOLDER: % by grade]`, `[PLACEHOLDER: sizes]`, `[PLACEHOLDER: test method or equipment]`: Quality

**Commercial and trust**

24. `[PLACEHOLDER: minimum order quantity]`: FAQ
25. `[PLACEHOLDER: districts and states served]`: delivery area, FAQ
26. `[PLACEHOLDER: districts where we buy]`: Suppliers
27. `[PLACEHOLDER: certifications, if any]`: Quality
28. `[PLACEHOLDER: client references, certifications or testimonials, shared with permission]`: Home trust section

**Impact** (Home band and Sustainability; the big number shows `TBC`)

29. `[PLACEHOLDER: tonnes of briquettes and pellets supplied per year]`
30. `[PLACEHOLDER: tonnes of crop and wood residue bought from farmers and mills per year]`
31. `[PLACEHOLDER: estimated fossil CO₂ avoided, with the method used]`

**Media**

32. `[PLACEHOLDER: real plant and product photos]`: Gallery. Images marked "Illustrative image" are stand-ins.

**Footer (existing, old format, untouched)**: `+91 XXXXX XXXXX`, `hello@[your-domain].in`, `Plot [XX], [Industrial Area], [District], Bihar [PIN]`, `GSTIN: [XXXXXXXXXXXXXXX]`, `Mon–Sat, 9:00–18:00 IST` (all from `site` in `src/data.js`).

When real values arrive, most live in `src/data.js` (`ph`, `products`, `checks`, `stages`, `faqs`, `impact`, `pricing`). Fill the comparison bars by adding entries to `compareBars`.

---

## 4. How it was tested
- `npx vite build`: clean.
- `tools/rbt5.js` on all 17 routes + 404 at 360, 390, 768 and 1280 px: no console/page errors, no failed requests, no horizontal overflow, all images loaded, no tap target under 44 px.
- `tools/v5chk.js` (new): exactly one h1 per route, 18/18 unique titles, a meta description on every route, no image without alt, no heading-level jumps, no text spilling out of cards.
- `tools/hdr5.js` (hdr4 with v5 output): transparent → glass on scroll, hide down / show up, menu opens with Lenis stopped and scroll locked, menu tap targets ≥ 44, route change resets the header.
- `tools/kbd5.js` (new): Tab → skip link → logo → Menu button; Enter opens (focus moves to first link, `aria-expanded=true`, scroll locked, amber 3 px focus ring); focus stays trapped over 20 Tabs; Esc closes and focus returns to the Menu button; a menu link click navigates and closes the menu; desktop `aria-current` correct; forest focus ring on the scrolled bar; More dropdown opens with Enter, closes with Esc and returns focus; skip link moves focus to main.
- `tools/rbt6v5.js` (rbt6 adapted to the single placeholder size): preloader skip, route curtain, process line pin/scrub/toggle, FAQ, gallery filter and lightbox, comparison toggle, product → contact prefill, deep hash links, back button, mobile menu, reduced motion.
- Screenshots reviewed: `shots/v5_home.jpg` (390 + 1280, six home sections) and `shots/v5_header.jpg`.
