// Marketing content. Anything that is not from the printed menu is clearly labelled demo/sample.

export const whyChooseUs = [
  { title: 'Healthy & hygienic', text: 'Every plate is prepared with care. This is the promise printed on our menu: we serve healthy and hygienic food.' },
  { title: 'Kerala flavours, by the spoon', text: 'Coconut gravies, roasted spices, curry leaves and kokum: dishes from Malabar, Travancore and central Kerala.' },
  { title: 'Sunflower & coconut oil', text: 'We mostly cook in sunflower and coconut oil, the way a Kerala kitchen does.' },
  { title: 'Party orders & outdoor catering', text: 'From small gatherings to large functions, we undertake all kinds of party orders.' },
]

export const dishStories = [
  { key: 'sadya', title: 'Kerala Sadhya', text: 'Unlimited veg meal served with sambar, moru and papad.', to: '/menu?category=thali' },
  { key: 'appam', title: 'Appam & Stew', text: 'Lacy appam with a coconut-milk veg stew or egg masala.', to: '/menu?category=breakfast' },
  { key: 'biryani', title: 'Thalassery Dum Biryani', text: 'Our Kerala-special dum biryani, a house favourite on the menu.', to: '/menu?category=biryani' },
  { key: 'fish-curry', title: 'Meen Curry', text: 'Tangy coconut or kokum gravy, medium spicy.', to: '/menu?category=seafood' },
  { key: 'parotta', title: 'Kerala Parotta', text: 'Flaky layered parotta with masala, or as kothu parotta.', to: '/menu?category=combos' },
  { key: 'puttu', title: 'Puttu & Kadala', text: 'Steamed rice puttu with black chickpea curry.', to: '/menu?category=breakfast' },
]

// Dishes called out on the menu itself (Chefs SPL / Kerala special / New).
export const chefsSpecialIds = [
  'chicken-chicken-gravy-new-chicken-travancore-chefs-spl',
  'chicken-chicken-gravy-new-ttok-spcl-boneless-chicken-curry',
  'biryani-kerala-special-thalassery-dum-biryani',
]

export const experience = [
  { title: 'Banana-leaf meals', text: 'Podichoru and sadhya served the traditional way, on banana leaf.' },
  { title: 'Slow coconut gravies', text: 'Stews, mappas and roasts built on freshly ground coconut and whole spices.' },
  { title: 'Chai-time snacks', text: 'Ada, vada, pazham pori and Kerala tea between 5 PM and 7 PM.' },
]

export const gallerySections = [
  { id: 'signature', label: 'Signature dishes' },
  { id: 'kerala', label: 'Kerala cuisine' },
  { id: 'ambience', label: 'Ambience' },
  { id: 'cooking', label: 'Kitchen' },
]

// Demo reviews. NOT real guest feedback – shown with a visible "sample" label until genuine reviews are collected.
export const testimonials = [
  { id: 't1', quote: 'Sample testimonial: the appam and stew tasted just like home. Replace with a real guest review.', name: 'Sample guest', meta: 'Demo content' },
  { id: 't2', quote: 'Sample testimonial: generous sadhya and quick service. Replace with a real guest review.', name: 'Sample guest', meta: 'Demo content' },
  { id: 't3', quote: 'Sample testimonial: great biryani for a family dinner. Replace with a real guest review.', name: 'Sample guest', meta: 'Demo content' },
]

// Demo offers. NOT confirmed by the restaurant.
export const offers = [
  { id: 'o1', title: 'Weekend Payasam', tag: 'Demo offer', text: 'Sample promotion: a complimentary payasam cup with every sadhya on weekends.', terms: 'Demo content, not confirmed by the restaurant.', img: 'payasam', cta: { label: 'View sadhya', to: '/menu?category=thali' } },
  { id: 'o2', title: 'Family Biryani Pack', tag: 'Demo offer', text: 'Sample promotion: a special price on the 1 kg Chicken Biryani for family dinners.', terms: 'Demo content, not confirmed by the restaurant.', img: 'biryani', cta: { label: 'See biryani', to: '/menu?category=biryani' } },
  { id: 'o3', title: 'Tea-Time Combo', tag: 'Demo offer', text: 'Sample promotion: a snack and Kerala tea combo between 5 PM and 7 PM.', terms: 'Demo content, not confirmed by the restaurant.', img: 'snacks', cta: { label: 'Tea & snacks', to: '/menu?category=tea-snacks' } },
  { id: 'o4', title: 'Party Order Discount', tag: 'Demo offer', text: 'Sample promotion: enquire about special pricing for party orders and outdoor catering.', terms: 'Demo content, not confirmed by the restaurant.', img: 'sadya', cta: { label: 'Enquire', to: '/catering' } },
]

export const cateringOccasions = [
  { title: 'Family functions', text: 'Birthdays, housewarmings and get-togethers with Kerala-style spreads.' },
  { title: 'Wedding catering', text: 'Sadhya and festive menus planned around your guest list.' },
  { title: 'Corporate events', text: 'Meetings, office lunches and team celebrations.' },
  { title: 'Kerala food catering', text: 'Banana-leaf sadhya, biryani, curries and snacks delivered or served outdoors.' },
]

export const credits = [] // filled by data/credits.js once photos are chosen
