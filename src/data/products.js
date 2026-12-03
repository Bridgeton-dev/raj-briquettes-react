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
