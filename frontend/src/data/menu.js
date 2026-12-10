// Source of truth: "THE TASTE OF KERALA MENU Folder Oct 2025" (PDF).
// Item names and prices are transcribed as printed (original spelling preserved).
// `price: null` => printed as "APS" on the menu => shown as "Ask for Price".
// `options` => the menu prints several prices for one dish (Half/Full, Veg/Paneer/Chicken ...).
// `img` is a key resolved by data/images.js.  GST is extra on all items (printed on every page).

const slug = (s) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

// --- tiny builders keep the data table readable -------------------------------------------
const make = (category, section, img, defaultVeg) => (name, price, extra = {}) => {
  const { options, veg = defaultVeg, ...rest } = extra
  return {
    id: `${category}-${slug(section)}-${slug(name)}`,
    name,
    category,
    section,
    img,
    veg,
    price: options ? null : price,
    options: options || null,
    ...rest,
  }
}
// 4-way (Veg / Paneer / Egg / Chicken) and 3-way (Veg / Paneer / Chicken) price helpers
const vpc = (v, p, c) =>
  [['Veg', v, true], ['Paneer', p, true], ['Chicken', c, false]].filter((o) => o[1] != null)
    .map(([label, price, veg]) => ({ label, price, veg }))
const vpec = (v, p, e, c) =>
  [['Veg', v, true], ['Paneer', p, true], ['Egg', e, false], ['Chicken', c, false]].filter((o) => o[1] != null)
    .map(([label, price, veg]) => ({ label, price, veg }))

export const categories = [
  { id: 'breakfast', name: 'Breakfast', tagline: 'Light all-day breakfast', timing: '9 AM to 11:00 PM', img: 'breakfast' },
  { id: 'tea-snacks', name: 'Tea & Snacks', tagline: 'Kerala special tea snacks', timing: '5 PM to 7 PM', img: 'snacks' },
  { id: 'thali', name: 'Kerala Meals / Thali', tagline: 'Our special thali', timing: null, img: 'thali' },
  { id: 'veg-specials', name: 'Veg Specials', tagline: 'Kerala special - veg', timing: null, img: 'veg' },
  { id: 'biryani', name: 'Biryani', tagline: 'Biriyani special', timing: '11 AM to 11:00 PM', img: 'biryani' },
  { id: 'chicken', name: 'Chicken Specials', tagline: 'Kerala special chicken', timing: null, img: 'chicken' },
  { id: 'combos', name: 'Combos', tagline: 'Kerala special combos', timing: null, img: 'combo' },
  { id: 'indian', name: 'Indian Cuisine', tagline: 'Indian lunch, curries & egg special', timing: '11 AM to 11:00 PM', img: 'indian' },
  { id: 'chinese', name: 'Chinese Cuisine', tagline: 'Chinese special', timing: null, img: 'chinese' },
  { id: 'seafood', name: 'Seafood', tagline: 'Seafood preparations', timing: null, img: 'seafood' },
]

// ------------------------------------------------------------------ BREAKFAST (9 AM - 11 PM)
const bf = make('breakfast', 'Kerala Special', 'breakfast', true)
const bfNv = make('breakfast', 'Kerala Special', 'breakfast', false)
const breakfast = [
  bf('Puttu & Kadala Curry', 140, { img: 'puttu' }),
  bf('Appam 3 / Veg. Stew (F)', 200, { img: 'appam' }),
  bfNv('Appam 3/ Egg Masala', 150, { img: 'appam' }),
  bfNv('Idiyappam 3 Egg Curry (H)', 140, { img: 'idiyappam' }),
  bfNv('Idiyappam 3 chicken curry(H)', 160, { img: 'idiyappam' }),
  bf('Appam (3) Veg Curry', 150, { img: 'appam' }),
  bf('Masala Dosa', 80, { img: 'dosa' }),
  bf('Set dosa 3pc', 80, { img: 'dosa' }),
  bf('Sada Dosa', 60, { img: 'dosa' }),
  bf('Plain Utappa', 70, { img: 'utappa' }),
  bf('Onion Utappa', 80, { img: 'utappa' }),
  bf('Tomato Onion Utappa', 90, { img: 'utappa' }),
  bf('Idly Sambar (3 Nos)', 60, { img: 'idli' }),
  bf('Medu Vada (2 Nos)', 80, { img: 'vada' }),
  bf('Appam', 20, { img: 'appam' }),
  bf('Single Vada', 20, { img: 'vada' }),
  bf('Single idly', 15, { img: 'idli' }),
  bf('idiyappam (3pc)', 60, { img: 'idiyappam' }),
  bf('Puttu', 60, { img: 'puttu' }),
]

