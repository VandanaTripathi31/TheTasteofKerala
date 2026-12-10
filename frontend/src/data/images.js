// Photo registry. Real files live in src/assets/photos/<name>.jpg (+ <name>-sm.jpg).
// Menu items reference semantic keys; ALIAS maps many dish keys onto the photos we hold,
// so adding a better photo later only means dropping in a file with the right name.
import logoGreen from '../assets/logo/logo-green-gold.jpg'

const files = import.meta.glob('../assets/photos/*.jpg', { eager: true, import: 'default' })
const byName = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.jpg', ''), url]),
)

const ALIAS = {
  breakfast: 'puttu', 'thali-fish': 'thali', 'thali-chicken': 'thali', podichoru: 'thali', veg: 'sadya',
  vegcurry: 'kadala', papad: 'sadya', sambar: 'sadya', 'veg-biryani': 'biryani', 'egg-biryani': 'biryani',
  'chicken-biryani': 'biryani', thalassery: 'biryani', chicken: 'chicken-curry', 'chicken-starter': 'chicken-fry',
  'chicken-roast': 'parotta', chicken65: 'chicken-fry', 'stew-chicken': 'appam', stew: 'appam', 'chicken-chilly': 'chicken-fry',
  combo: 'parotta', 'fish-curry-rice': 'fish-curry', 'chicken-curry-rice': 'chicken-curry', 'red-rice': 'rice',
  kothu: 'parotta', kizhi: 'parotta', egg: 'egg-curry', indian: 'dal', 'indian-lunch': 'thali', 'indian-curry': 'paneer',
  'veg-thali': 'thali', chapati: 'parotta', raita: 'dal', pulav: 'biryani', chana: 'kadala', chinese: 'fried-rice',
  'chinese-starter': 'chicken-fry', soup: 'noodles', hero: 'hero-sadhya', lollypop: 'chicken-fry', 'prawn-rice': 'fried-rice',
  seafood: 'fish-curry', 'fish-masala': 'fish-curry', pollichathu: 'fish-fry',
  utappa: 'dosa', 'tea-snacks': 'snacks',
}

// Resolve a semantic key to the name of a photo we actually hold (or null)
export const photoName = (key) => [key, ALIAS[key], ALIAS[ALIAS[key]]].find((k) => k && byName[k]) || null
export const photo = (key) => byName[photoName(key)] || null
export const hasPhoto = (key) => Boolean(photo(key))
export const fallbackImage = logoGreen
