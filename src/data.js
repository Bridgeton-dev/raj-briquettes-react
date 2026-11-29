// All copy below is taken from the current site, https://raj-briquettes.vercel.app/
// Contact details are PLACEHOLDERS on purpose. Do not replace them with invented values.
export const site = {
  name: 'RAJ Briquettes',
  region: 'Bihar, India',
  phone: '+91 XXXXX XXXXX',
  whatsapp: '91XXXXXXXXXX', // placeholder; not a valid number, so wa.me opens without a recipient
  email: 'hello@[your-domain].in',
  address: 'Plot [XX], [Industrial Area], [District], Bihar [PIN]',
  gst: 'GSTIN: [XXXXXXXXXXXXXXX]',
  hours: 'Mon–Sat, 9:00–18:00 IST',
  formConnected: false,
  year: 2026,
};

export const waLink = (text = '') => {
  const n = /^\d{10,15}$/.test(site.whatsapp) ? site.whatsapp : '';
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
};

export const nav = [
  ['why', 'Why'],
  ['process', 'Process'],
  ['products', 'Products'],
  ['industries', 'Industries'],
  ['faq', 'FAQ'],
  ['contact', 'Contact'],
];

export const feedstocks = ['Rice husk', 'Sawdust', 'Groundnut shell', 'Mustard stalk', 'Cotton stalk', 'Bagasse'];

export const stats = [
  { from: 3800, to: 4400, range: true, display: '3,800–4,400', unit: 'kcal/kg', label: 'Typical calorific value' },
  { pre: '<', to: 10, display: '<10', unit: '%', label: 'Typical moisture' },
  { from: 4, to: 8, range: true, display: '4–8', unit: '%', label: 'Typical ash, by raw material' },
  { to: 6, display: '6', unit: 'feedstocks', label: 'Agro & wood residues we press' },
];

export const compare = {
  head: ['', 'Typical Indian thermal coal', 'Biomass briquettes'],
  rows: [
    ['Ash content', '25–45%', '4–8%'],
    ['Sulphur', '~0.5%', 'Negligible'],
    ['Fossil carbon', '100% fossil', 'Biogenic'],
    ['Calorific value', '3,500–5,000', '3,800–4,400'],
  ],
  note: 'Indicative comparison. Coal varies widely by grade and source; briquette values are typical ranges that depend on raw material and batch. Ask us for test data on your lot.',
};

export const steps = [
  { n: '01', t: 'Collect', d: 'Rice husk, sawdust, groundnut shell, mustard & cotton stalk and bagasse sourced from mills and farms around us — residue that is often burnt in the open.', img: 'raw', alt: 'Rice husk, sawdust, groundnut shell and crop stalks laid out side by side' },
  { n: '02', t: 'Dry', d: 'Feedstock is dried to a low, even moisture so it binds under pressure and burns hot and clean.', img: 'husk', alt: 'Close-up of rice husk' },
  { n: '03', t: 'Crush', d: 'A hammer mill grinds and screens everything to a consistent particle size for a dense, uniform log.', img: 'sawdust', alt: 'A large pile of sawdust' },
  { n: '04', t: 'Compress', d: 'High pressure and heat in the briquetting press bind the biomass with its own lignin — no chemical binders.', img: 'press', alt: 'A briquetting press' },
  { n: '05', t: 'Pack & deliver', d: 'Cooled, cut, bagged or loose-loaded and trucked to your plant on a schedule that suits your consumption.', img: 'briquettes', alt: 'A heap of pressed biomass briquettes' },
];

export const products = [
  { id: 'sawdust', name: 'Sawdust briquettes', d: 'Dense, low-ash all-rounder for boilers and thermic fluid heaters.', img: 'sizes', cv: '4,200–4,400 kcal/kg', moist: '<10%', ash: '4–5%', sizes: ['60 mm', '70 mm', '90 mm'] },
  { id: 'rice', name: 'Rice husk briquettes', d: "Made from the region's most abundant residue — steady, economical heat.", img: 'stack', cv: '3,800–4,000 kcal/kg', moist: '<10%', ash: '6–8%', sizes: ['60 mm', '70 mm', '90 mm'] },
  { id: 'agro', name: 'Agro-mix briquettes', d: 'Groundnut shell, mustard & cotton stalk and bagasse blended for your burner.', img: 'raw', cv: '3,900–4,200 kcal/kg', moist: '<10%', ash: '5–7%', sizes: ['60 mm', '70 mm', '90 mm'] },
  { id: 'pellets', name: 'Biomass pellets', d: 'Small, free-flowing pellets for automatic feeders, burners and gasifiers.', img: 'pellets', cv: '3,900–4,400 kcal/kg', moist: '<10%', ash: '4–8%', sizes: ['6 mm', '8 mm'] },
];