// ------------------------------------------------------------------ TEA & SNACKS (5 PM - 7 PM)
const ts = make('tea-snacks', 'Kerala Special Tea Snacks', 'snacks', true)
const tsNv = make('tea-snacks', 'Kerala Special Tea Snacks', 'snacks', false)
const hd = make('tea-snacks', 'Kerala Style Hot Drinks', 'tea', true)
const teaSnacks = [
  ts('Ada', 30, { img: 'ada' }),
  ts('Parippu Vada (Dal Vada)', 20, { img: 'vada' }),
  ts('Pazam Pori ( Kela Fry)', 20, { img: 'pazhampori' }),
  ts('Bonda', 20),
  ts('Sukhiyan', 20),
  ts('Kozhukatta', 20),
  ts('Ullivada', 20),
  ts('Neyyappam', 20),
  ts('Cut cake', 20),
  tsNv('Chicken Samosa', 30),
  hd('KERALA TEA', 20),
  hd('SMALL TEA', 10),
  hd('COFFEE', 20),
  hd('FILTER COFFEE', 30),
]

// ------------------------------------------------------------------ THALI / MEALS
const th = make('thali', 'Our Special Thali', 'thali', false)
const thali = [
  th('Bangda Thali (Kerala Surmai Thali)', 240, { img: 'thali-fish', note: 'Kerala Surmai Thali' }),
  th('Kerala Fish Podichoru - Bangda', 280, { img: 'podichoru', note: 'Fish wrapped in banana leaf, served with rice' }),
  th('Kerala Chicken Thali', 240, { img: 'thali-chicken' }),
  th('Kerala Chicken Podhichoru', 280, { img: 'podichoru', note: 'Served with rice, wrapped in banana leaf' }),
  th('Kerala Sadhya', 140, {
    veg: true,
    img: 'sadya',
    tags: ['Unlimited'],
    note: 'Unlimited veg meal. Served with Sambar, Moru (Dahikadi) and Papad',
    chefSpecial: false,
  }),
]

// ------------------------------------------------------------------ VEG SPECIALS
const vg = make('veg-specials', 'Kerala Special - Veg', 'veg', true)
const ds = make('veg-specials', 'Desert', 'payasam', true)
const vegSpecials = [
  vg('Kadala Curry', 140, { img: 'kadala', description: 'Black Channa Masala Kerala Style in roasted coconut gravy 300 ml' }),
  vg('Veg Stew', 200, { img: 'stew', description: 'A delicious veg preparation in fresh coconut milk with carrot, potatoes and french beans' }),
  vg('Veg Curry', 140, { img: 'vegcurry', description: 'Mixed Vegetables in Spicy Coconut Gravy' }),
  vg('Veg Korma / Mappas', 200, { img: 'stew', description: 'Mixed Vegetables cooked in freshly ground rich coconut gravy' }),
  vg('Kerala sadhya', 140, { img: 'sadya', tags: ['Unlimited'] }),
  vg('Papad', 10, { img: 'papad' }),
  vg('Sambar 300 ml', 50, { img: 'sambar' }),
  vg('Rasam 300 ml', 50, { img: 'sambar' }),
  vg('Moru Curry 300 ml', 50, { img: 'sambar' }),
  ds('Payasam  (Saturday & Sunday)', 80, { availability: 'Saturday & Sunday only' }),
  ds('Payasam 1L (Palada, Parippu)', 600),
]

