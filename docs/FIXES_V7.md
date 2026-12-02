# v7 fixes: floating header, no visible placeholders, gallery cards

Scope: only the three fixes in Raj's prompt. Nothing changed in routing, colours, fonts, the hero, animations, the floating WhatsApp button, dependencies or build config. Copy changed only where a placeholder was visible. No new numbers were added.

Screenshot montage: `docs/fixes-v7.jpg` (full size in `shots/v7_fixes.jpg`, which git ignores).

## 1. Files found (step 0)

| Part | Files |
|---|---|
| (a) Header and mobile menu | `src/components/Chrome.jsx` (`Header`, `MobileMenu`), `src/styles.css` (`.hdr*`, `.nav*`, `.more*`, `.burger*`, `.menu*`, `:root --hdr*`) |
| (b) Sustainability section with stat cards | `src/components/ui.jsx` (`ImpactBand`, `Stats`), `src/data.js` (`impact`, `impactNote`), and the same cards on `src/pages/Sustainability.jsx` |
| (c) Gallery cards | `src/components/GalleryGrid.jsx` (home preview `limit={6}` and `/gallery`), `src/styles.css` (`.gbtn`, `.gzoom`) |

The project-wide placeholder rule also touched: `src/data.js`, `src/components/Quote.jsx`, `src/components/ContactForm.jsx`, `src/pages/About.jsx`, `Contact.jsx`, `Legal.jsx`, `ProductDetail.jsx`, `Quality.jsx`, `Gallery.jsx`, `Suppliers.jsx`, and the footer data lines in `Chrome.jsx`.

## 2. Changes per file

### Fix 1: floating rounded header (`Chrome.jsx`, `styles.css`)
- `.hdr` is now a pill inset from the edges: 10px on mobile, 16px on tablet and 24px on desktop (≥1180). It is capped at 1400px wide and centred. Top offset: `10/14/16px + env(safe-area-inset-top)`. Radius: 22, 24 and 26px.
- Glass sits on `.hdr::before`. Over the hero it is dark glass (`rgba(14,42,31,.42)` + `blur(16px)`) with a thin `rgba(245,240,228,.16)` border. Once scrolled it is cream glass (`rgba(251,248,240,.8)`) with a low-contrast forest border, and the shadow deepens. Browsers without backdrop-filter get solid fallbacks (`.9` dark, `.97` cream) through `@supports`. The old full-width gradient (`.hdr::after`) was removed.
- When scrolled the bar shrinks by 4px. Transitions run 250–300ms, and reduced motion sets them to ~0 (global rule, verified).
- Kept: hide on scroll down and show on scroll up (it now translates past its own top offset), the logo, the Menu pill and its morph, the "Get a Quote" amber CTA, the More dropdown, the focus trap, Esc returning focus, the skip link, aria-current and focus rings.
- Desktop active state: the amber underline is kept and the active link also gets a soft pill background (light on the dark state, forest 8% on the cream state).
- Spacing: `--hdr` still means "space the header takes from the top" (`--hdr-top + --hdr-h` = 66px on mobile, 70px on tablet, 78px on desktop, against 64/64/76 before). Every existing `calc(var(--hdr) + …)` offset, including the hero top padding, sticky asides, scroll-margins and the process pin, adjusts by itself. No hero rules were edited.
- Mobile menu: it is no longer full screen. It is a rounded panel that drops from 8px under the header, with the same inset and radius. On ≥640px it is right-aligned and up to 440px wide. `max-height` follows the viewport (`100dvh` minus the header and the safe area), with internal scroll (`data-lenis-prevent`, `overscroll-behavior: contain`). Open and close is a fade plus a 10px slide or scale (~300ms). A new scrim dims the page, and a tap outside closes the menu. The contents are unchanged: the 11 links, Quote, Call, WhatsApp and the legal name. Links are 48px tall, or 44px when the viewport is under 760px tall. Scroll lock, close on link click, Esc, `aria-expanded`, `aria-label` and the dialog role are all kept.

### Fix 2: no "TBC" or placeholder visible
- `data.js`: new `has(v)`. It is false for empty, `TBC`, anything containing `PLACEHOLDER`, a `[bracketed]` token or `XXXX`, and for arrays with no real item. Also new: `` opt`…${v}…` `` (returns the sentence only when every value is real) and `sentence(...)` (joins the non-empty parts). New `facts` object holds every figure that is still missing, plus `ph.story`. **All placeholder values are still in `data.js`.** Fill one in and it appears automatically.
- Home sustainability (`ImpactBand`) and `/sustainability`: the three TBC cards are now the qualitative cards Raj specified ("Residue put to use", "Income for farmers and mills", "A cleaner replacement for coal"). They keep the card design, the amber top line and the grid, and use the cloud, field and boiler icons. Each item keeps an optional `value: 'TBC'` with `unit` and `metric`. `Stats` renders the number style only when `has(value)`, the text style (`.scard-h` bold headline + text) when the value is missing, and nothing when there is neither. The note is now "Actual impact depends on the fuel replaced, raw material and plant efficiency." The "Our sustainability approach" button and link are unchanged.
- The other visible placeholders are hidden or rewritten minimally. See the table in section 3.

### Fix 3: gallery (`GalleryGrid.jsx`, `styles.css`)
- The `⤢` `.gzoom` circle is removed from the markup and its CSS is deleted, on both the home preview and `/gallery`. No empty container is left.
- The whole card is still one native `<button>`, so Enter and Space open the lightbox. It now has `aria-label="Open image: {title}"`, `aria-haspopup="dialog"`, `cursor: pointer` (was zoom-in) and a visible 3px forest focus ring around the card.
- The image, the "Illustrative image"/"Representative photo" label, the category, the title, the "Open full gallery" button and the lightbox (arrows, swipe, Esc, focus return) are unchanged.

## 3. Every TBC / PLACEHOLDER occurrence

"Visible before" means shown on the rendered site before v7. After v7 the automated scan found none of them in `innerText`, `textContent`, aria-label/alt/title, the page title or the meta description, on any of the 18 routes at 390 and 1280 (see section 4).

| Where | Value | Visible before | What was done |
|---|---|---|---|
| `impact[0..2]` (home band + /sustainability) | `TBC` + `[PLACEHOLDER: tonnes …/CO₂ …]` | yes | Qualitative cards. The value stays `'TBC'` in data and the numeric style appears when it is real |
| `impactNote` | "These figures will be filled in…" | yes | Replaced with Raj's sentence |
| /sustainability "Our impact" heading | "Measured from our own records." | yes (implied numbers) | Shows "Where the impact comes from." until any impact value is real, then the old heading returns (judgment call) |
| `ph.phone/email/address/gst/cin/hours/response/map` | `[PLACEHOLDER: …]` | yes (About, Contact, Quote block, Legal card, menu) | Rows and lines are filtered with `has()`. "We reply within …" is dropped from the Contact and Quote ledes. The Contact location shows the region only (`Bihar, India`). Hours and Map only render when real |
| About "Our story: [PLACEHOLDER…]" | `ph.story` | yes | Hidden until real |
| "Contact details shown are placeholders" ×5 (Footer, Quote, About, Contact, Legal) | note text | yes | Removed |
| Mobile menu legal line "Phone: [PLACEHOLDER…]" + Call aria-label | `ph.phone` | yes | Shows "Bihar, India" only. The aria-label is "Call us" until there is a phone number |
| Footer `site.phone` `+91 XXXXX XXXXX`, `site.email` `hello@[your-domain].in`, `site.address` `Plot [XX]…`, `site.gst` `GSTIN: [XXX…]` | site.* | yes | **Footer: minimal conditional render**. See section 6 |
| `site.whatsapp` / `FALLBACK_NUMBER` `91XXXXXXXXXX` (`lib/whatsapp.js`) | number | no (only inside a wa.me URL, which already drops it when invalid) | Unchanged |
| ContactForm fallback "Our WhatsApp number is not set on this site yet…" | text | yes (after send) | Now reads "If WhatsApp asks you to choose a chat, or did not open, use the buttons below." Open WhatsApp and Copy message are kept |
| Product `cv`, `ash`, `sizes`, Moisture/Length/Bulk density (`PH()`) | `[PLACEHOLDER: …]` | yes (spec table, size picker, card chips) | Spec rows are filtered. The size picker and chips render only for real sizes. If any row is hidden, the note reads "Detailed specifications are shared with each quote. Batch properties depend on raw material and should be checked on a trial load." |
| Pellets `feed` | `[PLACEHOLDER: pellet raw-material mix]` | yes | Hidden in the spec table, the product card and the "Raw material" card |
| `specNote` "Specifications marked [PLACEHOLDER]…" | text | yes | Rewritten as above |
| `compareRows` Calorific value | `[PLACEHOLDER: typical kcal/kg…]` | yes (home, products, sustainability) | Row hidden until the biomass value is real (`facts.cvTypical`) |
| `pricing` References | `[PLACEHOLDER: client references…]` | yes | Item hidden (2 items show) |
| Manufacturing stage 02 "Target moisture: …" | `facts.targetMoisture` | yes | Sentence dropped until real |
| Manufacturing stage 04 "standard diameters: …" | `facts.diameters` | yes | Now reads "…formed in standard diameters." |
| Quality `checks[].v` (4) | `[PLACEHOLDER: …]` | yes | The big value line is hidden per card |
| Quality moisture "Method: …" | `facts.testMethod` | yes | Sentence dropped |
| `qualityNote` "Certifications: …" | `facts.certifications` | yes | Sentence dropped |
| FAQ calorific value / moisture | `facts.cvRange`, `facts.maxMoisture` | yes | "Calorific value and moisture vary by raw material and batch, so we recommend checking them on a trial load." The full sentence returns when the values are real |
| FAQ sizes | `facts.briquetteDia`, `facts.pelletDia` | yes | First sentence dropped. The guidance sentence stays |
| FAQ minimum order | `facts.moq` | yes | "Minimum order: …" dropped. The trial-load sentence stays |
| FAQ delivery | `facts.deliveryArea` | yes | "Delivery area: …" dropped |
| Suppliers hero "Purchase areas: …" | `facts.purchaseAreas` | yes | Sentence dropped |
| Gallery hero "…will be added: [PLACEHOLDER…]" | `facts.plantPhotos` | yes | "…photos of our own plant will be added." |
| Terms "Governing law: courts at […]" | `facts.jurisdiction` | yes | "Laws of India." |
| `data.js` / `whatsapp.js` code comments mentioning placeholders | comments | no | Unchanged |
| Form `placeholder=` attributes (e.g. "e.g. 98XXX XXXXX") | input hints | input hint only | Unchanged (ordinary form hints, not data) |

