// HN Greenfuel (HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED) — site content.
// Structure adapted from a generic biomass-fuel reference layout; all brand, company and contact facts are the company's own.
// Contact details are PLACEHOLDERS on purpose. Do not replace them with invented values.
import { WA_NUMBER, waUrl } from './lib/whatsapp.js';

export const site = {
  name: 'HN Greenfuel',
  legal: 'HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED',
  region: 'Bihar, India',
  phone: '+91 XXXXX XXXXX',
  whatsapp: WA_NUMBER, // from VITE_WHATSAPP_NUMBER via src/lib/whatsapp.js; placeholder 91XXXXXXXXXX until set
  email: 'hello@[your-domain].in',
  address: 'Plot [XX], [Industrial Area], [District], Bihar [PIN]',
  gst: 'GSTIN: [XXXXXXXXXXXXXXX]',
  hours: 'Mon–Sat, 9:00–18:00 IST',
  formConnected: false,
  year: 2026,
};

// Page-content contact placeholders in the [PLACEHOLDER: …] format. The footer and the tel/WhatsApp link logic still use site.*.
// has(v): true only for a real value. False for empty, 'TBC', anything containing PLACEHOLDER, a [bracketed] placeholder or XXXX.
// Every field without real data renders nothing (or qualitative text) — fill the value here and it appears automatically.
export const has = (v) => {
  if (v == null || v === false) return false;
  if (Array.isArray(v)) return v.some(has);
  const t = String(v).trim();
  if (!t || /^tbc$/i.test(t)) return false;
  return !/PLACEHOLDER|\[[^\]]*\]|XXXX/i.test(t);
};
// opt`text ${value} text` → the sentence when every value is real, otherwise ''. sentence(...) joins the non-empty parts.
export const opt = (strs, ...vals) => (vals.every(has) ? strs.reduce((a, x, i) => a + x + (i < vals.length ? vals[i] : ''), '') : '');
export const sentence = (...parts) => parts.filter(Boolean).join(' ');

export const ph = {
  phone: '[PLACEHOLDER: phone number]',
  email: '[PLACEHOLDER: email address]',
  address: '[PLACEHOLDER: plant / office address, Bihar]',
  gst: '[PLACEHOLDER: GSTIN]',
  cin: '[PLACEHOLDER: CIN]',
  hours: '[PLACEHOLDER: business hours]',
  response: '[PLACEHOLDER: response time, e.g. 1 working day]',
  map: '[PLACEHOLDER: Google Maps link]',
  story: '[PLACEHOLDER: founding year, founders and how the company started]',
};

// Figures that HN Greenfuel has not supplied yet. Sentences that use them read naturally without them (see opt/sentence).
export const facts = {
  cvRange: '[PLACEHOLDER: calorific value range in kcal/kg]',
  cvTypical: '[PLACEHOLDER: typical kcal/kg from lab test]',
  maxMoisture: '[PLACEHOLDER: max moisture %]',
  targetMoisture: '[PLACEHOLDER: target moisture %]',
  diameters: '[PLACEHOLDER: briquette and pellet diameters]',
  briquetteDia: '[PLACEHOLDER: briquette diameters]',
  pelletDia: '[PLACEHOLDER: pellet diameters]',
  moq: '[PLACEHOLDER: minimum order quantity]',
  deliveryArea: '[PLACEHOLDER: districts and states served]',
  purchaseAreas: '[PLACEHOLDER: districts where we buy]',
  certifications: '[PLACEHOLDER: certifications, if any]',
  testMethod: '[PLACEHOLDER: test method or equipment]',
  references: '[PLACEHOLDER: client references, certifications or testimonials, shared with permission]',
  jurisdiction: '[PLACEHOLDER: city of jurisdiction]',
  plantPhotos: '[PLACEHOLDER: real plant and product photos]',
};

// every wa.me link on the site goes through the one number in src/lib/whatsapp.js
export const waLink = (text = `Hello ${site.name}, I'd like to enquire about biomass briquettes & pellets.`) => waUrl(text);
export const telLink = () => (/\d{10}/.test(site.phone.replace(/\D/g, '')) ? `tel:${site.phone.replace(/\s/g, '')}` : '/contact');

// ---------- navigation
export const routes = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/products', 'Products'],
  ['/manufacturing', 'Manufacturing'],
  ['/quality', 'Quality'],
  ['/industries', 'Industries'],
  ['/sustainability', 'Sustainability'],
  ['/gallery', 'Gallery'],
  ['/faq', 'FAQ'],
  ['/raw-material-suppliers', 'Raw Material Suppliers'],
  ['/contact', 'Contact'],
];
export const mainNav = ['/', '/about', '/products', '/manufacturing', '/industries', '/gallery', '/contact'];
export const moreNav = ['/quality', '/sustainability', '/faq', '/raw-material-suppliers'];
export const label = (p) => (routes.find((r) => r[0] === p) || [p, p])[1];
export const footCompany = ['/', '/about', '/products', '/manufacturing', '/quality'];
export const footExplore = ['/industries', '/sustainability', '/gallery', '/faq', '/raw-material-suppliers', '/contact'];