// ------------------------------------------------------------------ BIRYANI (11 AM - 11 PM)
const bi = make('biryani', 'Biriyani Special', 'biryani', true)
const biNv = make('biryani', 'Biriyani Special', 'biryani', false)
const biryani = [
  bi('Veg. Biryani Half', 120, { img: 'veg-biryani' }),
  bi('Veg. Biryani Full', 180, { img: 'veg-biryani' }),
  bi('Paneer Biryani Full', 270, { img: 'veg-biryani' }),
  biNv('Egg. Biryani Half', 120, { img: 'egg-biryani' }),
  biNv('Egg. Biryani Full', 170, { img: 'egg-biryani' }),
  biNv('Chicken Biryani Half', 140, { img: 'chicken-biryani' }),
  biNv('Chicken Biryani Full', 190, { img: 'chicken-biryani' }),
  make('biryani', 'Kerala Special', 'thalassery', false)('Thalassery Dum Biryani', 250, { chefSpecial: false, tags: ['Kerala Special'] }),
  make('biryani', 'Chicken Biriyani', 'thalassery', false)('Chicken Thalassery Biryani 1 kg.', 1600, {
    description: '1 kg Rice, 1 Kg Fry Chicken, Boil Egg 8 pcs, Raita, Achar, Papad',
  }),
  make('biryani', 'Chicken Biriyani', 'chicken-biryani', false)('Chicken Biryani 1 kg.', 1200, {
    description: '1 kg Rice, 1 Kg Boil Chicken, Raita, Achar',
  }),
]

// ------------------------------------------------------------------ CHICKEN SPECIALS
const cs = make('chicken', 'Chicken Starter', 'chicken-starter', false)
const sg = make('chicken', 'Chicken Semi Gravy', 'chicken-roast', false)
const cg = make('chicken', 'Chicken Gravy (New)', 'chicken-curry', false)
const chicken = [
  cs('CHICKEN KONDATTAM', 350),
  cs('DRY PEPPER CHICKEN', 250),
  cs('Chicken 65 BONLESS', 320, { description: 'Chicken marinated in original 65 masala and deepfried', img: 'chicken65' }),
  cs('Chicken 65 with bone', 250, { img: 'chicken65' }),
  cs('Chicken Porichathu', null, { options: [{ label: 'Half', price: 350, veg: false }, { label: 'Full', price: 700, veg: false }] }),
  sg('Chicken Roast ( with bone)', 200),
  sg('Chicken roast ( boneless)', 250, { description: 'Tender boneless pieces of chicken in onion, tomato thick and tangy gravy' }),
  sg('Chicken Chukka', 200, { description: 'Small pieces of Kerala style fried chicken tossed in tomato & fried onions' }),
  sg('Kerala special chicken sukka', 190),
  cg('Chicken Stew Boneless', 250, { img: 'stew-chicken', tags: ['New'] }),
  cg('Chickan Malabar', 270, { tags: ['New'] }),
  cg('Chicken Gheeroast', 400, { tags: ['New'] }),
  cg('Chicken Travancore(Chefs SPL)', 350, { img: 'chicken-roast', chefSpecial: true, tags: ['New'] }),
  cg('Chicken Mappas', 280, { tags: ['New'] }),
  cg('Chicken Chilly Bonless', 300, { img: 'chicken-chilly', tags: ['New'] }),
  cg('Chicken chettinad', 280, { tags: ['New'] }),
  cg('Chicken varutharachndu', 320, { tags: ['New'] }),
  cg('Kerala Chicken Curry (F)', 170, { tags: ['New'] }),
  cg('Kerala Chicken Curry (H)', 120, { tags: ['New'] }),
  cg('TTOK SPCL boneless Chicken Curry', 250, { chefSpecial: true, description: 'The taste of kerala', tags: ['New'] }),
  cg('Pepper Chicken gravy', 270, { tags: ['New'] }),
]