## 4. Testing

Build: `npm run build` passes. The tests are headless Chrome against `dist/`. Scripts are in `/workspace/work/tools`.

- **rbt5**: all 17 routes at 360, 390, 768 and 1280. 0 errors, 0 broken or covered images, 0 horizontal overflow, 0 tap targets under 44px.
- **v5chk**: 18 routes (including 404) at 390 and 1280. One h1 per page, titles and meta descriptions present, all alts filled, no heading jumps, no text overflowing its card. It needed no change.
- **kbd5** (updated): Tab order and the skip link work. Enter opens the menu with focus on the first link, focus stays trapped for 20 Tabs, aria-current is set, the ring is amber, and Esc closes the menu and returns focus to the burger. A link click closes it and unlocks scroll. **New:** the panel radius matches the header, the panel sits below the header with the same insets, Space opens it and a tap outside (scrim) closes it. Desktop aria-current, the More dropdown keyboard and Esc, and the scrolled-header ring all pass.
- **enq6**: 34/34 at 390 and 34/34 at 1280. The WhatsApp form, the modal and the fallback still work.
- **rbt6v5** (updated): the gallery has 0 expand icons and the label is "Open image: …". The lightbox, arrows and Esc work. The size picker is not rendered while sizes are placeholders. "Get a quote" on a product page opens the modal with the product pre-selected. Routing, deep hash, back, menu and reduced motion pass. No errors.
- **v7chk** (new, `tools/v7chk.js`):
  - Every route at 390 and 1280: after a full scroll with reveals forced visible, `innerText`, `textContent`, aria-label/alt/title, the title and the meta description contain no `TBC`, `PLACEHOLDER`, `XXXX`, `[your-domain` or "placeholder(s)". Result: **0 hits**. The open mobile menu text was also clean at 360, 390 and 768.
  - Header against hero text: on every route at 360, 390, 768 and 1280, the header rect never intersects any `.hero-in` child (eyebrow, crumbs, h1 or lede). This holds at the top and after scrolling down then back up. Result: **0 overlaps**. Example on Home: header bottom at 66/66/70/78px, first hero text at 156/156/411/281px.
  - Gallery at 390 and 1280, home and /gallery: 0 `.gzoom`, no `⤢` glyph, no empty child. Click, Enter and Space open the lightbox and Esc closes it. Focus returns to the card. Cursor is pointer, the ring is 3px forest, the label shows on the image, and the "Open full gallery" button is present on home.
  - Reduced motion: header and menu transitions are ~0s.

### Manual checklist for Raj
1. 360 phone: the pill sits 10px from the edges with rounded corners, over the hero (dark glass). Scroll down and it hides. Scroll up and it returns as cream glass. Hero text is never under it.
2. Tablet 768: the pill is inset 16px and shows Get a Quote and Menu. The menu is a right-aligned rounded panel, and tapping outside closes it.
3. Desktop 1280: inline nav inside the pill, the active link has a pill background and an amber underline, the More dropdown works, and the amber Get a Quote CTA is on the right.
4. Menu: open with a tap, Enter or Space. Esc closes it, a link closes it, and the page behind does not scroll. Call, WhatsApp and Get a Quote are present, and the legal line has no phone placeholder.
5. Sticky: on every route the header stays reachable when you scroll up. In-page anchors (industries `#rice-mills`) land below it.
6. Sustainability (home band and /sustainability): three text cards, no numbers, the new note, and the button goes to /sustainability.
7. Gallery: no circle icon. Tapping anywhere on a card (image or caption) opens it full screen. Tab to a card, then Enter opens it and Esc closes it.
8. Product pages and Contact, About, Legal: no "[PLACEHOLDER", "TBC", "XXXX" or "placeholders" notes anywhere. The footer shows only the business hours line under Contact.

## 5. a) What changed / b) What was not touched

**a) Changed:** the header shell (pill, glass, inset, safe-area, active state), the mobile menu container (rounded panel and scrim), the `--hdr` variables, the `Stats` renderer (optional value with a text style), the impact data and note, the placeholder hiding across the pages and data listed in section 3, the gallery card trigger, and two test scripts (`kbd5.js`, `rbt6v5.js`) plus the new `v7chk.js`.

**b) Not touched:** routing, the colour palette, fonts, the hero sections (markup and CSS), the preloader, GSAP and Lenis animations, the page transitions, the process line, the floating WhatsApp button, the footer layout and styles, the lightbox, the forms' logic and the WhatsApp message builder, `package.json` and dependencies, and the Vite/Vercel config.

## 6. Judgment calls
- **Footer:** Raj marked it off-limits, but it showed `+91 XXXXX XXXXX`, `hello@[your-domain].in`, `Plot [XX]…` and `GSTIN: [XXX…]`, plus "Contact details shown are placeholders." Hiding these through data alone was not possible: the footer rendered five `<span>`s and a hard-coded `<small>` unconditionally, so empty values would leave empty spans and the note would remain. I made the **minimal conditional-render change** to the Contact column only. The five spans became `[site.phone, site.email, site.address, site.gst, site.hours].filter(has).map(v => <span>{v}</span>)`, and the `<small>` note was removed. No class, layout or style changed, and the values stay in `site.*`, so they appear again when real. The column now shows "Mon–Sat, 9:00–18:00 IST" (`site.hours`). That value is not a placeholder pattern, but v5 marked page-level hours as `[PLACEHOLDER: business hours]`. **Please confirm the hours are real**, or set `site.hours` to a placeholder and it will be hidden.
- Header over the hero: the cream pill would sit on a dark photo, so the top state is dark glass (light text) and the cream glass starts at 40px of scroll. Both stay readable.
- Hide on scroll down was kept as existing behaviour.
- /sustainability heading: "Measured from our own records." would be untrue with no figures, so it shows "Where the impact comes from." until a value is filled.
- The Contact "Where to find us" block shows only the region until a real address exists, rather than disappearing (one honest line).
- The pellets product page has a one-row spec table (Binder) plus the "shared with each quote" note.
- The impact cards keep three icons (cloud, field, boiler). Each card keeps an optional figure slot mapped to the old metric (CO₂ avoided, residue bought, fuel supplied).

## Appendix: full updated code of each changed component

### src/components/Chrome.jsx: Header, MobileMenu, Footer (preloader below them unchanged)

```jsx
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
```

### src/components/ui.jsx: Stats (+ ImpactBand, unchanged markup)

```jsx
/** Stat cards: icon, count-up number, unit, label and an amber accent line, revealed in a stagger.
 *  Items with a `value` field are optional-figure cards: a real value renders the number style (value + unit + metric);
 *  a missing / 'TBC' value renders the text style (bold title + text); with neither, the card is not rendered. */
const statMode = (s) => {
  if (s.value === undefined) return has(s.display) ? 'num' : null;
  if (has(s.value)) return 'num';
  return has(s.title) ? 'text' : null;
};
export function Stats({ items = stats, dark }) {
  const list = items.map((s) => [s, statMode(s)]).filter(([, m]) => m);
  if (!list.length) return null;
  return (
    <ul className={`scards scards-${list.length}${dark ? ' scards-glass' : ''}`} data-stagger>
      {list.map(([s, mode]) => (
        <li key={s.title || s.label} className={`scard${mode === 'text' ? ' scard-text' : ''}`}>
          <span className="scard-line" aria-hidden="true" />
          <span className="scard-ic" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{STAT_ICONS[s.icon] || STAT_ICONS.leaf}</svg>
          </span>
          {mode === 'num' ? (
            <span className="scard-v">
              <b className="scard-n" data-count={s.to} data-from={s.from} data-pre={s.pre}>{s.value !== undefined ? s.value : s.display}</b>
              {has(s.unit) && <span className="scard-u">{s.unit}</span>}
            </span>
          ) : (
            <span className="scard-v"><b className="scard-h">{s.title}</b></span>
          )}
          <span className="scard-l">{mode === 'num' && s.value !== undefined ? (has(s.metric) ? s.metric : s.text) : (s.label || s.text)}</span>
        </li>
      ))}
    </ul>
  );
}


// ...
export function ImpactBand({ cta = true }) {
  return (
    <section className="impact">
      <div className="impact-media"><Photo name="field" alt="Green paddy fields at sunrise" fill reveal={false} sizes="100vw" tag="Illustrative image" parallax /></div>
      <div className="impact-shade" aria-hidden="true" />
      <div className="wrap impact-in">
        <p className="eyebrow eyebrow-l" data-fade>Sustainability</p>
        <h2 data-split>Less smoke over the fields. <em>Less coal in the boiler.</em></h2>
        <p className="lede lede-l" data-fade>Briquettes give crop and wood residue a use as industrial fuel, instead of being left to rot or burnt in the open, and give farmers and mills an income from it.</p>
        <Stats items={impact} dark />
        <p className="note note-l impact-note" data-fade>{impactNote}</p>
        {cta && <Link to="/sustainability" className="btn btn-amber" data-fade>Our sustainability approach <Arrow /></Link>}
      </div>
    </section>
  );
}
```

### src/components/GalleryGrid.jsx

```jsx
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
```

### src/components/Quote.jsx

