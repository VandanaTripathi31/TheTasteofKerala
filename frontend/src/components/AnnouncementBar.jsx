import { Clock, MapPin, Phone } from 'lucide-react'
import { restaurant } from '../data/restaurant'

export default function AnnouncementBar() {
  return (
    <div className="bg-forest-dark text-ivory/85">
      <div className="container-x flex flex-wrap items-center justify-center gap-x-8 gap-y-1 py-2 text-[0.72rem] tracking-wide md:justify-between">
        <p className="flex items-center gap-2"><Clock size={13} className="text-gold" aria-hidden /> Breakfast from 9 AM &middot; Open till 11 PM</p>
        <p className="hidden items-center gap-2 lg:flex"><MapPin size={13} className="text-gold" aria-hidden /> Sheetal Nagar, Mira Road East</p>
        <a href={`tel:${restaurant.phones[0].tel}`} className="flex items-center gap-2 hover:text-gold">
          <Phone size={13} className="text-gold" aria-hidden /> {restaurant.phones[0].display}
        </a>
      </div>
    </div>
  )
}