// ------------------------------------------------------------------ COMBOS
const cb = make('combos', 'Kerala Special Combos', 'combo', false)
const cbV = make('combos', 'Kerala Special Combos', 'combo', true)
const eg = make('combos', 'Kerala Egg Special', 'egg', false)
const combos = [
  cbV('Veg Kadla Curry + Poratha (2nos)', 140, { img: 'parotta' }),
  cb('Egg Masala + Paratha (2 Nos)', 140, { img: 'parotta' }),
  cb('Chicken Masala Paratha (2Nos)', 160, { img: 'parotta' }),
  cb('Fish Masala Paratha (2 Nos)', 160, { img: 'parotta' }),
  cb('Fish Curry (H) Rice (F)', 170, { img: 'fish-curry-rice' }),
  cb('Chicken Curry (H) Rice (F)', 170, { img: 'chicken-curry-rice' }),
  cb('Kappa Fish Curry (H)', 190, { img: 'kappa' }),
  cbV('Kerala (Red Rice Full)', 100, { img: 'red-rice' }),
  cbV('Kerala (Red Rice Half)', 60, { img: 'red-rice' }),
  cb('Chicken Kothu Parotta', 220, { img: 'kothu' }),
  cb('Egg Kothu Parotta', 200, { img: 'kothu' }),
  cb('Chicken Kizi Parotta', 300, { img: 'kizhi' }),
  cb('Kappa Biryani – Chicken', 220, { img: 'kappa', description: 'Tempered mashed tapioca prepared with fried pieces of chicken and coconut gravy' }),
  cbV('Kappa full', 100, { img: 'kappa', description: 'Boiled kappa tempered with mustard seeds, Red Chilly and Curry Leaves' }),
  eg('EGG MALABAR CURRY', 160, { img: 'egg-curry' }),
  eg('ANDA MAPPAS', 200, { img: 'egg-curry' }),
]

// ------------------------------------------------------------------ INDIAN CUISINE (11 AM - 11 PM)
const il = make('indian', 'Indian Lunch', 'indian-lunch', true)
const ic = make('indian', 'Indian Curries', 'indian-curry', true)
const ef = make('indian', 'Ande Ka Funda (Egg Special)', 'egg', false)
const indian = [
  il('Rice Plate / Veg Thali', 100, { img: 'veg-thali' }),
  il('Chapati 3PC Bhaji', 90, { img: 'chapati' }),
  il('Chapati', 10, { img: 'chapati' }),
  il('Malbari Paratha', 20, { img: 'parotta' }),
  il('Raita', 20, { img: 'raita' }),
  il('Extra Bhaji Plate', 30),
  il('Dal Rice', 90, { img: 'dal' }),
  il('Jeera Rice Full', 140, { img: 'rice' }),
  il('Basmati Rice Half', 80, { img: 'rice' }),
  il('Basmati Rice Full', 120, { img: 'rice' }),
  il('Staff Rice Half', 60, { img: 'rice' }),
  il('Staff Rice Full', 100, { img: 'rice' }),
  il('Red Rice Full', 100, { img: 'red-rice' }),
  il('Red Rice Half', 60, { img: 'red-rice' }),
  il('Veg. Pulav', 160, { img: 'pulav' }),
  il('Paneer Pulav', 230, { img: 'pulav' }),
  il('Dal khichdi', 140, { img: 'dal' }),
  ic('Chana Masala', 160, { img: 'chana' }),
  ic('Chole Masala', 160, { img: 'chana' }),
  ic('Bhendi Masala', 160),
  ic('Veg. Mix Bhaji', 140),
  ic('Paneer Masala', 180, { img: 'paneer' }),
  ic('Paneer Palak', 170, { img: 'paneer' }),
  ic('Paneer Matar', 170, { img: 'paneer' }),
  ic('Dal Tadka', 120, { img: 'dal' }),
  ic('Dal Fry', 120, { img: 'dal' }),
  ic('Dal', 80, { img: 'dal' }),
  ic('Paneer Bhurji', 160, { img: 'paneer' }),
  ef('Egg Half Fry (2 Pcs.)', 50),
  ef('Egg Bhurji (2 Pcs.)', 70),
  ef('Egg Boil (2 Pcs.)', 50),
  ef('Egg Omelette (2 Pcs.)', 60),
  ef('Egg Roast', 160, { description: '2 Nos boiled Eggs in Spicy Onion Tomato masala', img: 'egg-curry' }),
  ef('Egg Curry', 140, { img: 'egg-curry' }),
  ef('Mutta Porichathu', 80, { description: 'Omlete made with 2 Eggs, Onion, Green Chilli, curry leaves and grated coconut' }),
  ef('Egg Curry (H)', 80, { img: 'egg-curry' }),
]