// ---------- images (public/img). label = shown on the photo; credit = index into `credits`.
// Photos from the earlier company site and the process/dispatch visuals are illustrative, not plant photos.
export const IMG = {
  briquettes: { w: 1600, h: 1067, sm: 800, credit: 0, label: 'Representative photo' },
  husk: { w: 640, h: 480, sm: 640, credit: 1 },
  sawdust: { w: 1600, h: 1200, sm: 800, credit: 2 },
  flames: { w: 1000, h: 750, sm: 800, credit: 3 },
  embers: { w: 1600, h: 1200, sm: 800, credit: 4 },
  kiln: { w: 1600, h: 1200, sm: 800, credit: 5 },
  burning: { w: 1280, h: 850, sm: 800, credit: 6 },
  sizes: { w: 1600, h: 873, sm: 800, label: 'Illustrative image' },
  stack: { w: 1600, h: 893, sm: 800, label: 'Illustrative image' },
  pellets: { w: 1600, h: 873, sm: 800, label: 'Illustrative image' },
  press: { w: 1600, h: 873, sm: 800, label: 'Illustrative image' },
  raw: { w: 1600, h: 873, sm: 800, label: 'Illustrative image' },
  field: { w: 1600, h: 893, sm: 800, label: 'Illustrative image' },
  flame: { w: 1600, h: 873, sm: 800, label: 'Illustrative image' },
  dryer: { w: 1376, h: 768, sm: 800, label: 'Illustrative image' },
  truck: { w: 1376, h: 768, sm: 800, label: 'Illustrative image' },
};