```jsx
import ContactForm from './ContactForm.jsx';
import { WaButton } from './ui.jsx';
import { site, ph, has } from '../data.js';

export default function Quote({ id = 'quote', eyebrow = 'Get a quote', title = <>Let's light up <em>your plant.</em></> }) {
  return (
    <section className="sec quote" id={id}>
      <div className="wrap quote-grid">
        <div className="quote-l">
          <p className="eyebrow eyebrow-l" data-fade>{eyebrow}</p>
          <h2 data-split>{title}</h2>
          <p className="lede lede-l" data-fade>Tell us your boiler or kiln, monthly tonnage and delivery city. We will suggest a suitable fuel and size and send a per-tonne quote.{has(ph.response) && <> We reply to every enquiry within {ph.response}.</>}</p>
          <div className="quote-act" data-fade><WaButton text={`Hello ${site.name}, I'd like a quote for biomass briquettes.`} className="btn btn-amber" /></div>
          {has([ph.phone, ph.email, ph.address, ph.hours]) && (
            <ul className="quote-det" data-fade>
              {[['Phone', ph.phone], ['Email', ph.email], ['Address', ph.address], ['Hours', ph.hours]].filter(([, v]) => has(v)).map(([k, v]) => <li key={k}><span>{k}</span>{v}</li>)}
            </ul>
          )}
        </div>
        <div className="quote-r" data-fade><ContactForm /></div>
      </div>
    </section>
  );
}
```

### src/pages/About.jsx

```jsx
import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import { Page, PageHero, Head, ProductCards, Arrow } from '../components/ui.jsx';
import { values, workWith, site, ph, has } from '../data.js';