// ------------------------------------------------------------------ CHINESE CUISINE
const cst = make('chinese', 'Starters', 'chinese-starter', false)
const sp = make('chinese', 'Chinese Delicacies Soups (Full)', 'soup', false)
const fr = make('chinese', 'Rice', 'fried-rice', false)
const nd = make('chinese', 'Noodles', 'noodles', false)
const starters = [
  ['Crispy', 200, 220, 220], ['Chilli Dry', 200, 220, 220], ['Chilli Gravy', 220, 240, 240],
  ['Manchurian Dry', 200, 220, 220], ['Manchurian Gravy', 220, 240, 240],
].map(([n, v, p, c]) => cst(n, null, { options: vpc(v, p, c), img: 'chinese-starter' }))
const lolly = [
  cst('Chicken Lollypop (Oil Fry 4pcs)', 160, { img: 'lollypop' }),
  cst('Chicken Lollypop (Oil Fry 6pcs)', 220, { img: 'lollypop' }),
  cst('Chicken Lollypop Masala Dry (6pcs)', 260, { img: 'lollypop' }),
  cst('Chicken Lollypop Masala Gravy (6pcs)', 260, { img: 'lollypop' }),
]
const soups = [
  ['Manchow Soup', 120, 100, 140], ['Clear Soup', 120, null, 140], ['Schezwan Soup', 120, 140, 140],
  ['Tomato Soup', 120, 110, 130], ['Garlic Hot Soup', 120, 140, 140], ['Noodles Soup', 120, 140, 150],
  ['Manchurain Soup', 150, 160, 160], ['Lung Fung Soup', 130, 160, 160],
].map(([n, v, p, c]) => sp(n, null, { options: vpc(v, p, c) }))
const rice = [
  ['Fried Rice Half', 100, 120, 100, 110], ['Fried Rice Full', 140, 170, 140, 150],
  ['Schezwan Fried Rice Half', 110, 120, 110, 120], ['Schezwan Fried Rice Full', 150, 180, 150, 160],
  ['Comb. Fried Rice Half', 110, 130, 110, 110], ['Comb. Fried Rice Full', 150, 180, 150, 160],
  ['Comb. Schez. Fried Rice Half', 120, 140, 120, 120], ['Comb. Schez. Fried Rice Full', 160, 190, 160, 160],
  ['Manchurian Fried Rice', 220, 240, null, 240],
  ['Triple Schez. Fried Rice Half', 150, 160, null, 160], ['Triple Schez. Fried Rice Full', 220, 220, null, 220],
  ['Chopper FriedRice', 240, 250, null, 250], ['Chilli Rice', 240, 250, null, 250],
  ['Ginger Rice', 150, 160, null, 160], ['Garlic Rice', 150, 160, null, 160],
].map(([n, v, p, e, c]) => fr(n, null, { options: vpec(v, p, e, c) }))
rice.push(fr('Prawns Friedrice', 315, { img: 'prawn-rice' }))
const noodles = [
  ['Hakka Noodles Half', 100, 120, 100, 110], ['Hakka Noodles Full', 140, 170, 120, 150],
  ['Schezwan Hakka Noodles Half', 110, 130, 90, 120], ['Schezwan Hakka Noodles Full', 150, 180, 130, 160],
  ['Comb. Hakka Noodles Half', 110, 130, 90, 110], ['Comb. Hakka Noodles Full', 150, 180, 130, 160],
  ['Comb. Hakka Schez Noodles Half', 120, 140, 120, 100], ['Comb. Hakka Schez Noodles Full', 160, 190, 160, 140],
  ['Manchurian Hakka Noodles', 240, 250, null, 250],
  ['Triple Schez Hakka Noodles Half', 150, 160, null, 160], ['Triple Schez. Hakka Noodles Full', 220, 220, null, 220],
  ['Chopper Hakka Noodles', 240, 250, null, 250], ['Chilli Hakka Noodles', 240, 250, null, 250],
  ['Ginger Hakka Noodles', 150, 150, null, 160], ['Garlic Hakka Noodles', 150, 150, null, 160],
].map(([n, v, p, e, c]) => nd(n, null, { options: vpec(v, p, e, c) }))

