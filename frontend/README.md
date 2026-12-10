# The Taste of Kerala - Frontend

React 19 + Vite + Tailwind CSS 4 + React Router + Framer Motion + Lucide.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
```

## Structure
- `src/data/` - menu (transcribed from the printed menu), restaurant info, offers, gallery, photo registry and credits
- `src/services/` - async service layer; swap the bodies for REST calls when the Express/MongoDB backend exists
- `src/context/CartContext.jsx` - cart (localStorage), order type, customer details
- `src/components/`, `src/pages/`, `src/layouts/` - UI

## Content rules
- Menu names and prices are exactly as printed; `APS` items show **Ask for Price**.
- WhatsApp number: `src/data/restaurant.js` (`whatsapp`). The menu lists three phone numbers without saying which is on WhatsApp; the first is used.
- Offers and testimonials are **demo content** and labelled as such.
- Photos are representative Creative Commons images from Wikimedia Commons (`src/assets/photos`); attribution is on `/credits`. Replace any file with the restaurant's own photo using the same filename.
