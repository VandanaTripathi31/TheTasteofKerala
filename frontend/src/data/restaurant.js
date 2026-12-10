// All facts below come from the restaurant's printed menu folder (Oct 2025).
export const restaurant = {
  name: 'The Taste of Kerala',
  short: 'TTOK',
  location: 'Mira Road',
  tagline: 'A Taste That Takes You Home',
  motto: 'Raising the bar on taste where appetite meets satisfaction',
  strap: 'The perfect blend of spices in South Indian food',
  promise: 'We Serve Healthy & Hygienic Food',
  phones: [
    { display: '+91 85910 47806', tel: '+918591047806' },
    { display: '+91 98205 85386', tel: '+919820585386' },
    { display: '+91 93242 41747', tel: '+919324241747' },
  ],
  // The menu does not say which number is on WhatsApp – the first listed number is used.
  // Change this one value if the owner prefers another number (digits only, with country code).
  whatsapp: '918591047806',
  address: {
    lines: ['Shop No. 01, Woodland A Building CHS Ltd,', 'Sheetal Nagar, Mira Road East,', 'Thane 401107'],
    oneLine: 'Shop No. 01, Woodland A Building CHS Ltd, Sheetal Nagar, Mira Road East, Thane 401107',
  },
  // Service windows printed on the menu pages.
  timings: [
    { label: 'All-day breakfast', hours: '9:00 AM – 11:00 PM' },
    { label: 'Lunch, curries & biriyani', hours: '11:00 AM – 11:00 PM' },
    { label: 'Tea & snacks', hours: '5:00 PM – 7:00 PM' },
  ],
  notes: [
    'Service time: 25–30 minutes (food prep time: 20–30 minutes).',
    'Orders once placed cannot be cancelled.',
    'Packing charges apply for takeaways if required.',
    'We use sunflower & coconut oil mostly.',
    'No outside food/drinks & alcohol allowed.',
    'GST is extra on all items.',
  ],
  catering: 'We undertake all kinds of party orders & outdoor catering.',
}

export const mapsQuery = encodeURIComponent(`The Taste of Kerala, ${restaurant.address.oneLine}`)
export const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/offers', label: 'Offers' },
  { to: '/catering', label: 'Catering' },
  { to: '/contact', label: 'Contact' },
]