// ------------------------------------------------------------------ SEAFOOD (APS = price on request)
const sf = make('seafood', 'Seafood Preparations', 'seafood', false)
const seafood = [
  sf('Meen Curry Ayalya / Mathi', 200, { img: 'fish-curry', description: 'Prepared in tangy Coconut Gravy, medium spicy' }),
  sf('Meen Mulakittathu (Tuna / Bangda / Tarli)', 230, { img: 'fish-curry', description: 'Spicy & sour chilly & kokum gravy, a speciality of central Travancore' }),
  sf('Fish Masala - Neymeen / Aavoli /Ayala', null, { img: 'fish-masala', description: 'Tawa fried Surmai / Pomfret in masala made with Onion, Tomato, Green Chilli and Garam Masala' }),
  sf('Meen Pollichathu - Neymeen / Aavoli /Ayala', null, { img: 'pollichathu', description: "A speciality of Central Kerala - Tawa fried fish with chef's special masala, wrapped in Banana leaf and griddled on Tawa" }),
  sf('Neymeen /Aavoli Fry', null, { img: 'fish-fry', description: 'Surmai / Pomfret Tawa Fried' }),
  sf('Fish Fry - Ayala / Mathi / Nang', 200, { img: 'fish-fry' }),
  sf('Chemmeen Tawa Fry', null, { img: 'prawn', description: 'Prawns Tawa fried' }),
  sf('Chemmeen Roast', null, { img: 'prawn', description: 'Prawns in Onion, Tomato Tangy Thick Masala' }),
  sf('Chemmeen Masala', null, { img: 'prawn', description: 'Prawns Cooked in Onion tomato masala & Coconut' }),
  sf('Surmai Fish Fry', null, { img: 'fish-fry' }),
  sf('Surmai Fish Curry', null, { img: 'fish-curry' }),
  sf('Prowns Fry', null, { img: 'prawn' }),
  sf('Prowns Curry', null, { img: 'prawn' }),
  sf('Bombil fry', null, { img: 'fish-fry' }),
  sf('Bombil Curry', null, { img: 'fish-curry' }),
  sf('Crab Masala', null, { img: 'crab', description: 'Mud Crab with Onion, Tomato, spices and bit of roasted coconut' }),
  sf('Crab Roast', null, { img: 'crab', description: 'Mud Crab in onion, tomato thick and tangy gravy' }),
]

export const menuItems = [
  ...breakfast, ...teaSnacks, ...thali, ...vegSpecials, ...biryani, ...chicken, ...combos,
  ...indian, ...starters, ...lolly, ...soups, ...rice, ...noodles, ...seafood,
].map((item) => ({
  chefSpecial: false,
  bestseller: false,
  tags: [],
  description: '',
  available: true,
  ...item,
}))

// ids must be unique – the cart is keyed on them
const seen = new Set()
menuItems.forEach((it, i) => {
  if (seen.has(it.id)) it.id = `${it.id}-${i}`
  seen.add(it.id)
})

export const menuNotes = [
  'GST is extra on all items.',
  'Images shown are for representation purpose only.',
  'Orders once placed cannot be cancelled.',
  'Service time: 25-30 minutes (food prep time: 20-30 minutes).',
  'Packing charges apply for takeaways if required.',
  'We use sunflower & coconut oil mostly.',
  'No outside food/drinks & alcohol allowed.',
]
