export const galleryFilters = [
  { id: 'all', label: 'All' }, { id: 'signature', label: 'Signature dishes' }, { id: 'kerala', label: 'Kerala cuisine' },
  { id: 'dining', label: 'Dining experience' }, { id: 'seafood', label: 'Seafood' },
]
// key => photo registry name (data/images.js)
export const gallery = [
  { key: 'sadya', caption: 'Kerala sadhya', group: 'signature', tall: false },
  { key: 'biryani', caption: 'Thalassery biryani', group: 'signature', tall: false },
  { key: 'appam', caption: 'Appam & stew', group: 'signature', tall: true },
  { key: 'parotta', caption: 'Kerala parotta & chicken roast', group: 'signature', tall: false },
  { key: 'puttu', caption: 'Puttu & kadala curry', group: 'kerala', tall: false },
  { key: 'idiyappam', caption: 'Idiyappam with egg curry', group: 'kerala', tall: false },
  { key: 'dosa', caption: 'Masala dosa', group: 'kerala', tall: false },
  { key: 'idli', caption: 'Idli & sambar', group: 'kerala', tall: true },
  { key: 'vada', caption: 'Uzhunnu vada', group: 'kerala', tall: false },
  { key: 'thali', caption: 'South Indian thali', group: 'dining', tall: false },
  { key: 'sadya-feast', caption: 'A sadhya feast', group: 'dining', tall: false },
  { key: 'tea', caption: 'Kerala-style tea', group: 'dining', tall: true },
  { key: 'spices', caption: 'Spices of Kerala', group: 'dining', tall: false },
  { key: 'fish-curry', caption: 'Meen curry', group: 'seafood', tall: false },
  { key: 'fish-fry', caption: 'Kerala fish fry', group: 'seafood', tall: false },
  { key: 'prawn', caption: 'Prawn masala', group: 'seafood', tall: true },
  { key: 'crab', caption: 'Crab masala', group: 'seafood', tall: false },
]