export default function About() {
  return (
    <Page>
      <PageHero img="stack" alt="Stacked biomass briquettes ready for dispatch" eyebrow="About us" title={<>About <em>HN Greenfuel</em></>} lede="A Bihar company turning farm and wood residue into practical fuel for industry." />

      <section className="sec">
        <div className="wrap split">
          <div>
            <p className="eyebrow" data-fade>Who we are</p>
            <h2 data-split>Practical solid fuel for <em>industrial heating.</em></h2>
            <p className="lede" data-fade>HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED (HN Greenfuel) makes biomass briquettes and pellets, also called white coal, in {site.region}. We press agricultural and wood residue into dense solid fuel for boilers, kilns and furnaces that want to use less coal.</p>
            {has(ph.story) && <p className="mute mt" data-fade>Our story: {ph.story}.</p>}
            <h3 className="h4 mt" data-fade>Why we do this</h3>
            <p className="mute" data-fade>Large amounts of crop and wood residue have little use, and some is burnt in the open. At the same time, industries need dependable heat. We connect the two by turning residue into fuel.</p>
            <h3 className="h4 mt" data-fade>Why Bihar</h3>
            <p className="mute" data-fade>Bihar is a largely agricultural state and rice is one of its main crops, so rice husk and other crop residues are available close to us. Rice mills, sawmills and farms in the region supply our raw material, which keeps sourcing distances short.</p>
            <h3 className="h4 mt" data-fade>How we make it</h3>
            <p className="mute" data-fade>Source residue, dry it, crush it to an even size, press it into briquettes or pellets, cool, pack and dispatch. <Link to="/manufacturing" className="ul">See the full process</Link>.</p>
          </div>
          <Photo name="sizes" alt="Hollow cylindrical biomass briquettes in three diameters" ratio="4 / 5" pos="45% 50%" parallax sizes="(min-width: 1024px) 45vw, 100vw" />
        </div>
      </section>

      <section className="sec sec-forest">
        <div className="wrap mv" data-stagger>
          <div className="mv-card"><p className="eyebrow eyebrow-l">Mission</p><h3 className="h3">Practical, consistent biomass fuel</h3><p>To supply consistent, fairly priced biomass fuel and help industries use less fossil coal.</p></div>
          <div className="mv-card"><p className="eyebrow eyebrow-l">Vision</p><h3 className="h3">Value from local farm residue</h3><p>Local farm and wood residue valued as an energy resource, not burnt in the open.</p></div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Head eyebrow="Our values" title={<>How we work <em>every day.</em></>} />
          <ul className="vals" data-stagger>
            {values.map(([t, d], i) => <li key={t}><span className="vals-n">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap">
          <Head eyebrow="What we make" title={<>Biomass briquettes <em>&amp; pellets.</em></>} action={<Link to="/products" className="btn btn-line">View all products <Arrow /></Link>} />
          <ProductCards />
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <Head eyebrow="Working together" title={<>How we work <em>with you.</em></>} />
            <ol className="steps5" data-stagger>{workWith.map((s, i) => <li key={s}><span>{String(i + 1).padStart(2, '0')}</span>{s}</li>)}</ol>
          </div>
          <div className="stack-cards" data-stagger>
            <div className="card"><p className="eyebrow">Our quality approach</p><h3 className="h4">Material, moisture, size &amp; handling</h3><p className="mute">We focus on raw-material selection, moisture, size and handling. Specifications are confirmed in writing for each order.</p><Link className="link" to="/quality">Quality &amp; testing <Arrow /></Link></div>
            <div className="card"><p className="eyebrow">Sustainability</p><h3 className="h4">Renewable residue fuel</h3><p className="mute">Biomass is renewable. Using residue as fuel can reduce coal use and gives waste a productive purpose. Results depend on sourcing, transport and combustion.</p><Link className="link" to="/sustainability">Sustainability overview <Arrow /></Link></div>
          </div>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap">
          <Head eyebrow="Company details" title={<>Registration &amp; <em>contact.</em></>} />
          <div className="kv" data-fade>
            <dl>
              {[['Business name', site.name], ['Legal name', site.legal], ['Region', site.region], ['CIN', ph.cin], ['GSTIN', ph.gst], ['Address', ph.address], ['Phone', ph.phone], ['Email', ph.email]]
                .filter(([, v]) => has(v)).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <CtaBand />
    </Page>
  );
}

export function CtaBand({ title = <>Looking for biomass fuel? <em>Tell us your requirement.</em></>, eyebrow = 'Enquiry', to = '/contact', cta = 'Get a Quote' }) {
  return (
    <section className="cta-band">
      <div className="wrap cta-in">
        <div>
          <p className="eyebrow eyebrow-l" data-fade>{eyebrow}</p>
          <h2 data-split>{title}</h2>
        </div>
        <Link to={to} className="btn btn-amber btn-lg" data-fade>{cta} <Arrow /></Link>
      </div>
    </section>
  );
}
```

### src/pages/Contact.jsx

```jsx
import { Link } from 'react-router-dom';
import Quote from '../components/Quote.jsx';
import { Page, PageHero } from '../components/ui.jsx';
import { site, ph, has } from '../data.js';

export default function Contact() {
  return (
    <Page>
      <PageHero img="truck" alt="Truck being loaded with bagged briquettes" short eyebrow="Contact & enquiries" title={<>Request a quote, specs <em>or a trial load.</em></>}
        lede={<>Use the form, WhatsApp or email.{has(ph.response) && <> We reply within {ph.response}.</>} Selling crop residue or sawdust? Visit our <Link to="/raw-material-suppliers" className="ul">Raw Material Suppliers</Link> page.</>} />
      <Quote id="form" />
      <section className="sec sec-sand">
        <div className="wrap">
          <p className="eyebrow" data-fade>Location</p>
          <h2 className="h3" data-split>Where to find us</h2>
          <div className="loc" data-fade>
            <p className="loc-addr">{has(ph.address) ? ph.address : site.region}</p>
            {has(ph.address) && <p className="mute">{[site.region, ph.hours].filter(has).join(' · ')}</p>}
            {!has(ph.address) && has(ph.hours) && <p className="mute">{ph.hours}</p>}
            {has(ph.map) && <p className="mute">Map: <a className="ul" href={ph.map} target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a></p>}
          </div>
        </div>
      </section>
    </Page>
  );
}
```

### src/pages/Legal.jsx

```jsx
import { Link } from 'react-router-dom';
import { Page, PageHero } from '../components/ui.jsx';
import { privacy, terms, site, ph, has } from '../data.js';
import { scrollToTarget } from '../lib/motion.js';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

function LegalPage({ title, items }) {
  return (
    <Page>
      <PageHero short eyebrow="Legal" title={title} lede={`Last updated: ${site.year}`} />
      <section className="sec">
        <div className="wrap legal">
          <details className="toc" open>
            <summary>On this page</summary>
            <ol>{items.map(([h]) => <li key={h}><a href={`#${slug(h)}`}>{h}</a></li>)}</ol>
          </details>
          <article className="legal-body">
            {items.map(([h, ps, li]) => (
              <section key={h} id={slug(h)}>
                <h2 className="h4">{h}</h2>
                {ps.map((p) => <p key={p}>{p}</p>)}
                {li && <ul>{li.map((x) => <li key={x}>{x}</li>)}</ul>}
              </section>
            ))}
            <div className="card">
              <p className="eyebrow">Contact details</p>
              <h3 className="h4">Questions or requests</h3>
              <ul className="kv-list">{[['Business', site.legal], ['Email', ph.email], ['Phone', ph.phone], ['Address', ph.address]].filter(([, v]) => has(v)).map(([k, v]) => <li key={k}><span>{k}</span>{v}</li>)}</ul>
              <Link to="/contact" className="link">Go to Contact page →</Link>
            </div>
            <button type="button" className="btn btn-line btn-sm" onClick={() => scrollToTarget(0)}>Back to top ↑</button>
          </article>
        </div>
      </section>
    </Page>
  );
}

export const Privacy = () => <LegalPage title="Privacy Policy" items={privacy} />;
export const Terms = () => <LegalPage title="Terms of Service" items={terms} />;
```

### src/pages/ProductDetail.jsx

```jsx
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import { Page, Head, Arrow } from '../components/ui.jsx';
import { products, specNote, specPendingNote, has } from '../data.js';
import { openEnquiry } from '../lib/enquiry.js';

const PH = (s) => `[PLACEHOLDER: ${s}]`;
import NotFound from './NotFound.jsx';

export default function ProductDetail() {
  const { slug } = useParams();
  const p = products.find((x) => x.slug === slug);
  const sizes = p ? p.sizes.filter(has) : [];
  const [size, setSize] = useState(sizes[0] || '');
  if (!p) return <NotFound />;
  const q = (trial) => `/contact?product=${encodeURIComponent(p.name)}${trial ? '&trial=1' : ''}`;
  const others = products.filter((x) => x.slug !== slug);
  const specAll = [['Calorific value (GCV)', p.cv], ['Moisture', PH('max %')], ['Ash content', p.ash], ['Diameter', sizes.join(' / ')], ['Length', PH('mm')], ['Bulk density', PH('kg/m³')], ['Binder', 'None (natural lignin)'], ['Main raw material', p.feed]];
  // rows without a real value are hidden; they appear automatically once the value is filled in data.js
  const spec = specAll.filter(([, v]) => has(v));
  const pending = spec.length < specAll.length;
  return (
    <Page>
      <section className="hero hero-plain hero-pd">
        <div className="hero-shade" aria-hidden="true" />
        <div className="wrap hero-in pd-grid">
          <div className="pd-l">
            <nav className="crumbs" aria-label="Breadcrumb" data-fade><Link to="/">Home</Link><span>/</span><Link to="/products">Products</Link><span>/</span><span aria-current="page">{p.short}</span></nav>
            <p className="eyebrow eyebrow-l" data-fade>Biomass fuel · HN Greenfuel</p>
            <h1 data-split>{p.name}</h1>
            <p className="hero-lede" data-fade>{p.long}</p>
            {sizes.length > 0 && <div className="sizepick" data-fade>
              <p id="sz">Available sizes</p>
              <div className="seg seg-l" role="radiogroup" aria-labelledby="sz">
                {sizes.map((s) => <button key={s} type="button" role="radio" aria-checked={size === s} className={size === s ? 'on' : ''} onClick={() => setSize(s)}>{s}</button>)}
              </div>
            </div>}
            <div className="hero-act" data-fade>
              <button type="button" className="btn btn-amber" onClick={(e) => openEnquiry(p.name, e.currentTarget)} aria-haspopup="dialog">Get a quote <Arrow /></button>
              <Link to={q(true)} className="btn btn-glass">Request trial load</Link>
            </div>
          </div>
          <div className="pd-r" data-fade>
            <Photo name={p.img} alt={p.alt} ratio="4 / 3" eager sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split split-top">
          <div>
            <Head eyebrow="Technical details" title={<>Fuel <em>specifications</em></>} />
            {spec.length > 0 && <dl className="spec" data-stagger>{spec.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
            <p className="note">{pending ? `${specPendingNote} ${specNote}` : specNote}</p>
          </div>
          <div className="stack-cards" data-stagger>
            <div className="card"><p className="eyebrow">Best uses</p><h3 className="h4">Where it works well</h3><ul className="ticks">{p.uses.map((u) => <li key={u}>{u}</li>)}</ul></div>
            {has(p.feed) && <div className="card"><p className="eyebrow">Raw material</p><h3 className="h4">What it is made from</h3><p className="mute">{p.feed}</p></div>}
            <div className="card"><p className="eyebrow">Packing &amp; dispatch</p><h3 className="h4">Supply options</h3><p className="mute">{p.supply}</p></div>
          </div>
        </div>
      </section>

      <section className="sec sec-sand">
        <div className="wrap">
          <Head eyebrow="More grades" title={<>Other biomass fuels <em>we make.</em></>} action={<Link to="/products" className="btn btn-line">All products <Arrow /></Link>} />
          <ul className="mini" data-stagger>
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/products/${o.slug}`} className="mini-a">
                  <Photo name={o.img} alt={o.alt} ratio="16 / 10" sizes="(min-width: 1024px) 30vw, 100vw" />
                  <span className="mini-b"><b>{o.name}</b><span className="mute">{o.d}</span><span className="link">View {o.short} <Arrow /></span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Page>
  );
}
```

### src/pages/Quality.jsx

```jsx
import Photo from '../components/Photo.jsx';
import Quote from '../components/Quote.jsx';
import { Page, PageHero, Head } from '../components/ui.jsx';
import { checks, qualityNote, has } from '../data.js';

export default function Quality() {
  return (
    <Page>
      <PageHero img="pellets" alt="Close-up of dense cylindrical biomass fuel pellets" eyebrow="Quality control" title={<>Checked before it reaches <em>your boiler.</em></>} lede="Steady heat starts with dry raw material, clean screening and regular checks on moisture, ash and density at each stage, from sourcing to dispatch." />
      <section className="sec">
        <div className="wrap">
          <Head eyebrow="Core checks" title={<>What we verify <em>on every grade.</em></>} lede="Lab-tested values will be listed here. Independent third-party or buyer-site testing is welcome on trial lots." />
          <ul className="checks" data-stagger>
            {checks.map((c, i) => (
              <li key={c.t} className="check">
                <span className="check-n">{String(i + 1).padStart(2, '0')}</span>
                {has(c.v) && <span className="check-v">{c.v}</span>}
                <h3>{c.t}</h3>
                <p>{c.d}</p>
                <p className="check-why"><b>Why it matters:</b> {c.why}</p>
              </li>
            ))}
          </ul>
          <div className="qnote" data-fade>
            <Photo name="sizes" alt="Uniform hollow biomass briquettes in three diameters" ratio="16 / 9" sizes="(min-width: 1024px) 40vw, 100vw" />
            <p><b>Note:</b> {qualityNote}</p>
          </div>
        </div>
      </section>
      <Quote eyebrow="Sample trial request" title={<>Book a sample <em>trial load.</em></>} />
    </Page>
  );
}
```

### src/pages/Gallery.jsx

```jsx
import GalleryGrid from '../components/GalleryGrid.jsx';
import { Page, PageHero } from '../components/ui.jsx';
import { imageNote, facts, opt } from '../data.js';

export default function Gallery() {
  return (
    <Page>
      <PageHero img="pellets" alt="Close-up of dense cylindrical biomass fuel pellets" eyebrow="Gallery" title={<>Briquettes, machinery <em>&amp; raw materials.</em></>} lede={`Tap any photo to open it full screen. Illustrative images are clearly labelled; ${opt`photos of our own plant: ${facts.plantPhotos}.` || 'photos of our own plant will be added.'}`} />
      <section className="sec">
        <div className="wrap">
          <GalleryGrid />
          <p className="note">{imageNote} Credits for Wikimedia Commons photos are in the footer.</p>
        </div>
      </section>
    </Page>
  );
}
```

### src/pages/Suppliers.jsx

```jsx
import Photo from '../components/Photo.jsx';
import SupplierForm from '../components/SupplierForm.jsx';
import { Page, PageHero } from '../components/ui.jsx';
import { supplierPerks, residueTypes, facts, opt, sentence } from '../data.js';

export default function Suppliers() {
  return (
    <Page>
      <PageHero img="husk" alt="Close-up of rice husk" pos="50% 50%" eyebrow="For farmers, aggregators & mills" title={<>Sell your crop residue <em>&amp; sawdust to us.</em></>} lede={sentence('HN Greenfuel buys clean, dry rice husk, sawdust, groundnut shell, mustard stalk, cotton stalk and bagasse.', opt`Purchase areas: ${facts.purchaseAreas}.`)} />
      <section className="sec">
        <div className="wrap split">
          <h2 className="sr-only">Why sell your residue to HN Greenfuel</h2>
          <Photo name="raw" alt="Dry agricultural residues and sawdust ready for briquetting" ratio="4 / 3" parallax sizes="(min-width: 1024px) 45vw, 100vw" />
          <ul className="perks" data-stagger>
            {supplierPerks.map(([t, d]) => <li key={t}><h3>{t}</h3><p className="mute">{d}</p></li>)}
          </ul>
        </div>
      </section>
      <section className="sec sec-sand">
        <div className="wrap quote-grid">
          <div>
            <p className="eyebrow" data-fade>Supplier registration</p>
            <h2 data-split>Tell us what biomass <em>you have.</em></h2>
            <p className="lede" data-fade>Share the residue type, rough tonnage, condition and your village or mill location. We will reply with rates and pickup options.</p>
            <p className="chips chips-lg" data-fade>{residueTypes.map((r) => <span key={r}>{r}</span>)}</p>
          </div>
          <div data-fade><SupplierForm /></div>
        </div>
      </section>
    </Page>
  );
}
```

### src/pages/Sustainability.jsx

```jsx
import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import { Page, PageHero, Head, Stats, Compare, Arrow } from '../components/ui.jsx';
import { impact, impactNote, has } from '../data.js';

const loop = [
  ['Income for farmers & mills', 'Rice husk, sawdust, shells and stalks earn a payment instead of being a disposal problem.'],
  ['Less open burning', 'Residue that is sold is not burnt in the field, which means less seasonal smoke.'],
  ['Biogenic carbon fuel', 'Replacing mined coal with plant-based fuel reduces fossil carbon emissions and usually means less ash to handle.'],
  ['No chemical binders', 'Pressure and heat bind the lignin already in the plant fibre.'],
];

export default function Sustainability() {
  return (
    <Page>
      <PageHero img="field" alt="Green paddy fields at sunrise" eyebrow="Sustainability" title={<>Less smoke over farms. <em>Less coal in boilers.</em></>} lede="Turning crop stalks, rice husk and wood shavings into dense fuel helps with two problems at once: open burning of residue and dependence on fossil coal." />

      <section className="sec">
        <div className="wrap split">
          <div>
            <p className="eyebrow" data-fade>Stopping stubble burning</p>
            <h2 data-split>Giving harvest residue <em>a buyer.</em></h2>
            <p className="lede" data-fade>Farmers often burn paddy straw and mustard or cotton stalks because clearing fields before the next sowing window is costly and nobody collects the residue.</p>
            <p className="mute mt" data-fade>Regular industrial demand for dry residue gives growers and aggregators a reason to collect and sell stalks instead of burning them.</p>
          </div>
          <div className="duo">
            <Photo name="burning" alt="Smoke rising from crop-residue burning in a field, a farmer watching" ratio="4 / 5" parallax sizes="(min-width: 1024px) 25vw, 50vw" tag="Photo: CIAT, CC BY-SA 2.0" />
            <Photo name="field" alt="Green paddy fields at sunrise" ratio="4 / 5" sizes="(min-width: 1024px) 25vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="sec sec-forest">
        <div className="wrap">
          <Head eyebrow="Waste-to-energy & farmer benefits" title={<>A circular <em>rural–industrial loop.</em></>} />
          <ul className="loop" data-stagger>
            {loop.map(([t, d], i) => <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
          <Link to="/raw-material-suppliers" className="btn btn-amber" data-fade>Supply raw biomass to us <Arrow /></Link>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          {/* the 'measured' heading returns once any impact figure is real */}
          <Head eyebrow="Our impact" title={impact.some((s) => has(s.value)) ? <>Measured from <em>our own records.</em></> : <>Where the impact <em>comes from.</em></>} />
          <Stats items={impact} />
          <p className="note">{impactNote}</p>
        </div>
      </section>

      <section className="sec sec-sand"><div className="wrap"><Compare /></div></section>
    </Page>
  );
}
```

### src/data.js (diff against v6, a711f10)

```diff
diff --git a/src/data.js b/src/data.js
index 93f69b5..a100727 100644
--- a/src/data.js
+++ b/src/data.js
@@ -19,4 +19,17 @@ export const site = {
 
 // Page-content contact placeholders in the [PLACEHOLDER: …] format. The footer and the tel/WhatsApp link logic still use site.*.
+// has(v): true only for a real value. False for empty, 'TBC', anything containing PLACEHOLDER, a [bracketed] placeholder or XXXX.
+// Every field without real data renders nothing (or qualitative text) — fill the value here and it appears automatically.
+export const has = (v) => {
+  if (v == null || v === false) return false;
+  if (Array.isArray(v)) return v.some(has);
+  const t = String(v).trim();
+  if (!t || /^tbc$/i.test(t)) return false;
+  return !/PLACEHOLDER|\[[^\]]*\]|XXXX/i.test(t);
+};
+// opt`text ${value} text` → the sentence when every value is real, otherwise ''. sentence(...) joins the non-empty parts.
+export const opt = (strs, ...vals) => (vals.every(has) ? strs.reduce((a, x, i) => a + x + (i < vals.length ? vals[i] : ''), '') : '');
+export const sentence = (...parts) => parts.filter(Boolean).join(' ');
+
 export const ph = {
   phone: '[PLACEHOLDER: phone number]',
@@ -28,4 +41,24 @@ export const ph = {
   response: '[PLACEHOLDER: response time, e.g. 1 working day]',
   map: '[PLACEHOLDER: Google Maps link]',
+  story: '[PLACEHOLDER: founding year, founders and how the company started]',
+};
+
+// Figures that HN Greenfuel has not supplied yet. Sentences that use them read naturally without them (see opt/sentence).
+export const facts = {
+  cvRange: '[PLACEHOLDER: calorific value range in kcal/kg]',
+  cvTypical: '[PLACEHOLDER: typical kcal/kg from lab test]',
+  maxMoisture: '[PLACEHOLDER: max moisture %]',
+  targetMoisture: '[PLACEHOLDER: target moisture %]',
+  diameters: '[PLACEHOLDER: briquette and pellet diameters]',
+  briquetteDia: '[PLACEHOLDER: briquette diameters]',
+  pelletDia: '[PLACEHOLDER: pellet diameters]',
+  moq: '[PLACEHOLDER: minimum order quantity]',
+  deliveryArea: '[PLACEHOLDER: districts and states served]',
+  purchaseAreas: '[PLACEHOLDER: districts where we buy]',
+  certifications: '[PLACEHOLDER: certifications, if any]',
+  testMethod: '[PLACEHOLDER: test method or equipment]',
+  references: '[PLACEHOLDER: client references, certifications or testimonials, shared with permission]',
+  jurisdiction: '[PLACEHOLDER: city of jurisdiction]',
+  plantPhotos: '[PLACEHOLDER: real plant and product photos]',
 };
 
@@ -114,5 +147,5 @@ export const compareRows = [
   ['Sulphur', 'Generally low', 'Generally low', 'Present; varies by grade'],
   ['Ash', 'Usually lower than Indian coal; varies by raw material', 'Usually lower than Indian coal; varies by raw material', 'Indian thermal coal is typically high-ash'],
-  ['Calorific value', '[PLACEHOLDER: typical kcal/kg from lab test]', '[PLACEHOLDER: typical kcal/kg from lab test]', 'Varies widely by grade'],
+  ['Calorific value', facts.cvTypical, facts.cvTypical, 'Varies widely by grade'], // row hidden until the biomass value is real
   ['Size and handling', 'Uniform logs; bagged or loose', 'Small, free-flowing; suits auto feeders', 'Irregular lumps and fines'],
   ['Best suited for', 'Boilers, kilns and furnaces', 'Automatic feeders and burners', 'Coal-fired systems'],
@@ -137,7 +170,7 @@ export const steps = [
 export const stages = [
   { n: '01', icon: 'collect', tag: 'Sourcing', t: 'Source', d: 'Rice husk, sawdust, groundnut shell, mustard stalk, cotton stalk and bagasse are bought from mills and farms.', x: 'Each incoming lot is weighed and stored under cover to keep rain and damp out.', img: 'raw', alt: 'Raw biomass residues: rice husk, sawdust, groundnut shell, stalks and bagasse' },
-  { n: '02', icon: 'dry', tag: 'Moisture control', t: 'Dry', d: 'Material is dried to a low, even moisture level.', x: 'Even drying keeps density uniform. Target moisture: [PLACEHOLDER: target moisture %].', img: 'dryer', alt: 'Rotary drum dryer drying agricultural residue in an industrial shed' },
+  { n: '02', icon: 'dry', tag: 'Moisture control', t: 'Dry', d: 'Material is dried to a low, even moisture level.', x: sentence('Even drying keeps density uniform.', opt`Target moisture: ${facts.targetMoisture}.`), img: 'dryer', alt: 'Rotary drum dryer drying agricultural residue in an industrial shed' },
   { n: '03', icon: 'crush', tag: 'Uniform size', t: 'Crush', d: 'Crushing and screening give an even particle size.', x: 'Even particles feed smoothly into the press and help the fuel hold its shape.', img: 'sawdust', alt: 'Milled sawdust ready for pressing' },
-  { n: '04', icon: 'press', tag: 'Densification', t: 'Densify', d: 'High pressure compacts the material into dense fuel.', x: 'Briquettes and pellets are formed in standard diameters: [PLACEHOLDER: briquette and pellet diameters].', img: 'press', alt: 'Briquetting press compressing biomass into a solid cylindrical log' },
+  { n: '04', icon: 'press', tag: 'Densification', t: 'Densify', d: 'High pressure compacts the material into dense fuel.', x: opt`Briquettes and pellets are formed in standard diameters: ${facts.diameters}.` || 'Briquettes and pellets are formed in standard diameters.', img: 'press', alt: 'Briquetting press compressing biomass into a solid cylindrical log' },
   { n: '05', icon: 'cool', tag: 'Stable shape', t: 'Cool', d: 'Hot fuel cools and hardens before handling.', x: 'Cooling before packing reduces cracking and loose fines in transit.', img: 'sizes', alt: 'Cooled cylindrical briquettes in three diameters' },
   { n: '06', icon: 'pack', tag: 'Ready stock', t: 'Pack', d: 'Fuel is sorted and bagged or prepared for loose loading.', x: 'Bagged or loose supply, matched to your unloading setup and storage.', img: 'stack', alt: 'Finished hollow briquettes stacked for dispatch' },
@@ -198,5 +231,7 @@ export const frequencies = ['One-time', 'Monthly', 'Regular supply'];
 // /contact?industry=… (Industries page) → closest Application option
 export const industryToApplication = { 'Industrial Boilers': 'Boiler', 'Brick Kilns': 'Brick Kiln', Foundries: 'Foundry', 'Food Processing': 'Food Processing', 'Textile & Dyeing': 'Textile', Dairies: 'Dairy' };
-export const specNote = 'Specifications marked [PLACEHOLDER] will be filled in from lab-tested values. Batch properties depend on raw material and should be checked on a trial load.';
+// Spec rows without a real value are hidden; while any are missing the page adds specPendingNote.
+export const specNote = 'Batch properties depend on raw material and should be checked on a trial load.';
+export const specPendingNote = 'Detailed specifications are shared with each quote.';
 
 // ---------- industries (how biomass helps each)
@@ -215,16 +250,17 @@ export const industryKinds = [['all', 'All'], ['steam', 'Steam'], ['direct', 'Di
 export const shareDetails = ['Boiler, kiln or furnace type and make', 'Capacity (TPH or kcal/hr)', 'Fuel you use today', 'Monthly fuel requirement', 'Plant location'];
 
-// ---------- impact (figures to come from HN Greenfuel's own records — no estimates shown)
+// ---------- impact. Qualitative cards (title + text). Each has an optional value/unit from HN Greenfuel's own records:
+// while value is missing or 'TBC' the card shows the text style; put a real figure in value and it renders as a number + unit + metric.
 export const impact = [
-  { icon: 'boiler', display: 'TBC', unit: 't / year', label: '[PLACEHOLDER: tonnes of briquettes and pellets supplied per year]' },
-  { icon: 'field', display: 'TBC', unit: 't / year', label: '[PLACEHOLDER: tonnes of crop and wood residue bought from farmers and mills per year]' },
-  { icon: 'cloud', display: 'TBC', unit: 't CO₂', label: '[PLACEHOLDER: estimated fossil CO₂ avoided, with the method used]' },
+  { icon: 'cloud', title: 'Residue put to use', text: 'Crop and wood residue becomes industrial fuel instead of being left to rot or burnt in the open.', value: 'TBC', unit: 't CO₂', metric: 'Estimated fossil CO₂ avoided', method: '[PLACEHOLDER: method used for the CO₂ estimate]' },
+  { icon: 'field', title: 'Income for farmers and mills', text: 'Buying agro-residue locally gives farmers and mills an extra source of income.', value: 'TBC', unit: 't / year', metric: 'Crop and wood residue bought from farmers and mills per year' },
+  { icon: 'boiler', title: 'A cleaner replacement for coal', text: 'Biomass briquettes and pellets can replace coal in boilers, kilns and furnaces.', value: 'TBC', unit: 't / year', metric: 'Briquettes and pellets supplied per year' },
 ];
-export const impactNote = 'These figures will be filled in from HN Greenfuel’s own supply records. Actual impact depends on the fuel replaced, raw material and plant efficiency.';
+export const impactNote = 'Actual impact depends on the fuel replaced, raw material and plant efficiency.';
 
 export const pricing = [
   ['Trial load', 'Test our fuel in your own boiler or kiln before placing a regular order.'],
   ['Open testing', 'Third-party or on-site testing of a trial lot is welcome.'],
-  ['References', '[PLACEHOLDER: client references, certifications or testimonials, shared with permission]'],
+  ['References', facts.references], // hidden until real
 ];
 
@@ -253,12 +289,13 @@ export const gallery = [
 export const faqs = [
   ['Can I use biomass briquettes in my existing coal boiler?', 'Often, yes. Many solid-fuel and multi-fuel boilers can burn briquettes with air-draft or feed adjustments. Share your boiler type and capacity and we will suggest a fuel, a size and a trial load.'],
-  ['What calorific value and moisture should I expect?', 'Typical values are [PLACEHOLDER: calorific value range in kcal/kg] with moisture below [PLACEHOLDER: max moisture %]. They vary by raw material and batch, so we recommend checking them on a trial load.'],
-  ['Which size should I choose?', 'Our briquettes come in [PLACEHOLDER: briquette diameters] and pellets in [PLACEHOLDER: pellet diameters]. Larger logs generally suit large boilers and kilns with manual feeding; pellets suit automatic screw feeders, pellet burners and gasifiers.'],
+  ['What calorific value and moisture should I expect?', (opt`Typical values are ${facts.cvRange} with moisture below ${facts.maxMoisture}. They vary by raw material and batch, so we recommend checking them on a trial load.`
+    || sentence(opt`Typical calorific value is ${facts.cvRange}.`, opt`Moisture is typically below ${facts.maxMoisture}.`, 'Calorific value and moisture vary by raw material and batch, so we recommend checking them on a trial load.'))],
+  ['Which size should I choose?', sentence(opt`Our briquettes come in ${facts.briquetteDia} and pellets in ${facts.pelletDia}.` || sentence(opt`Our briquettes come in ${facts.briquetteDia}.`, opt`Our pellets come in ${facts.pelletDia}.`), 'Larger logs generally suit large boilers and kilns with manual feeding; pellets suit automatic screw feeders, pellet burners and gasifiers.')],
   ['How is pricing calculated?', 'Price is quoted per tonne in INR, based on grade, size, packing (bags or loose), monthly volume and delivery distance. Ask for a quote with your requirement.'],
-  ['What is the minimum order, and can we test a trial load first?', 'Minimum order: [PLACEHOLDER: minimum order quantity]. We can arrange a trial load so your boiler team can check combustion, steam output and ash before a monthly order.'],
+  ['What is the minimum order, and can we test a trial load first?', sentence(opt`Minimum order: ${facts.moq}.`, 'We can arrange a trial load so your boiler team can check combustion, steam output and ash before a monthly order.')],
   ['Are chemical binders or glues used?', 'No. Pressure and heat during pressing activate the natural lignin in wood and crop fibre, which holds the briquette or pellet together.'],
   ['How do briquettes compare with Indian thermal coal?', 'Indian thermal coal is typically high in ash and contains sulphur. Biomass briquettes are made from plant residue, are generally low in sulphur and usually leave less ash. Ash varies by raw material: rice husk grades carry more ash than sawdust grades.'],
   ['How should briquettes and pellets be stored?', 'Under a dry roof or tarpaulin, off damp ground, so they stay dry. Bagged fuel stacks neatly and makes less dust than loose coal.'],
-  ['Do you deliver to our plant?', 'Yes. We arrange truckloads to your plant gate, or you can collect ex-works with your own transport. Delivery area: [PLACEHOLDER: districts and states served].'],
+  ['Do you deliver to our plant?', sentence('Yes. We arrange truckloads to your plant gate, or you can collect ex-works with your own transport.', opt`Delivery area: ${facts.deliveryArea}.`)],
   ['What raw materials go into HN Greenfuel products?', 'Rice husk, sawdust, groundnut shell, mustard stalk, cotton stalk and sugarcane bagasse from farms and agro-processing mills in the region.'],
   ['How does buying briquettes help reduce stubble burning?', 'Steady demand for husk and stalks after harvest gives farmers and mills a way to earn from residue instead of burning it in the open.'],
@@ -278,10 +315,10 @@ export const workWith = ['Share your boiler or kiln type and monthly requirement
 // ---------- quality
 export const checks = [
-  { v: '[PLACEHOLDER: max %]', t: 'Moisture content', d: 'Checked on incoming raw material, after drying and on finished batches. Method: [PLACEHOLDER: test method or equipment].', why: 'Too much moisture wastes boiler heat and weakens the fuel in transport.' },
+  { v: '[PLACEHOLDER: max %]', t: 'Moisture content', d: sentence('Checked on incoming raw material, after drying and on finished batches.', opt`Method: ${facts.testMethod}.`), why: 'Too much moisture wastes boiler heat and weakens the fuel in transport.' },
   { v: '[PLACEHOLDER: % by grade]', t: 'Ash content', d: 'Watched by raw material, with screening to keep soil and grit out.', why: 'Lower ash means fewer grate cleanouts, less clinker and less ash disposal.' },
   { v: '[PLACEHOLDER: kcal/kg]', t: 'Calorific value', d: 'Tracked by raw-material mix and batch, so buyers know the heat to expect.', why: 'A predictable calorific value helps engineers plan fuel use and cost.' },
   { v: '[PLACEHOLDER: sizes]', t: 'Density & size', d: 'Checks on diameter, firmness and loose fines before packing or loading.', why: 'Dense, uniform fuel feeds smoothly and holds its shape during unloading.' },
 ];
-export const qualityNote = 'We will publish lab-tested values here. Until then, request a trial load to check the fuel on your own boiler; third-party or buyer-site testing is welcome. Certifications: [PLACEHOLDER: certifications, if any].';
+export const qualityNote = sentence('We will publish lab-tested values here. Until then, request a trial load to check the fuel on your own boiler; third-party or buyer-site testing is welcome.', opt`Certifications: ${facts.certifications}.`);
 
 // ---------- suppliers
@@ -324,5 +361,5 @@ export const terms = [
   ['Liability', ['To the extent allowed by law, we are not liable for indirect losses from use of this website.']],
   ['Changes', ['We may update these terms on this page.']],
-  ['Governing law', ['Laws of India; courts at [PLACEHOLDER: city of jurisdiction] have jurisdiction.']],
+  ['Governing law', [opt`Laws of India; courts at ${facts.jurisdiction} have jurisdiction.` || 'Laws of India.']],
   ['Contact', ['For questions about these terms, contact HN Greenfuel using the details below.']],
 ];
```

### src/components/ui.jsx (diff against v6, a711f10)

```diff
diff --git a/src/components/ui.jsx b/src/components/ui.jsx
index 9185f42..62ac87c 100644
--- a/src/components/ui.jsx
+++ b/src/components/ui.jsx
@@ -6,5 +6,5 @@ import { openEnquiry } from '../lib/enquiry.js';
 import {
   feedstocks, stats, compareRows, compareBars, compareWhy, compareNote, steps, products, industries,
-  impact, impactNote, pricing, faqs, waLink,
+  impact, impactNote, pricing, faqs, waLink, has,
 } from '../data.js';
 
@@ -87,19 +87,32 @@ const STAT_ICONS = {
 };
 
-/** Stat cards: icon, count-up number, unit, label and an amber accent line, revealed in a stagger. */
+/** Stat cards: icon, count-up number, unit, label and an amber accent line, revealed in a stagger.
+ *  Items with a `value` field are optional-figure cards: a real value renders the number style (value + unit + metric);
+ *  a missing / 'TBC' value renders the text style (bold title + text); with neither, the card is not rendered. */
+const statMode = (s) => {
+  if (s.value === undefined) return has(s.display) ? 'num' : null;
+  if (has(s.value)) return 'num';
+  return has(s.title) ? 'text' : null;
+};
 export function Stats({ items = stats, dark }) {
+  const list = items.map((s) => [s, statMode(s)]).filter(([, m]) => m);
+  if (!list.length) return null;
   return (
-    <ul className={`scards scards-${items.length}${dark ? ' scards-glass' : ''}`} data-stagger>
-      {items.map((s) => (
-        <li key={s.label} className="scard">
+    <ul className={`scards scards-${list.length}${dark ? ' scards-glass' : ''}`} data-stagger>
+      {list.map(([s, mode]) => (
+        <li key={s.title || s.label} className={`scard${mode === 'text' ? ' scard-text' : ''}`}>
           <span className="scard-line" aria-hidden="true" />
           <span className="scard-ic" aria-hidden="true">
             <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{STAT_ICONS[s.icon] || STAT_ICONS.leaf}</svg>
           </span>
-          <span className="scard-v">
-            <b className="scard-n" data-count={s.to} data-from={s.from} data-pre={s.pre}>{s.display}</b>
-            <span className="scard-u">{s.unit}</span>
-          </span>
-          <span className="scard-l">{s.label}</span>
+          {mode === 'num' ? (
+            <span className="scard-v">
+              <b className="scard-n" data-count={s.to} data-from={s.from} data-pre={s.pre}>{s.value !== undefined ? s.value : s.display}</b>
+              {has(s.unit) && <span className="scard-u">{s.unit}</span>}
+            </span>
+          ) : (
+            <span className="scard-v"><b className="scard-h">{s.title}</b></span>
+          )}
+          <span className="scard-l">{mode === 'num' && s.value !== undefined ? (has(s.metric) ? s.metric : s.text) : (s.label || s.text)}</span>
         </li>
       ))}
@@ -129,5 +142,5 @@ export function Compare() {
           <thead><tr><th scope="col">Parameter</th><th scope="col" className="hl">Biomass {mode}</th><th scope="col">Indian thermal coal</th></tr></thead>
           <tbody>
-            {compareRows.map((r) => (
+            {compareRows.filter((r) => has(r[col])).map((r) => (
               <tr key={r[0]}><th scope="row">{r[0]}</th><td className="hl" key={mode}>{r[col]}</td><td>{r[3]}</td></tr>
             ))}
@@ -196,6 +209,6 @@ export function ProductCards({ list = products, h = 'h3' }) {
             <H className="pcard-t"><Link to={`/products/${p.slug}`}>{p.name}</Link></H>
             <p className="mute">{p.d}</p>
-            <dl className="pcard-spec"><div><dt>Raw material</dt><dd>{p.feed}</dd></div><div><dt>Best for</dt><dd>{p.best}</dd></div></dl>
-            <p className="chips">{p.sizes.map((s) => <span key={s}>{s}</span>)}</p>
+            <dl className="pcard-spec">{has(p.feed) && <div><dt>Raw material</dt><dd>{p.feed}</dd></div>}{has(p.best) && <div><dt>Best for</dt><dd>{p.best}</dd></div>}</dl>
+            {has(p.sizes) && <p className="chips">{p.sizes.filter(has).map((s) => <span key={s}>{s}</span>)}</p>}
             <div className="pcard-act">
               <Link to={`/products/${p.slug}`} className="link">Details &amp; specs <Arrow /></Link>
@@ -253,5 +266,5 @@ export function Pricing() {
       </div>
       <ul className="price-list" data-stagger>
-        {pricing.map(([t, d], i) => <li key={t}><span className="price-n">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><span>{d}</span></li>)}
+        {pricing.filter(([, d]) => has(d)).map(([t, d], i) => <li key={t}><span className="price-n">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><span>{d}</span></li>)}
       </ul>
     </div>
```

### src/components/ContactForm.jsx (diff against v6, a711f10)

```diff
diff --git a/src/components/ContactForm.jsx b/src/components/ContactForm.jsx
index 7d0300f..b149b23 100644
--- a/src/components/ContactForm.jsx
+++ b/src/components/ContactForm.jsx
@@ -188,5 +188,5 @@ export default function ContactForm({ idp = 'f', initialProduct = '', fromQuery
             {(!sent.opened || !hasWaNumber) && (
               <>
-                <p>{!hasWaNumber ? 'Our WhatsApp number is not set on this site yet, so WhatsApp will ask you to choose the chat.' : "Didn't open? Your browser may have blocked the pop-up."}</p>
+                <p>{!hasWaNumber ? 'If WhatsApp asks you to choose a chat, or did not open, use the buttons below.' : "Didn't open? Your browser may have blocked the pop-up."}</p>
                 <div className="f-fallback">
                   <a className="btn btn-sm btn-forest" href={sent.url} target="_blank" rel="noopener noreferrer"><WaIcon size={18} /> Open WhatsApp</a>
```

### src/styles.css (diff against v6, a711f10)

```diff
diff --git a/src/styles.css b/src/styles.css
index bc23da8..bed1f80 100644
--- a/src/styles.css
+++ b/src/styles.css
@@ -26,11 +26,16 @@
   --serif: 'Instrument Serif', Georgia, 'Times New Roman', serif;
   --pad: 20px;
-  --hdr: 64px;
+  /* v7 floating header: inset from the edges; --hdr = space it takes from the top of the viewport (offset + bar height) */
+  --hdr-top: calc(10px + env(safe-area-inset-top, 0px));
+  --hdr-x: 10px;
+  --hdr-h: 56px;
+  --hdr-r: 22px;
+  --hdr: calc(var(--hdr-top) + var(--hdr-h));
   --r: 18px;
   --ease-out: cubic-bezier(0.25, 1, 0.5, 1);
   --ease-io: cubic-bezier(0.76, 0, 0.24, 1);
 }
-@media (min-width: 768px) { :root { --pad: 32px; } }
-@media (min-width: 1180px) { :root { --pad: 48px; --hdr: 76px; } }
+@media (min-width: 768px) { :root { --pad: 32px; --hdr-x: 16px; --hdr-top: calc(14px + env(safe-area-inset-top, 0px)); --hdr-r: 24px; } }
+@media (min-width: 1180px) { :root { --pad: 48px; --hdr-x: 24px; --hdr-top: calc(16px + env(safe-area-inset-top, 0px)); --hdr-h: 62px; --hdr-r: 26px; } }
 
 *, *::before, *::after { box-sizing: border-box; }
@@ -134,14 +139,21 @@ html.rm .ph.rv .ph-in { transform: none; transition: none; }
 
 /* ---------- header: transparent over the hero → cream glass bar on scroll (shrinks a touch), hides on scroll down */
-.hdr { --h: var(--hdr); position: fixed; top: 0; left: 0; right: 0; z-index: 60; height: var(--h); color: var(--on-dark); transition: transform 0.55s var(--ease-io), height 0.45s var(--ease-out), color 0.35s; }
-.hdr::before { content: ''; position: absolute; inset: 0; background: rgba(245, 240, 228, 0.8); backdrop-filter: blur(16px) saturate(1.5); -webkit-backdrop-filter: blur(16px) saturate(1.5); box-shadow: 0 1px 0 var(--line), 0 12px 32px -20px rgba(14, 42, 31, 0.45); opacity: 0; transition: opacity 0.4s var(--ease-out); pointer-events: none; }
-.hdr.scrolled { --h: calc(var(--hdr) - 8px); color: var(--forest); }
-.hdr.scrolled::before { opacity: 1; }
-.hdr::after { content: ''; position: absolute; left: 0; right: 0; top: 0; height: 140%; background: linear-gradient(rgba(14, 42, 31, 0.38), rgba(14, 42, 31, 0)); pointer-events: none; z-index: -1; transition: opacity 0.4s; }
-.hdr.scrolled::after, html.lock .hdr::after, .hdr.menu-open::after { opacity: 0; }
-.hdr.hide { transform: translateY(-110%); }
+/* ---------- v7 header: soft, curved, floating pill (glass + solid fallback). Dark glass over the hero, cream glass once scrolled. */
+.hdr { --h: var(--hdr-h); position: fixed; top: var(--hdr-top); left: max(var(--hdr-x), calc((100% - 1400px) / 2)); right: max(var(--hdr-x), calc((100% - 1400px) / 2)); z-index: 60; height: var(--h); color: var(--on-dark); border-radius: var(--hdr-r); transition: transform 0.28s var(--ease-out), height 0.25s var(--ease-out), color 0.25s, top 0.25s var(--ease-out); }
+.hdr::before { content: ''; position: absolute; inset: 0; border-radius: inherit; background: rgba(14, 42, 31, 0.9); border: 1px solid rgba(245, 240, 228, 0.16); box-shadow: 0 10px 30px -14px rgba(0, 0, 0, 0.45); transition: background-color 0.25s, border-color 0.25s, box-shadow 0.25s; pointer-events: none; z-index: -1; }
+@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
+  .hdr::before { background: rgba(14, 42, 31, 0.42); backdrop-filter: blur(16px) saturate(1.4); -webkit-backdrop-filter: blur(16px) saturate(1.4); }
+}
+.hdr.scrolled { --h: calc(var(--hdr-h) - 4px); color: var(--forest); }
+.hdr.scrolled::before { background: rgba(251, 248, 240, 0.97); border-color: rgba(20, 56, 42, 0.12); box-shadow: 0 1px 2px rgba(14, 42, 31, 0.06), 0 16px 38px -16px rgba(14, 42, 31, 0.38); }
+@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
+  .hdr.scrolled::before { background: rgba(251, 248, 240, 0.8); }
+}
+.hdr.hide { transform: translateY(calc(-100% - var(--hdr-top) - 8px)); }
 html.lock .hdr, .hdr.menu-open { transform: none; color: var(--on-dark); }
-html.lock .hdr::before, .hdr.menu-open::before { opacity: 0; }
-.hdr-in { position: relative; height: 100%; display: flex; align-items: center; gap: 16px; }
+html.lock .hdr::before, .hdr.menu-open::before { background: rgba(14, 42, 31, 0.96); border-color: rgba(245, 240, 228, 0.16); }
+.hdr-in { position: relative; height: 100%; display: flex; align-items: center; gap: 12px; padding: 0 6px 0 14px; }
+@media (min-width: 768px) { .hdr-in { padding: 0 8px 0 18px; gap: 16px; } }
+@media (min-width: 1180px) { .hdr-in { padding: 0 10px 0 22px; } }
 .logo { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; font-size: 19px; letter-spacing: -0.02em; min-height: 44px; flex: none; }
 .logo .mark { transition: transform 0.5s var(--ease-out); }
@@ -152,4 +164,6 @@ html.lock .hdr::before, .hdr.menu-open::before { opacity: 0; }
 .nav-a { position: relative; display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 12px; text-decoration: none; font-size: 14.5px; font-weight: 500; border-radius: 999px; background: none; border: 0; cursor: pointer; color: inherit; opacity: 0.88; transition: opacity 0.3s; }
 .nav-a:hover, .nav-a.active, .more.open .more-btn { opacity: 1; }
+.nav-a.active { background: rgba(245, 240, 228, 0.12); }
+.hdr.scrolled .nav-a.active { background: rgba(20, 56, 42, 0.08); }
 .nav-a::after { content: ''; position: absolute; left: 12px; right: 12px; bottom: 7px; height: 2px; border-radius: 2px; background: var(--amber); transform: scaleX(0); transform-origin: right; transition: transform 0.45s var(--ease-out); }
 .nav-a:hover::after, .nav-a.active::after { transform: scaleX(1); transform-origin: left; }
@@ -178,5 +192,5 @@ html.lock .hdr::before, .hdr.menu-open::before { opacity: 0; }
 .hdr-cta:hover .hdr-cta-ar .arr:last-child { transform: none; }
 /* burger: pill with a rolling Menu/Close label and three lines that morph into an X */
-.burger { margin-left: auto; min-height: 46px; padding: 0 14px 0 18px; border-radius: 999px; border: 1.5px solid currentColor; background: transparent; color: inherit; display: inline-flex; align-items: center; gap: 12px; cursor: pointer; position: relative; z-index: 2; font: 600 14px/1 var(--sans); letter-spacing: 0.01em; transition: background 0.3s, border-color 0.3s, color 0.3s; -webkit-tap-highlight-color: transparent; }
+.burger { margin-left: auto; min-height: 44px; padding: 0 14px 0 18px; border-radius: 999px; border: 1.5px solid currentColor; background: transparent; color: inherit; display: inline-flex; align-items: center; gap: 12px; cursor: pointer; position: relative; z-index: 2; font: 600 14px/1 var(--sans); letter-spacing: 0.01em; transition: background 0.3s, border-color 0.3s, color 0.3s; -webkit-tap-highlight-color: transparent; }
 .burger:active { transform: scale(0.97); }
 .burger-t { display: inline-grid; overflow: hidden; height: 1.2em; line-height: 1.2; }
@@ -199,10 +213,14 @@ html.lock .hdr::before, .hdr.menu-open::before { opacity: 0; }
 
 /* ---------- mobile menu (full-screen, numbered, staggered mask reveal) */
-.menu { position: fixed; inset: 0; z-index: 55; background: radial-gradient(120% 70% at 100% 0%, #1d4a37 0%, var(--deep) 60%); color: var(--on-dark); visibility: hidden; clip-path: inset(0 0 100% 0); transition: clip-path 0.75s var(--ease-io), visibility 0s 0.75s; overflow-y: auto; overscroll-behavior: contain; }
-.menu.open { visibility: visible; clip-path: inset(0 0 0 0); transition: clip-path 0.75s var(--ease-io); }
-.menu-in { min-height: 100%; padding-top: calc(var(--hdr) + 12px); padding-bottom: max(24px, env(safe-area-inset-bottom)); display: flex; flex-direction: column; justify-content: space-between; gap: 28px; }
+/* v7 mobile menu: a rounded panel that drops from under the floating header (same inset + radius), internal scroll */
+.menu-scrim { position: fixed; inset: 0; z-index: 54; background: rgba(9, 24, 18, 0.45); opacity: 0; visibility: hidden; transition: opacity 0.28s, visibility 0s 0.28s; }
+.menu-scrim.open { opacity: 1; visibility: visible; transition: opacity 0.28s; }
+.menu { position: fixed; z-index: 55; top: calc(var(--hdr) + 8px); left: var(--hdr-x); right: var(--hdr-x); max-height: calc(100vh - var(--hdr) - 8px - 12px); max-height: calc(100dvh - var(--hdr) - 8px - max(12px, env(safe-area-inset-bottom))); border-radius: var(--hdr-r); background: radial-gradient(120% 70% at 100% 0%, #1d4a37 0%, var(--deep) 60%); color: var(--on-dark); box-shadow: 0 0 0 1px rgba(245, 240, 228, 0.12) inset, 0 24px 60px -18px rgba(0, 0, 0, 0.55); visibility: hidden; opacity: 0; transform: translateY(-10px) scale(0.98); transform-origin: top center; transition: opacity 0.26s var(--ease-out), transform 0.3s var(--ease-out), visibility 0s 0.3s; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; }
+.menu.open { visibility: visible; opacity: 1; transform: none; transition: opacity 0.26s var(--ease-out), transform 0.3s var(--ease-out); }
+@media (min-width: 640px) { .menu { left: auto; width: min(440px, calc(100% - 2 * var(--hdr-x))); transform-origin: top right; } }
+.menu-in { padding: 10px 18px max(18px, env(safe-area-inset-bottom)); display: flex; flex-direction: column; gap: 18px; }
 .menu-list li { position: relative; }
 .menu-list li::after { content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--line-d); transform: scaleX(0); transform-origin: left; transition: transform 0.8s var(--ease-out); }
-.menu-list a { display: flex; align-items: center; gap: 14px; min-height: 50px; padding: 6px 0; text-decoration: none; font-size: clamp(22px, 6.4vw, 40px); letter-spacing: -0.02em; line-height: 1.15; }
+.menu-list a { display: flex; align-items: center; gap: 14px; min-height: 48px; padding: 4px 0; text-decoration: none; font-size: clamp(20px, 5.6vw, 26px); letter-spacing: -0.02em; line-height: 1.15; }
 .menu-mask { display: block; overflow: hidden; flex: 1; min-width: 0; padding-bottom: 0.06em; }
 .menu-l { display: inline-block; transform: translateY(110%); transition: transform 0.7s var(--ease-out), color 0.3s; }
@@ -212,9 +230,9 @@ html.lock .hdr::before, .hdr.menu-open::before { opacity: 0; }
 .menu-list a:hover .menu-l { color: var(--amber-2); }
 .menu-list a.active .menu-l { color: var(--amber); }
-.menu.open .menu-l { transform: none; transition-delay: calc(0.22s + var(--i) * 0.04s); }
-.menu.open .menu-n { opacity: 1; transition-delay: calc(0.3s + var(--i) * 0.04s); }
-.menu.open .menu-list li::after { transform: scaleX(1); transition-delay: calc(0.2s + var(--i) * 0.04s); }
+.menu.open .menu-l { transform: none; transition-delay: calc(0.08s + var(--i) * 0.025s); }
+.menu.open .menu-n { opacity: 1; transition-delay: calc(0.12s + var(--i) * 0.025s); }
+.menu.open .menu-list li::after { transform: scaleX(1); transition-delay: calc(0.06s + var(--i) * 0.025s); }
 .menu-foot { display: grid; gap: 12px; opacity: 0; transform: translateY(18px); transition: opacity 0.4s, transform 0.6s var(--ease-out); }
-.menu.open .menu-foot { opacity: 1; transform: none; transition-delay: calc(0.3s + var(--i) * 0.04s); }
+.menu.open .menu-foot { opacity: 1; transform: none; transition-delay: 0.18s; }
 .menu-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
 .btn-wa { background: #1f8f4e; color: #fff; }
@@ -222,5 +240,6 @@ html.lock .hdr::before, .hdr.menu-open::before { opacity: 0; }
 .menu-legal { display: grid; gap: 4px; padding-top: 14px; margin-top: 4px; border-top: 1px solid var(--line-d); font-size: 12px; color: var(--on-dark-mute); }
 .menu-legal-n { font-size: 10.5px; font-weight: 650; letter-spacing: 0.14em; text-transform: uppercase; color: var(--on-dark); overflow-wrap: anywhere; }
-@media (min-height: 860px) { .menu-list a { min-height: 58px; } }
+@media (min-height: 860px) { .menu-list a { min-height: 52px; } }
+@media (max-height: 760px) { .menu-list a { min-height: 44px; padding: 2px 0; } .menu-in { gap: 14px; } }
 html.rm .menu-l, html.rm .menu-n, html.rm .menu-list li::after { transform: none; opacity: 1; transition: none; }
 
@@ -465,5 +484,5 @@ html.lock .wa-float { opacity: 0; pointer-events: none; }
 @media (min-width: 560px) { .ggrid { grid-template-columns: 1fr 1fr; } }
 @media (min-width: 1024px) { .ggrid { grid-template-columns: repeat(3, 1fr); gap: 20px; } }
-.gbtn { display: block; width: 100%; padding: 0; border: 0; background: none; cursor: zoom-in; text-align: left; position: relative; border-radius: var(--r); overflow: hidden; }
+.gbtn { display: block; width: 100%; padding: 0; border: 0; background: none; cursor: pointer; text-align: left; position: relative; border-radius: var(--r); overflow: hidden; }
 .gbtn .ph img { transition: transform 0.9s var(--ease-out); }
 .gbtn:hover .ph img { transform: scale(1.06); }
@@ -471,7 +490,8 @@ html.lock .wa-float { opacity: 0; pointer-events: none; }
 .gcap b { font-weight: 600; color: var(--forest); font-size: 15.5px; line-height: 1.3; }
 .gcat { font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--leaf); font-weight: 600; }
-.gzoom { position: absolute; right: 10px; top: 10px; z-index: 2; width: 40px; height: 40px; border-radius: 50%; background: rgba(245, 240, 228, 0.9); color: var(--forest); display: grid; place-items: center; font-size: 18px; opacity: 0; transform: scale(0.8); transition: opacity 0.3s, transform 0.4s var(--ease-out); }
-.gbtn:hover .gzoom, .gbtn:focus-visible .gzoom { opacity: 1; transform: none; }
-@media (hover: none) { .gzoom { opacity: 1; transform: none; } }
+.gbtn { overflow: visible; }
+.gbtn .ph { border-radius: var(--r); }
+.gbtn:focus-visible { outline: 3px solid var(--forest); outline-offset: 4px; border-radius: var(--r); }
+.gbtn:focus-visible .ph img { transform: scale(1.03); }
 .lb { position: fixed; inset: 0; z-index: 120; background: rgba(9, 24, 18, 0.96); color: var(--on-dark); display: flex; align-items: center; justify-content: center; animation: lbIn 0.35s var(--ease-out); }
 @keyframes lbIn { from { opacity: 0; } }
@@ -808,4 +828,7 @@ html.rm .flow li::after { animation: none; }
 /* ---------- v5 header a11y: focus rings readable on every header state (theme colours only) */
 .hdr.scrolled:not(.menu-open) :focus-visible, .more-pop :focus-visible { outline-color: var(--forest); }
+/* v7: scard text style (qualitative cards without a figure) */
+.scard-h { display: block; font-size: clamp(20px, 5.4vw, 24px); font-weight: 600; letter-spacing: -0.02em; line-height: 1.2; color: #fff; overflow-wrap: anywhere; }
+@media (min-width: 900px) { .scard-h { font-size: clamp(21px, 1.9vw, 26px); } }
 .nav-a:focus-visible::after { transform: scaleX(1); transform-origin: left; }
 .menu :focus-visible { outline-color: var(--amber); outline-offset: 2px; }
```