export const productOptions = [
  ...products.flatMap((p) => p.sizes.map((s) => `${p.name} · ${s}`)),
  'Not sure yet — advise me',
];

export const industries = [
  ['Industrial boilers', 'Drop-in fuel for most solid-fuel and multi-fuel boilers.'],
  ['Brick kilns', 'Consistent heat for firing, with far less ash to clear.'],
  ['Textile & dyeing', 'Steam for dyeing, washing and finishing lines.'],
  ['Food processing', 'Process heat and steam for cooking, drying and sterilising.'],
  ['Rice mills', 'Parboiling and dryer heat — often from husk you already make.'],
  ['Dairies', 'Steady steam for pasteurising and CIP cleaning.'],
  ['Hotels', 'Hot water and kitchen boilers with cleaner storage.'],
  ['Hospitals', 'Laundry, sterilisation and hot-water systems.'],
];

export const impact = [
  { to: 1000, display: '1,000', unit: 't / year', label: 'of briquettes for a mid-size boiler (example)' },
  { to: 1100, display: '1,100', unit: 't', label: 'of crop & wood residue kept from open burning' },
  { to: 1500, display: '1,500', unit: 't CO₂', label: 'fossil CO₂ potentially avoided vs. coal' },
];
export const impactNote = 'Illustrative figures for a hypothetical plant using ~1,000 t of briquettes a year in place of coal. Not measured results; actual impact depends on fuel replaced, raw material and plant efficiency.';

export const pricing = [
  ['Trial load', 'Test in your boiler before you commit'],
  ['Monthly contract', 'Fixed schedule, priority dispatch'],
  ['Spot orders', 'Truckload quantities, subject to stock'],
];

export const faqs = [
  ['Can I use briquettes in my existing coal boiler?', 'In most cases, yes. Biomass briquettes work in the majority of solid-fuel and multi-fuel boilers, often with only grate, air or feed adjustments. Share your boiler make and capacity and we will advise on the right size and a trial load.'],
  ['What calorific value should I expect?', 'Typically 3,800–4,400 kcal/kg depending on raw material, with moisture under 10%. Sawdust grades sit at the top of the range; rice-husk grades a little lower. We can share test data for your batch.'],
  ['Which size should I choose — 60, 70 or 90 mm?', '90 mm logs suit large boilers and kilns with manual feeding; 60–70 mm feed more evenly in smaller furnaces. Pellets (6–8 mm) are for automatic feeders and burners. Tell us your burner and we will recommend one.'],
  ['How is pricing worked out?', 'Price is on request and depends on tonnage, raw material, size, packing (bags or loose) and delivery distance. Bulk and monthly contracts get better rates.'],
  ['What is the minimum order and where do you deliver?', 'We supply by the truckload and can quote one-off trial loads. We are based in Bihar and deliver across the region; ask us about your location.'],
  ['Are briquettes really cleaner than coal?', 'Briquettes are made from renewable plant residue, so their carbon is biogenic rather than fossil. They also carry far less ash and negligible sulphur compared with typical Indian thermal coal, and using them keeps residue from being burnt in open fields.'],
];

// Freely licensed photos from Wikimedia Commons (adapted: resized, re-encoded, and drawn as line renderings).
export const credits = [
  { what: 'Briquettes', by: 'GIZ Bush Control and Biomass Utilisation Project', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Compressed_wood_briquettes_from_bush_biomass_Namibia.jpg' },
  { what: 'Rice husk', by: 'Green (Wikimedia Commons)', lic: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Rice_chaffs.jpg' },
  { what: 'Sawdust', by: 'Robert Ashworth', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Sawdust_pile_at_BBQ_charcoal_factory_in_Springfield,_OR._(15108977618).jpg' },
  { what: 'Fire', by: 'Jon Sullivan', lic: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Fires_wood_flames_burning_embers_coals.jpg' },
  { what: 'Embers', by: 'Konstantine Gagua', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Embers_And_Fire.jpg' },
  { what: 'Brick kiln', by: 'McKay Savage', lic: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:India_-_Sights_%26_Culture_-_Rural_Brick_Making_Kiln_01_(4040778938).jpg' },
  { what: 'Crop-residue burning', by: 'CIAT', lic: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:NP_India_burning_8_(6314802183).jpg' },
];
