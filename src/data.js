// HN Greenfuel (HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED) — site content.
// Structure adapted from a generic biomass-fuel reference layout; all brand, company and contact facts are the company's own.
// Contact details are PLACEHOLDERS on purpose. Do not replace them with invented values.
export const site = {
  name: 'HN Greenfuel',
  legal: 'HN GREENFUEL ARGO INDUSTRIES PRIVATE LIMITED',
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

export const waLink = (text = `Hello ${site.name}, I'd like to enquire about biomass briquettes & pellets.`) => {
  const n = /^\d{10,15}$/.test(site.whatsapp) ? site.whatsapp : '';
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
};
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
export const feedstocks = ['Rice husk', 'Sawdust', 'Groundnut shell', 'Mustard stalk', 'Cotton stalk', 'Bagasse'];

export const heroFacts = [
  ['3,800–4,400', 'kcal/kg calorific value'],
  ['Below 10%', 'Moisture, all grades'],
  ['60 / 70 / 90 mm', 'Briquette logs'],
  ['6 / 8 mm', 'Biomass pellets'],
];

export const stats = [
  { icon: 'flame', from: 3800, to: 4400, display: '3,800–4,400', unit: 'kcal/kg', label: 'Typical calorific value' },
  { icon: 'drop', pre: '<', to: 10, display: '<10', unit: '%', label: 'Moisture across all grades' },
  { icon: 'ash', from: 4, to: 8, display: '4–8', unit: '%', label: 'Typical ash, by raw material' },
  { icon: 'leaf', to: 6, display: '6', unit: 'feedstocks', label: 'Agro & wood residues pressed' },
];

// Comparison table: columns per mode
export const compareRows = [
  ['Calorific value (kcal/kg)', '3,800–4,400', '3,900–4,400', '3,500–5,000'],
  ['Ash content', '4–8%', '4–8%', '25–45%'],
  ['Moisture', 'Below 10%', 'Below 10%', 'Varies by grade and weather'],
  ['Sulphur', 'Very low', 'Very low', 'About 0.5%'],
  ['Source', 'Crop and wood residue', 'Crop and wood residue', 'Mined fossil fuel'],
  ['Renewable', 'Yes', 'Yes', 'No'],
  ['Carbon type', 'Biogenic', 'Biogenic', 'Fossil'],
  ['Ash handling', 'Less ash', 'Less ash', 'More ash'],
  ['Best suited for', 'Boilers and kilns', 'Automatic feeders and burners', 'Coal-fired systems'],
];
export const compareBars = [
  { k: 'Ash content', coal: ['25–45%', 25, 45], bio: ['4–8%', 4, 8], max: 50 },
  { k: 'Calorific value', coal: ['3,500–5,000 kcal/kg', 3500, 5000], bio: ['3,800–4,400 kcal/kg', 3800, 4400], max: 5000 },
];
export const compareWhy = [
  ['Less ash', '4–8% typical ash vs. 25–45% in coal, cutting grate cleaning and disposal.'],
  ['Renewable source', 'Biogenic fuel pressed without chemical binders or fossil mining.'],
  ['Local crop residue', 'Made from agricultural and mill residues kept out of open field fires.'],
];
export const compareNote = 'Indicative values. Actual results depend on raw material, coal grade, batch and boiler. Ask us for test data on your lot.';

// Home: 5 steps; Manufacturing: 7 stages
export const steps = [
  { n: '01', tag: 'Raw biomass', t: 'Collect', d: 'Rice husk, sawdust, groundnut shell, mustard and cotton stalk and bagasse are sourced from mills and farms around us.', img: 'raw', alt: 'Raw agricultural and wood biomass feedstocks before processing' },
  { n: '02', tag: 'Moisture control', t: 'Dry', d: 'Material is dried to a low, even moisture level so it binds under pressure and burns clean.', img: 'dryer', alt: 'Industrial rotary drum dryer for biomass' },
  { n: '03', tag: 'Uniform size', t: 'Crush', d: 'Hammer milling and screening give a consistent particle size.', img: 'sawdust', alt: 'A large pile of milled sawdust' },
  { n: '04', tag: 'High density', t: 'Press', d: 'Heat and pressure bind the biomass using its own natural lignin — no chemical binders.', img: 'press', alt: 'Mechanical briquetting press extruding cylindrical briquettes' },
  { n: '05', tag: 'Ready stock', t: 'Pack & deliver', d: 'Cooled, sorted, bagged or loose-loaded, weighed and sent as per the confirmed order.', img: 'truck', alt: 'Truck being loaded with bagged briquettes' },
];
export const stages = [
  { n: '01', icon: 'collect', tag: 'Raw biomass', t: 'Collect', d: 'Rice husk, sawdust, groundnut shell, mustard and cotton stalk and bagasse are sourced from mills and farms.', x: 'Each incoming lot is weighed and stored under dry cover to keep weather moisture out before processing.', img: 'raw', alt: 'Raw biomass residues: rice husk, sawdust, groundnut shell, stalks and bagasse' },
  { n: '02', icon: 'dry', tag: 'Moisture control', t: 'Dry', d: 'Material is dried to a low, even moisture level.', x: 'Consistent pre-drying keeps density uniform and helps hold finished moisture below 10%.', img: 'dryer', alt: 'Rotary drum dryer drying agricultural residue in an industrial shed' },
  { n: '03', icon: 'crush', tag: 'Uniform size', t: 'Crush', d: 'Hammer milling and screening give a consistent particle size.', x: 'Uniform particles feed smoothly into the press die without clogging or crumbling.', img: 'sawdust', alt: 'Milled sawdust ready for pressing' },
  { n: '04', icon: 'press', tag: 'High density', t: 'Press', d: 'Heat and pressure bind the biomass using its natural lignin.', x: 'Briquettes are formed in 60, 70 and 90 mm diameters; pellets are extruded through 6 and 8 mm dies.', img: 'press', alt: 'Briquetting press compressing biomass into a solid cylindrical log' },
  { n: '05', icon: 'cool', tag: 'Stable shape', t: 'Cool', d: 'Hot fuel cools and hardens before handling.', x: 'Controlled cooling limits surface cracks and loose fines in handling and transit.', img: 'sizes', alt: 'Cooled cylindrical briquettes in 60, 70 and 90 mm sizes' },
  { n: '06', icon: 'pack', tag: 'Ready stock', t: 'Pack', d: 'Fuel is sorted and packed or prepared for loose loading.', x: 'Bagged or loose supply, matched to your unloading setup and covered storage.', img: 'stack', alt: 'Finished hollow briquettes stacked for dispatch' },
  { n: '07', icon: 'truck', tag: 'Delivery', t: 'Dispatch', d: 'Loads are weighed and sent as per the confirmed order.', x: 'Truckloads are scheduled around your boiler fuel stock to help avoid shutdowns.', img: 'truck', alt: 'Truck being loaded with bagged and loose briquettes' },
];
// Press-stage output for the Pellets / Briquettes toggle on /manufacturing
export const pressOut = {
  pellets: { t: 'Pellets', img: 'pellets', alt: 'Close-up of dense cylindrical biomass fuel pellets', d: 'Rollers force the material through a ring die, extruding 6 and 8 mm pellets for automatic feeders.' },
  briquettes: { t: 'Briquettes', img: 'press', alt: 'Briquetting press compressing biomass into a solid cylindrical log', d: 'A ram pushes the material through a heated die, forming 60, 70 and 90 mm hollow logs cut to length.' },
};

// ---------- products
export const products = [
  {
    slug: 'sawdust-briquettes', short: 'Sawdust', name: 'Sawdust briquettes', d: 'Dense, low-ash fuel logs for boilers.', img: 'sizes', alt: 'Hollow cylindrical briquettes in 90, 70 and 60 mm diameters',
    long: 'Pressed from clean wood sawdust with no chemical binders. Sawdust briquettes sit at the top of the calorific range (4,200–4,400 kcal/kg typical) with low 4–5% ash, for steady heat and less clinker in demanding thermal equipment.',
    cv: '4,200–4,400 kcal/kg', ash: '4–5%', sizes: ['60 mm', '70 mm', '90 mm'], feed: 'Timber-mill sawdust and wood shavings',
    uses: ['Steam & hot-water boilers', 'Thermic fluid heaters', 'Textile & dyeing plants', 'Food processing', 'Hospitals & hotels'],
    supply: 'Supplied in HDPE/PP woven bags or as loose truckloads, based on your unloading facility.',
  },
  {
    slug: 'rice-husk-briquettes', short: 'Rice husk', name: 'Rice husk briquettes', d: 'Economical white coal made from rice husk.', img: 'stack', alt: 'Neatly stacked hollow rice husk briquettes',
    long: "Compacted from dried rice husk — the region's most abundant residue — without chemical additives, for dependable heat at an economical cost per kilocalorie. Well suited to rice mills, parboiling units, brick kilns and large solid-fuel boilers.",
    cv: '3,800–4,000 kcal/kg', ash: '6–8%', sizes: ['60 mm', '70 mm', '90 mm'], feed: 'Clean paddy / rice husk from local rice mills',
    uses: ['Rice mills & parboiling', 'Brick kilns', 'Industrial steam boilers', 'Drying kilns', 'Agro-processing'],
    supply: 'Supplied in woven bags or loose bulk truckloads with a weighbridge slip.',
  },
  {
    slug: 'agro-mix-briquettes', short: 'Agro-mix', name: 'Agro-mix briquettes', d: 'Fuel made from groundnut shell and crop stalks.', img: 'raw', alt: 'Raw agricultural feedstocks used in agro-mix briquettes',
    long: 'Made from screened blends of groundnut shell, mustard stalk, cotton stalk and sugarcane bagasse. Agro-mix briquettes balance steady heat (3,900–4,200 kcal/kg typical) and moderate 5–7% ash for year-round supply.',
    cv: '3,900–4,200 kcal/kg', ash: '5–7%', sizes: ['60 mm', '70 mm', '90 mm'], feed: 'Groundnut shell, mustard stalk, cotton stalk and sugarcane bagasse',
    uses: ['Multi-fuel industrial boilers', 'Brick kilns', 'Food & dairy plants', 'Paper & packaging mills', 'Process heating'],
    supply: 'Available in bags or loose truckloads, on trial or monthly supply.',
  },
  {
    slug: 'biomass-pellets', short: 'Pellets', name: 'Biomass pellets', d: '6 and 8 mm pellets for easy feeding.', img: 'pellets', alt: 'Close-up of dense cylindrical biomass fuel pellets',
    long: 'Extruded cylindrical pellets for screw feeders, automatic pellet burners, hot-air generators and gasifiers. Low moisture (<10%) and compact sizing allow controlled dosing, cleaner combustion and less manual firing.',
    cv: '3,900–4,400 kcal/kg', ash: '4–8%', sizes: ['6 mm', '8 mm'], feed: 'Graded sawdust, rice husk and agro-residue blends',
    uses: ['Automatic pellet burners', 'Biomass gasifiers', 'Hotel & hospital water heaters', 'Commercial kitchens & bakeries', 'Industrial co-firing'],
    supply: 'Packed in moisture-resistant bags or bulk bags.',
  },
];
export const productOptions = [...products.flatMap((p) => p.sizes.map((s) => `${p.name} · ${s}`)), 'Not sure yet — advise me'];
export const specNote = 'Typical values shown; batch properties depend on feedstock mix and should be verified on a trial.';

// ---------- industries
export const industries = [
  { id: 'industrial-boilers', t: 'Industrial Boilers', s: 'Process steam for manufacturing', d: 'Fuel for raising process steam in solid-fuel and multi-fuel boilers.', tags: ['Process steam', 'Thermic fluid heating'], fuel: 'Sawdust or agro-mix briquettes, 60–90 mm', kind: 'steam', img: 'flame', check: 'Grate type, draft and feeding method — most coal boilers need only air or feed adjustments.' },
  { id: 'brick-kilns', t: 'Brick Kilns', s: 'Heat support for brick firing', d: 'Biomass fuel to support brick firing.', tags: ['Kiln firing', 'Heat support'], fuel: 'Rice husk or agro-mix briquettes, 70–90 mm', kind: 'direct', img: 'kiln', check: 'Kiln type and firing pattern, so we can suggest log size and feeding rate.' },
  { id: 'textile-dyeing', t: 'Textile & Dyeing', s: 'Steam for wet processing', d: 'Boiler fuel for the steam used in wet processing.', tags: ['Dyeing', 'Washing', 'Drying', 'Finishing'], fuel: 'Sawdust briquettes, 60–90 mm', kind: 'steam', img: 'sizes', check: 'Boiler capacity (TPH) and daily running hours.' },
  { id: 'food-processing', t: 'Food Processing', s: 'Process heat for cooking and drying', d: 'Boiler fuel for process heat.', tags: ['Cooking', 'Blanching', 'Drying', 'Sterilising'], fuel: 'Sawdust briquettes or 6–8 mm pellets', kind: 'steam', img: 'pellets', check: 'Whether your burner is manual or auto-fed, and your storage space.' },
  { id: 'rice-mills', t: 'Rice Mills', s: 'Fuel for paddy processing boilers', d: 'Fuel for boilers serving paddy processing.', tags: ['Parboiling', 'Paddy drying'], fuel: 'Rice husk briquettes, 70–90 mm', kind: 'steam', img: 'husk', check: 'Your own husk volumes — briquetting can make them easier to store and fire.' },
  { id: 'dairies', t: 'Dairies', s: 'Steam and hot water for dairy plants', d: 'Our fuel fires the boiler; the dairy uses that steam in its plant.', tags: ['Pasteurisation', 'CIP cleaning', 'Sterilising'], fuel: 'Sawdust briquettes or biomass pellets', kind: 'hot', img: 'dryer', check: 'Steam pressure needed and boiler make.' },
  { id: 'hotels', t: 'Hotels', s: 'Hot water and laundry boiler fuel', d: 'Fuel for suitable hot-water and steam boilers.', tags: ['Hot water', 'Laundry', 'Kitchen steam'], fuel: '6–8 mm pellets or 60 mm briquettes', kind: 'hot', img: 'embers', check: 'Boiler size and whether it has an automatic feeder.' },
  { id: 'hospitals', t: 'Hospitals', s: 'Utility boiler fuel', d: 'Fuel for suitable utility boilers.', tags: ['Laundry', 'Sterilisation', 'Hot water'], fuel: '6–8 mm pellets or 60 mm sawdust briquettes', kind: 'hot', img: 'press', check: 'Backup fuel plan and storage, so supply never runs short.' },
];
export const industryKinds = [['all', 'All'], ['steam', 'Steam'], ['direct', 'Direct firing'], ['hot', 'Hot water']];
export const shareDetails = ['Boiler type and make', 'Capacity (TPH or kcal/hr)', 'Current fuel being used', 'Monthly fuel requirement', 'Plant location'];

// ---------- impact
export const impact = [
  { icon: 'boiler', to: 1000, display: '1,000', unit: 't / year', label: 'of briquettes for a mid-size boiler (illustrative example)' },
  { icon: 'field', to: 1100, display: '1,100', unit: 't', label: 'of crop & wood residue kept from open burning' },
  { icon: 'cloud', to: 1500, display: '1,500', unit: 't CO₂', label: 'fossil CO₂ potentially avoided vs. coal' },
];
export const impactNote = 'Illustrative figures for a hypothetical plant using ~1,000 t of briquettes a year in place of coal. Not measured results; actual impact depends on fuel replaced, raw material and plant efficiency.';

export const pricing = [
  ['Trial load', 'Test in your boiler before you commit'],
  ['Monthly contract', 'Fixed schedule, priority dispatch'],
  ['Spot orders', 'Truckload quantities, subject to stock'],
];

// ---------- gallery
export const galleryCats = ['All', 'Products', 'Manufacturing', 'Raw materials', 'In use', 'Logistics'];
export const gallery = [
  { img: 'sizes', cat: 'Products', t: 'Briquette diameters (60 / 70 / 90 mm)', alt: 'Hollow cylindrical briquettes in 90, 70 and 60 mm diameters' },
  { img: 'stack', cat: 'Products', t: 'Stacked hollow briquettes', alt: 'Stacked hollow biomass briquettes ready for dispatch' },
  { img: 'pellets', cat: 'Products', t: 'Biomass pellets (6 / 8 mm)', alt: 'Dense cylindrical biomass fuel pellets' },
  { img: 'briquettes', cat: 'Products', t: 'Pressed biomass briquettes', alt: 'A heap of pressed biomass briquettes' },
  { img: 'press', cat: 'Manufacturing', t: 'High-pressure briquetting press', alt: 'Briquetting press compressing raw biomass' },
  { img: 'dryer', cat: 'Manufacturing', t: 'Rotary biomass dryer', alt: 'Rotary drum dryer reducing feedstock moisture' },
  { img: 'raw', cat: 'Raw materials', t: 'Mixed raw biomass', alt: 'Rice husk, sawdust, groundnut shell, stalk and bagasse side by side' },
  { img: 'husk', cat: 'Raw materials', t: 'Rice husk', alt: 'Close-up of rice husk' },
  { img: 'sawdust', cat: 'Raw materials', t: 'Sawdust', alt: 'A large pile of sawdust' },
  { img: 'field', cat: 'Raw materials', t: 'Paddy fields — where residue comes from', alt: 'Green paddy fields at sunrise' },
  { img: 'flame', cat: 'In use', t: 'Boiler combustion', alt: 'Briquettes burning inside a boiler furnace' },
  { img: 'flames', cat: 'In use', t: 'Open flame', alt: 'Wood burning with bright flames' },
  { img: 'embers', cat: 'In use', t: 'Glowing embers', alt: 'Glowing embers and flame' },
  { img: 'kiln', cat: 'In use', t: 'Rural brick kiln', alt: 'A rural brick kiln in India' },
  { img: 'burning', cat: 'In use', t: 'Open stubble burning — what we help avoid', alt: 'Smoke from crop-residue burning in a field' },
  { img: 'truck', cat: 'Logistics', t: 'Bagged truck dispatch', alt: 'Truck being loaded with bagged briquettes' },
];

// ---------- FAQ
export const faqs = [
  ['Can I use biomass briquettes in my existing coal boiler?', 'In most cases, yes. Biomass briquettes work in the majority of solid-fuel and multi-fuel boilers, often with only minor air-draft or feed adjustments. Share your boiler type and capacity and we can advise on size and a trial load.'],
  ['What calorific value and moisture should I expect?', 'Typical gross calorific value is 3,800–4,400 kcal/kg depending on raw material, with moisture kept below 10%. Sawdust grades sit at the upper end (4,200–4,400 kcal/kg); rice-husk grades around 3,800–4,000 kcal/kg. Actual results vary by batch and should be verified on a trial.'],
  ['Which diameter should I pick — 60, 70 or 90 mm, or 6–8 mm pellets?', '90 mm logs suit large boilers and brick kilns with manual feeding; 60 and 70 mm logs feed evenly in small-to-medium furnaces. 6 and 8 mm pellets are for automatic screw feeders, pellet burners and gasifiers.'],
  ['How is pricing calculated?', 'Price is quoted per tonne (INR) on request, based on grade, diameter, packing (bags or loose), monthly volume and delivery distance. Long-term monthly schedules get the best rates.'],
  ['What is the minimum order, and can we test a trial load first?', 'We supply by the truckload and can arrange trial loads so your boiler team can check combustion, steam output and ash before committing to monthly tonnage.'],
  ['Are chemical binders or glues used?', 'No. High mechanical pressure and frictional heat activate the natural lignin in wood and crop fibre, which binds the briquette or pellet. No synthetic binders or chemical additives are used.'],
  ['How do briquettes compare with Indian thermal coal?', 'Typical thermal coal often carries 25–45% ash and measurable sulphur; briquettes typically carry 4–8% ash and very little sulphur. That means less ash to dispose of, less clinker and less soot — from a renewable, biogenic source.'],
  ['How should briquettes and pellets be stored?', 'Under a dry roof or tarpaulin, off damp ground, so moisture stays below 10%. Bagged fuel stacks neatly in less space and makes far less black dust than loose coal.'],
  ['Do you handle delivery to our plant?', 'Yes. We coordinate truckloads to your plant gate with weighbridge documentation, or you can arrange ex-works pickup with your own transport.'],
  ['What raw materials go into HN Greenfuel products?', 'Sawdust, rice husk, groundnut shell, mustard stalk, cotton stalk and sugarcane bagasse from farms and agro-processing mills in the region.'],
  ['How does buying briquettes help curb stubble burning?', 'Dependable demand for husks and stalks after harvest lets farmers and mills earn from residue instead of burning it in open fields.'],
  ['Can farmers or mill owners sell raw biomass to HN Greenfuel?', 'Yes. Farmers, FPOs, sawmills and rice mills with steady volumes of dry sawdust, husk, stalks or shells can share their details on our Raw Material Suppliers page.'],
];

// ---------- about
export const values = [
  ['Consistency', 'We pay attention to material, size and moisture.'],
  ['Honesty', 'We share clear specifications and commercial terms.'],
  ['Reliability', 'We plan supply around confirmed requirements.'],
  ['Responsibility', 'We encourage better use of biomass residue.'],
  ['Partnership', 'We value long-term relationships with buyers and suppliers.'],
];
export const workWith = ['Share your boiler type and monthly requirement.', 'We suggest a suitable fuel and size.', 'Test a trial quantity, subject to availability.', 'Confirm price, quality and delivery terms.', 'Receive supply and share your feedback.'];

// ---------- quality
export const checks = [
  { v: 'Below 10%', t: 'Moisture content', d: 'Checked on incoming feedstock, after drying and on finished batches using moisture meters and oven-dry checks.', why: 'Excess moisture wastes boiler heat and weakens briquettes in transport.' },
  { v: '4–8% (by grade)', t: 'Ash content', d: 'Watched by feedstock grade (sawdust 4–5%, agro-mix 5–7%, rice husk 6–8%), with screening to keep soil and grit out.', why: 'Lower ash means fewer grate cleanouts, less clinker and less ash disposal.' },
  { v: '3,800–4,400 kcal/kg', t: 'Calorific value', d: 'Tracked by raw-material mix and batch, so buyers know the heat to expect.', why: 'A predictable GCV helps engineers plan fuel-to-steam ratios and cost.' },
  { v: '60/70/90 mm & 6/8 mm', t: 'Compaction & sizing', d: 'Visual and physical checks on diameter, surface density and loose fines before packing or loading.', why: 'Dense, uniform fuel feeds smoothly and holds shape through unloading.' },
];
export const qualityNote = 'We publish typical ranges by raw material, not certificates or lab reports. Request a trial load to verify the numbers on your own boiler; third-party or buyer-site testing is welcome.';

// ---------- suppliers
export const supplierPerks = [
  ['Steady buyer', 'Ongoing requirement for dry husks, stalks, shells and timber-mill sawdust.'],
  ['Pickup options', 'Plant-gate delivery or coordinated bulk pickup, depending on distance and volume.'],
  ['Fair weighment', 'Every trolley or truck is weighed and checked openly for moisture and grit.'],
  ['No burning', 'Earn from harvest residue while clearing fields without open fire.'],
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
  ['Governing law', ['Laws of India; competent courts in India have jurisdiction.']],
  ['Contact', ['For questions about these terms, contact HN Greenfuel using the details below.']],
];