// Freely licensed photos from Wikimedia Commons (adapted: resized and re-encoded).
export const credits = [
  { what: 'Briquettes', by: 'GIZ Bush Control and Biomass Utilisation Project', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Compressed_wood_briquettes_from_bush_biomass_Namibia.jpg' },
  { what: 'Rice husk', by: 'Green (Wikimedia Commons)', lic: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Rice_chaffs.jpg' },
  { what: 'Sawdust', by: 'Robert Ashworth', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Sawdust_pile_at_BBQ_charcoal_factory_in_Springfield,_OR._(15108977618).jpg' },
  { what: 'Fire', by: 'Jon Sullivan', lic: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Fires_wood_flames_burning_embers_coals.jpg' },
  { what: 'Embers', by: 'Konstantine Gagua', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Embers_And_Fire.jpg' },
  { what: 'Brick kiln', by: 'McKay Savage', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:India_-_Sights_%26_Culture_-_Rural_Brick_Making_Kiln_01_(4040778938).jpg' },
  { what: 'Crop-residue burning', by: 'CIAT', lic: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:NP_India_burning_8_(6314802183).jpg' },
];
export const imageNote = 'Images marked “Illustrative image” are representative visuals, not photographs of the HN Greenfuel plant.';

// ---------- core facts
// RULE: no invented figures. Any spec, capacity, certification or contact detail that HN Greenfuel has not supplied yet
// is written as [PLACEHOLDER: …] and listed in docs/CONTENT_UPDATE.md. Replace them with real, verified values only.
export const feedstocks = ['Rice husk', 'Sawdust', 'Groundnut shell', 'Mustard stalk', 'Cotton stalk', 'Bagasse'];

export const heroFacts = [
  ['Briquettes & pellets', 'Biomass “white coal”'],
  ['6 raw materials', 'Crop and wood residue'],
  ['Bihar, India', 'Close to agro-residue'],
  ['Trial loads', 'Test before regular supply'],
];

// Home "why biomass": four benefits (numbered cards; no count-up, no invented figures)
export const stats = [
  { icon: 'flame', display: '01', unit: 'Cleaner than coal', label: 'Biomass is generally lower in sulphur than coal and usually leaves less ash than Indian thermal coal.' },
  { icon: 'leaf', display: '02', unit: 'Renewable', label: 'Made from crop and wood residue that is produced again every season, not mined.' },
  { icon: 'boiler', display: '03', unit: 'Cost-effective', label: 'Local raw material and direct supply help keep fuel cost predictable. Compare cost per unit of heat on a trial load.' },
  { icon: 'field', display: '04', unit: 'Consistent supply', label: 'Supply planned around your monthly requirement, so your boiler or kiln is not left short of fuel.' },
];

// Comparison table: columns per mode — general, verifiable points only. Lab values are placeholders.
export const compareRows = [
  ['Source', 'Crop and wood residue', 'Crop and wood residue', 'Mined fossil fuel'],
  ['Renewable', 'Yes, residue is produced every season', 'Yes, residue is produced every season', 'No'],
  ['Carbon type', 'Biogenic (from plants)', 'Biogenic (from plants)', 'Fossil'],
  ['Sulphur', 'Generally low', 'Generally low', 'Present; varies by grade'],
  ['Ash', 'Usually lower than Indian coal; varies by raw material', 'Usually lower than Indian coal; varies by raw material', 'Indian thermal coal is typically high-ash'],
  ['Calorific value', facts.cvTypical, facts.cvTypical, 'Varies widely by grade'], // row hidden until the biomass value is real
  ['Size and handling', 'Uniform logs; bagged or loose', 'Small, free-flowing; suits auto feeders', 'Irregular lumps and fines'],
  ['Best suited for', 'Boilers, kilns and furnaces', 'Automatic feeders and burners', 'Coal-fired systems'],
];
// Number bars stay hidden until real lab data is available (fill both and the bars render again).
export const compareBars = [];
export const compareWhy = [
  ['Environment', 'Renewable, plant-based fuel that is generally low in sulphur, and gives crop residue a use other than open burning.'],
  ['Cost', 'Made from local residue, so the price is not tied to coal mines or imports. Compare your cost per unit of heat on a trial load.'],
  ['Handling', 'Uniform logs or pellets, bagged or loose, usually with less ash to clear than Indian thermal coal. Rice husk grades carry more ash than sawdust grades.'],
];
export const compareNote = 'General comparison. Actual results depend on raw material, coal grade, batch and boiler. Ask us for test data on your lot.';

// Home: 5 steps; Manufacturing: 7 stages (sourcing → drying → crushing → densification → cooling → packing → dispatch)
export const steps = [
  { n: '01', tag: 'Sourcing', t: 'Source', d: 'Rice husk, sawdust, groundnut shell, mustard stalk, cotton stalk and bagasse are bought from mills and farms in the region.', img: 'raw', alt: 'Raw agricultural and wood biomass residues before processing' },
  { n: '02', tag: 'Moisture control', t: 'Dry', d: 'Material is dried to a low, even moisture level so it presses well and burns cleanly.', img: 'dryer', alt: 'Industrial rotary drum dryer for biomass' },
  { n: '03', tag: 'Uniform size', t: 'Crush', d: 'Material is crushed and screened to an even particle size.', img: 'sawdust', alt: 'A large pile of milled sawdust' },
  { n: '04', tag: 'Densification', t: 'Densify', d: 'A press compacts the material under high pressure into dense briquettes or pellets.', img: 'press', alt: 'Mechanical briquetting press forming cylindrical briquettes' },
  { n: '05', tag: 'Ready stock', t: 'Pack & dispatch', d: 'Finished fuel is cooled, packed or loose-loaded, weighed and sent as per the confirmed order.', img: 'truck', alt: 'Truck being loaded with bagged briquettes' },
];
export const stages = [
  { n: '01', icon: 'collect', tag: 'Sourcing', t: 'Source', d: 'Rice husk, sawdust, groundnut shell, mustard stalk, cotton stalk and bagasse are bought from mills and farms.', x: 'Each incoming lot is weighed and stored under cover to keep rain and damp out.', img: 'raw', alt: 'Raw biomass residues: rice husk, sawdust, groundnut shell, stalks and bagasse' },
  { n: '02', icon: 'dry', tag: 'Moisture control', t: 'Dry', d: 'Material is dried to a low, even moisture level.', x: sentence('Even drying keeps density uniform.', opt`Target moisture: ${facts.targetMoisture}.`), img: 'dryer', alt: 'Rotary drum dryer drying agricultural residue in an industrial shed' },
  { n: '03', icon: 'crush', tag: 'Uniform size', t: 'Crush', d: 'Crushing and screening give an even particle size.', x: 'Even particles feed smoothly into the press and help the fuel hold its shape.', img: 'sawdust', alt: 'Milled sawdust ready for pressing' },
  { n: '04', icon: 'press', tag: 'Densification', t: 'Densify', d: 'High pressure compacts the material into dense fuel.', x: opt`Briquettes and pellets are formed in standard diameters: ${facts.diameters}.` || 'Briquettes and pellets are formed in standard diameters.', img: 'press', alt: 'Briquetting press compressing biomass into a solid cylindrical log' },
  { n: '05', icon: 'cool', tag: 'Stable shape', t: 'Cool', d: 'Hot fuel cools and hardens before handling.', x: 'Cooling before packing reduces cracking and loose fines in transit.', img: 'sizes', alt: 'Cooled cylindrical briquettes in three diameters' },
  { n: '06', icon: 'pack', tag: 'Ready stock', t: 'Pack', d: 'Fuel is sorted and bagged or prepared for loose loading.', x: 'Bagged or loose supply, matched to your unloading setup and storage.', img: 'stack', alt: 'Finished hollow briquettes stacked for dispatch' },
  { n: '07', icon: 'truck', tag: 'Delivery', t: 'Dispatch', d: 'Loads are weighed and sent as per the confirmed order.', x: 'Truckloads are planned around your fuel stock so your plant is not left short.', img: 'truck', alt: 'Truck being loaded with bagged and loose briquettes' },
];
// Press-stage output for the Pellets / Briquettes toggle on /manufacturing
export const pressOut = {
  pellets: { t: 'Pellets', img: 'pellets', alt: 'Close-up of dense cylindrical biomass fuel pellets', d: 'A pellet mill presses the material through a die to make small cylindrical pellets for automatic feeders.' },
  briquettes: { t: 'Briquettes', img: 'press', alt: 'Briquetting press compressing biomass into a solid cylindrical log', d: 'A briquetting press forces the material through a die to form solid logs, cut to length.' },
};

// ---------- products (tech specs are placeholders until lab-tested values are supplied)
const PH_CV = '[PLACEHOLDER: kcal/kg]';
const PH_ASH = '[PLACEHOLDER: ash %]';
export const products = [
  {
    slug: 'sawdust-briquettes', short: 'Sawdust', name: 'Sawdust briquettes', d: 'Dense fuel logs pressed from wood sawdust, for boilers and furnaces.', img: 'sizes', alt: 'Hollow cylindrical biomass briquettes in three diameters',
    long: 'Pressed from clean wood sawdust and shavings. Sawdust briquettes are dense, uniform logs that give steady heat in solid-fuel boilers, thermic fluid heaters and furnaces. Wood residue usually burns with less ash than crop-residue fuels.',
    cv: PH_CV, ash: PH_ASH, sizes: ['[PLACEHOLDER: diameter]'], feed: 'Sawdust and wood shavings from timber mills', best: 'Boilers and thermic fluid heaters',
    uses: ['Steam and hot-water boilers', 'Thermic fluid heaters', 'Textile and dyeing plants', 'Food processing', 'Hotels and hospitals'],
    supply: 'Supplied in bags or as loose truckloads, based on your unloading setup. Trial loads on request.',
  },
  {
    slug: 'rice-husk-briquettes', short: 'Rice husk', name: 'Rice husk briquettes', d: 'Economical white coal made from rice husk, a plentiful residue in Bihar.', img: 'stack', alt: 'Neatly stacked hollow rice husk briquettes',
    long: 'Pressed from dried rice husk, one of the most plentiful crop residues in Bihar. Rice husk briquettes are an economical fuel for rice mills, brick kilns and large solid-fuel boilers. Rice husk naturally carries more ash than wood, so it suits systems that handle ash easily.',
    cv: PH_CV, ash: PH_ASH, sizes: ['[PLACEHOLDER: diameter]'], feed: 'Rice husk from local rice mills', best: 'Rice mills, kilns and large boilers',
    uses: ['Rice mills and parboiling', 'Brick kilns', 'Industrial steam boilers', 'Drying units', 'Agro-processing'],
    supply: 'Supplied in bags or as loose bulk truckloads. Trial loads on request.',
  },
  {
    slug: 'agro-mix-briquettes', short: 'Agro-mix', name: 'Agro-mix briquettes', d: 'Fuel made from groundnut shell, crop stalks and bagasse.', img: 'raw', alt: 'Raw agricultural residues used in agro-mix briquettes',
    long: 'Made from screened blends of groundnut shell, mustard stalk, cotton stalk and sugarcane bagasse. Using several residues helps keep supply steady across harvest seasons. A practical general-purpose fuel for multi-fuel boilers and kilns.',
    cv: PH_CV, ash: PH_ASH, sizes: ['[PLACEHOLDER: diameter]'], feed: 'Groundnut shell, mustard stalk, cotton stalk and bagasse', best: 'Multi-fuel boilers and kilns',
    uses: ['Multi-fuel industrial boilers', 'Brick kilns', 'Food and dairy plants', 'Paper and packaging units', 'Process heating'],
    supply: 'Available in bags or loose truckloads, as a trial load or regular monthly supply.',
  },
  {
    slug: 'biomass-pellets', short: 'Pellets', name: 'Biomass pellets', d: 'Small, free-flowing pellets for automatic feeders and burners.', img: 'pellets', alt: 'Close-up of dense cylindrical biomass fuel pellets',
    long: 'Small cylindrical pellets for screw feeders, automatic pellet burners, hot-air generators and gasifiers. Their small, even size allows controlled feeding and less manual firing.',
    cv: PH_CV, ash: PH_ASH, sizes: ['[PLACEHOLDER: diameter]'], feed: '[PLACEHOLDER: pellet raw-material mix]', best: 'Automatic burners and feeders',
    uses: ['Automatic pellet burners', 'Biomass gasifiers', 'Hotel and hospital water heaters', 'Commercial kitchens and bakeries', 'Co-firing in boilers'],
    supply: 'Packed in bags; bulk supply on request.',
  },
];
export const productOptions = [...products.map((p) => p.name), 'Not sure yet — advise me'];

// ---------- WhatsApp enquiry form options (only products and feedstocks already on the site)
// Rice husk and sawdust are their own products; the other feedstocks go into the agro-mix grade.
export const enquiryProductGroups = [
  ['Products', ['Biomass briquettes (any grade)', ...products.map((p) => p.name)]],
  ['Agro-mix by raw material', feedstocks.filter((f) => !/rice husk|sawdust/i.test(f)).map((f) => `Agro-mix briquettes — ${f.toLowerCase()}`)],
  ['Other', ['Not sure yet — advise me']],
];
export const enquiryProducts = enquiryProductGroups.flatMap(([, o]) => o);
export const qtyUnits = ['Tonnes', 'Kg', 'Tonnes per month'];
export const applications = ['Boiler', 'Brick Kiln', 'Furnace', 'Foundry', 'Food Processing', 'Textile', 'Dairy', 'Other'];
export const frequencies = ['One-time', 'Monthly', 'Regular supply'];
// /contact?industry=… (Industries page) → closest Application option
export const industryToApplication = { 'Industrial Boilers': 'Boiler', 'Brick Kilns': 'Brick Kiln', Foundries: 'Foundry', 'Food Processing': 'Food Processing', 'Textile & Dyeing': 'Textile', Dairies: 'Dairy' };
// Spec rows without a real value are hidden; while any are missing the page adds specPendingNote.
export const specNote = 'Batch properties depend on raw material and should be checked on a trial load.';
export const specPendingNote = 'Detailed specifications are shared with each quote.';

// ---------- industries (how biomass helps each)
export const industries = [
  { id: 'industrial-boilers', t: 'Industrial Boilers', s: 'Process steam for manufacturing', d: 'Briquettes can replace or be co-fired with coal in many solid-fuel and multi-fuel boilers that raise process steam, using a renewable fuel instead of a mined one.', tags: ['Process steam', 'Thermic fluid heating'], fuel: 'Sawdust or agro-mix briquettes', kind: 'steam', img: 'flame', check: 'Grate type, draft and feeding method. Many coal boilers need only air or feed adjustments.' },
  { id: 'brick-kilns', t: 'Brick Kilns', s: 'Heat support for brick firing', d: 'Briquettes can supply part of the firing heat in suitable kilns, reducing the coal used per batch.', tags: ['Kiln firing', 'Heat support'], fuel: 'Rice husk or agro-mix briquettes', kind: 'direct', img: 'kiln', check: 'Kiln type and firing pattern, so we can suggest log size and feeding rate.' },
  { id: 'foundries', t: 'Foundries', s: 'Heat for drying and pre-heating', d: 'Briquettes can fuel furnaces and ovens used for heating duties such as ladle pre-heating and core or mould drying.', tags: ['Ladle pre-heating', 'Core drying', 'Mould drying'], fuel: 'Sawdust or agro-mix briquettes', kind: 'direct', img: 'embers', check: 'Furnace type and temperature needed. Melting furnaces that need coke are usually not suited to biomass.' },
  { id: 'food-processing', t: 'Food Processing', s: 'Process heat for cooking and drying', d: 'Cooking, blanching, drying and sterilising all use boiler steam or hot air, which biomass can provide.', tags: ['Cooking', 'Blanching', 'Drying', 'Sterilising'], fuel: 'Sawdust briquettes or biomass pellets', kind: 'steam', img: 'pellets', check: 'Whether your burner is manual or auto-fed, and your storage space.' },
  { id: 'textile-dyeing', t: 'Textile & Dyeing', s: 'Steam for wet processing', d: 'Dyeing, washing, drying and finishing run on boiler steam; a biomass-fired boiler can make it.', tags: ['Dyeing', 'Washing', 'Drying', 'Finishing'], fuel: 'Sawdust briquettes', kind: 'steam', img: 'sizes', check: 'Boiler capacity (TPH) and daily running hours.' },
  { id: 'dairies', t: 'Dairies', s: 'Steam and hot water for dairy plants', d: 'Pasteurisation and cleaning (CIP) need steam and hot water from a boiler that can run on biomass.', tags: ['Pasteurisation', 'CIP cleaning', 'Sterilising'], fuel: 'Sawdust briquettes or biomass pellets', kind: 'hot', img: 'dryer', check: 'Steam pressure needed and boiler make.' },
  { id: 'rice-mills', t: 'Rice Mills', s: 'Fuel for paddy processing boilers', d: 'Parboiling and paddy drying need steam and heat. Briquetted husk is denser, so it is easier to store and feed than loose husk.', tags: ['Parboiling', 'Paddy drying'], fuel: 'Rice husk briquettes', kind: 'steam', img: 'husk', check: 'Your own husk volumes and how you feed the boiler today.' },
  { id: 'hotels', t: 'Hotels', s: 'Hot water and laundry boiler fuel', d: 'Hot water, laundry and kitchen steam can come from a suitable biomass boiler or pellet burner.', tags: ['Hot water', 'Laundry', 'Kitchen steam'], fuel: 'Biomass pellets or sawdust briquettes', kind: 'hot', img: 'embers', check: 'Boiler size and whether it has an automatic feeder.' },
  { id: 'hospitals', t: 'Hospitals', s: 'Utility boiler fuel', d: 'Laundry, sterilisation and hot water can be supplied by a suitable biomass-fired utility boiler.', tags: ['Laundry', 'Sterilisation', 'Hot water'], fuel: 'Biomass pellets or sawdust briquettes', kind: 'hot', img: 'press', check: 'Backup fuel plan and storage, so supply never runs short.' },
];
export const industryKinds = [['all', 'All'], ['steam', 'Steam'], ['direct', 'Direct firing'], ['hot', 'Hot water']];
export const shareDetails = ['Boiler, kiln or furnace type and make', 'Capacity (TPH or kcal/hr)', 'Fuel you use today', 'Monthly fuel requirement', 'Plant location'];

// ---------- impact. Qualitative cards (title + text). Each has an optional value/unit from HN Greenfuel's own records:
// while value is missing or 'TBC' the card shows the text style; put a real figure in value and it renders as a number + unit + metric.
export const impact = [
  { icon: 'cloud', title: 'Residue put to use', text: 'Crop and wood residue becomes industrial fuel instead of being left to rot or burnt in the open.', value: 'TBC', unit: 't CO₂', metric: 'Estimated fossil CO₂ avoided', method: '[PLACEHOLDER: method used for the CO₂ estimate]' },
  { icon: 'field', title: 'Income for farmers and mills', text: 'Buying agro-residue locally gives farmers and mills an extra source of income.', value: 'TBC', unit: 't / year', metric: 'Crop and wood residue bought from farmers and mills per year' },
  { icon: 'boiler', title: 'A cleaner replacement for coal', text: 'Biomass briquettes and pellets can replace coal in boilers, kilns and furnaces.', value: 'TBC', unit: 't / year', metric: 'Briquettes and pellets supplied per year' },
];
export const impactNote = 'Actual impact depends on the fuel replaced, raw material and plant efficiency.';

export const pricing = [
  ['Trial load', 'Test our fuel in your own boiler or kiln before placing a regular order.'],
  ['Open testing', 'Third-party or on-site testing of a trial lot is welcome.'],
  ['References', facts.references], // hidden until real
];

// ---------- gallery
export const galleryCats = ['All', 'Products', 'Manufacturing', 'Raw materials', 'In use', 'Logistics'];
export const gallery = [
  { img: 'sizes', cat: 'Products', t: 'Briquettes in three diameters', alt: 'Hollow cylindrical briquettes in three diameters' },
  { img: 'stack', cat: 'Products', t: 'Stacked hollow briquettes', alt: 'Stacked hollow biomass briquettes ready for dispatch' },
  { img: 'pellets', cat: 'Products', t: 'Biomass pellets', alt: 'Dense cylindrical biomass fuel pellets' },
  { img: 'briquettes', cat: 'Products', t: 'Pressed biomass briquettes', alt: 'A heap of pressed biomass briquettes' },
  { img: 'press', cat: 'Manufacturing', t: 'Briquetting press', alt: 'Briquetting press compressing raw biomass' },
  { img: 'dryer', cat: 'Manufacturing', t: 'Rotary biomass dryer', alt: 'Rotary drum dryer reducing raw material moisture' },
  { img: 'raw', cat: 'Raw materials', t: 'Mixed raw biomass', alt: 'Rice husk, sawdust, groundnut shell, stalks and bagasse side by side' },
  { img: 'husk', cat: 'Raw materials', t: 'Rice husk', alt: 'Close-up of rice husk' },
  { img: 'sawdust', cat: 'Raw materials', t: 'Sawdust', alt: 'A large pile of sawdust' },
  { img: 'field', cat: 'Raw materials', t: 'Paddy fields, where residue comes from', alt: 'Green paddy fields at sunrise' },
  { img: 'flame', cat: 'In use', t: 'Boiler combustion', alt: 'Briquettes burning inside a boiler furnace' },
  { img: 'flames', cat: 'In use', t: 'Open flame', alt: 'Wood burning with bright flames' },
  { img: 'embers', cat: 'In use', t: 'Glowing embers', alt: 'Glowing embers and flame' },
  { img: 'kiln', cat: 'In use', t: 'Rural brick kiln', alt: 'A rural brick kiln in India' },
  { img: 'burning', cat: 'In use', t: 'Open stubble burning, which residue buying helps avoid', alt: 'Smoke from crop-residue burning in a field' },
  { img: 'truck', cat: 'Logistics', t: 'Bagged truck dispatch', alt: 'Truck being loaded with bagged briquettes' },
];

// ---------- FAQ
export const faqs = [
  ['Can I use biomass briquettes in my existing coal boiler?', 'Often, yes. Many solid-fuel and multi-fuel boilers can burn briquettes with air-draft or feed adjustments. Share your boiler type and capacity and we will suggest a fuel, a size and a trial load.'],
  ['What calorific value and moisture should I expect?', (opt`Typical values are ${facts.cvRange} with moisture below ${facts.maxMoisture}. They vary by raw material and batch, so we recommend checking them on a trial load.`
    || sentence(opt`Typical calorific value is ${facts.cvRange}.`, opt`Moisture is typically below ${facts.maxMoisture}.`, 'Calorific value and moisture vary by raw material and batch, so we recommend checking them on a trial load.'))],
  ['Which size should I choose?', sentence(opt`Our briquettes come in ${facts.briquetteDia} and pellets in ${facts.pelletDia}.` || sentence(opt`Our briquettes come in ${facts.briquetteDia}.`, opt`Our pellets come in ${facts.pelletDia}.`), 'Larger logs generally suit large boilers and kilns with manual feeding; pellets suit automatic screw feeders, pellet burners and gasifiers.')],
  ['How is pricing calculated?', 'Price is quoted per tonne in INR, based on grade, size, packing (bags or loose), monthly volume and delivery distance. Ask for a quote with your requirement.'],
  ['What is the minimum order, and can we test a trial load first?', sentence(opt`Minimum order: ${facts.moq}.`, 'We can arrange a trial load so your boiler team can check combustion, steam output and ash before a monthly order.')],
  ['Are chemical binders or glues used?', 'No. Pressure and heat during pressing activate the natural lignin in wood and crop fibre, which holds the briquette or pellet together.'],
  ['How do briquettes compare with Indian thermal coal?', 'Indian thermal coal is typically high in ash and contains sulphur. Biomass briquettes are made from plant residue, are generally low in sulphur and usually leave less ash. Ash varies by raw material: rice husk grades carry more ash than sawdust grades.'],
  ['How should briquettes and pellets be stored?', 'Under a dry roof or tarpaulin, off damp ground, so they stay dry. Bagged fuel stacks neatly and makes less dust than loose coal.'],
  ['Do you deliver to our plant?', sentence('Yes. We arrange truckloads to your plant gate, or you can collect ex-works with your own transport.', opt`Delivery area: ${facts.deliveryArea}.`)],
  ['What raw materials go into HN Greenfuel products?', 'Rice husk, sawdust, groundnut shell, mustard stalk, cotton stalk and sugarcane bagasse from farms and agro-processing mills in the region.'],
  ['How does buying briquettes help reduce stubble burning?', 'Steady demand for husk and stalks after harvest gives farmers and mills a way to earn from residue instead of burning it in the open.'],
  ['Can farmers or mill owners sell raw biomass to HN Greenfuel?', 'Yes. Farmers, FPOs, sawmills and rice mills with regular volumes of dry sawdust, husk, stalks or shells can share their details on our Raw Material Suppliers page.'],
];

// ---------- about
export const values = [
  ['Consistency', 'We watch raw material, size and moisture on every batch.'],
  ['Honesty', 'We share clear specifications and commercial terms, and we do not overstate results.'],
  ['Reliability', 'We plan supply around confirmed requirements.'],
  ['Responsibility', 'We help put crop and wood residue to good use.'],
  ['Partnership', 'We build long-term relationships with buyers and suppliers.'],
];
export const workWith = ['Share your boiler or kiln type and monthly requirement.', 'We suggest a suitable fuel and size.', 'Test a trial load, subject to availability.', 'Agree price, quality and delivery terms in writing.', 'Receive regular supply and share feedback.'];

// ---------- quality
export const checks = [
  { v: '[PLACEHOLDER: max %]', t: 'Moisture content', d: sentence('Checked on incoming raw material, after drying and on finished batches.', opt`Method: ${facts.testMethod}.`), why: 'Too much moisture wastes boiler heat and weakens the fuel in transport.' },
  { v: '[PLACEHOLDER: % by grade]', t: 'Ash content', d: 'Watched by raw material, with screening to keep soil and grit out.', why: 'Lower ash means fewer grate cleanouts, less clinker and less ash disposal.' },
  { v: '[PLACEHOLDER: kcal/kg]', t: 'Calorific value', d: 'Tracked by raw-material mix and batch, so buyers know the heat to expect.', why: 'A predictable calorific value helps engineers plan fuel use and cost.' },
  { v: '[PLACEHOLDER: sizes]', t: 'Density & size', d: 'Checks on diameter, firmness and loose fines before packing or loading.', why: 'Dense, uniform fuel feeds smoothly and holds its shape during unloading.' },
];
export const qualityNote = sentence('We will publish lab-tested values here. Until then, request a trial load to check the fuel on your own boiler; third-party or buyer-site testing is welcome.', opt`Certifications: ${facts.certifications}.`);

// ---------- suppliers
export const supplierPerks = [
  ['Regular buyer', 'We buy dry husk, stalks, shells and timber-mill sawdust through the year, subject to quality.'],
  ['Pickup options', 'Deliver to our plant gate or arrange a bulk pickup, depending on distance and volume.'],
  ['Clear weighment', 'Material is weighed on receipt and checked for moisture and grit, with rates agreed before pickup.'],
  ['No burning', 'Earn from harvest residue and clear your fields without open fire.'],
];
export const residueTypes = ['Rice husk', 'Sawdust / wood shavings', 'Groundnut shell', 'Mustard stalk', 'Cotton stalk', 'Sugarcane bagasse', 'Other dry agro-residue'];

// ---------- legal
export const privacy = [
  ['Introduction', ['This policy explains how HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED (“HN Greenfuel”, “we”) handles information received through this website.']],
  ['Information we collect', ['We collect details you submit directly and basic technical information when you visit:'], ['Name, company or mill name, phone number and email address.', 'Location, product or tonnage requirement and enquiry messages.', 'Basic technical data such as browser and device details.']],
  ['How we use it', ['We use the information to:'], ['Answer enquiries and prepare quotations.', 'Process orders and coordinate dispatch.', 'Improve the website, prevent misuse and meet legal duties.']],
  ['Consent', ['By submitting a form, you agree to be contacted about your enquiry. You may withdraw consent by writing to us.']],
  ['Cookies', ['The website may use cookies or similar tools for essential functions and, where used, analytics.']],
  ['Sharing', ['We do not sell personal information. We may share it with service providers, transport partners or authorities when needed.']],
  ['Third-party services', ['WhatsApp, maps and other external services follow their own policies.']],
  ['Retention', ['We keep information only as long as needed for these purposes or required by law.']],
  ['Security', ['We use reasonable safeguards, but no online system is completely secure.']],
  ['Your choices', ['You may ask to access, correct or delete your information, subject to law.']],
  ['Children', ['This website is intended for business users and not for children.']],
  ['Changes', ['Updates will appear on this page with a new date.']],
  ['Contact', ['For privacy questions or requests, contact HN Greenfuel using the details below or the Contact page.']],
];
export const terms = [
  ['Acceptance', ['Using this website means you accept these terms.']],
  ['Website use', ['Use this website lawfully. Do not disrupt it, misuse forms or attempt unauthorised access.']],
  ['Product information', ['Images and specifications are indicative and may vary by raw material and batch. Images marked “Illustrative image” are representative visuals.']],
  ['Enquiries and quotations', ['An enquiry is not an order. Orders are binding only after written confirmation.']],
  ['Price and taxes', ['Price, taxes and freight are stated in the quotation.']],
  ['Payment', ['Payment follows the agreed written terms.']],
  ['Delivery', ['Dates are estimates unless agreed in writing and may be affected by events beyond reasonable control.']],
  ['Quality claims', ['Inspection and claims follow the written order terms.']],
  ['Intellectual property', ['Website content belongs to HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED or its licensors and may not be reused without permission. Third-party photos are used under the licences credited in the footer.']],
  ['Information you submit', ['You confirm it is accurate and that you may share it.']],
  ['External links', ['We are not responsible for third-party websites.']],
  ['Liability', ['To the extent allowed by law, we are not liable for indirect losses from use of this website.']],
  ['Changes', ['We may update these terms on this page.']],
  ['Governing law', [opt`Laws of India; courts at ${facts.jurisdiction} have jurisdiction.` || 'Laws of India.']],
  ['Contact', ['For questions about these terms, contact HN Greenfuel using the details below.']],
];
