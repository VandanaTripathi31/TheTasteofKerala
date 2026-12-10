import { Link } from 'react-router-dom'
import { MapPin, MessageCircle, Phone } from 'lucide-react'
import Logo from './Logo'
import { navLinks, restaurant } from '../data/restaurant'
import { whatsappUrl } from '../services/orderService'

export default function Footer() {
  return (
    <footer className="bg-forest-dark text-ivory/75">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
        <div>
          <Logo size={72} />
          <p className="mt-6 max-w-xs font-serif text-2xl text-ivory italic">{restaurant.tagline}</p>
          <p className="mt-3 max-w-xs text-sm">{restaurant.promise}.</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="eyebrow mb-5 font-sans! text-sm!">Explore</h2>
          <ul className="space-y-2.5 text-sm">
            {[...navLinks, { to: '/book-table', label: 'Book a Table' }].filter((l) => l.to !== '/').map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-gold">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="eyebrow mb-5 font-sans! text-sm!">Visit us</h2>
          <p className="flex gap-3 text-sm"><MapPin size={18} className="mt-0.5 shrink-0 text-gold" aria-hidden /> <span>{restaurant.address.lines.join(' ')}</span></p>
          <ul className="mt-5 space-y-1.5 text-sm">
            {restaurant.timings.map((t) => <li key={t.label}><span className="text-ivory">{t.label}</span><br />{t.hours}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow mb-5 font-sans! text-sm!">Call &amp; order</h2>
          <ul className="space-y-2 text-sm">
            {restaurant.phones.map((p) => (
              <li key={p.tel}><a href={`tel:${p.tel}`} className="flex items-center gap-3 hover:text-gold"><Phone size={16} className="text-gold" aria-hidden /> {p.display}</a></li>
            ))}
          </ul>
          <a href={whatsappUrl('Hello, I would like to know more about The Taste of Kerala.')} target="_blank" rel="noreferrer" className="btn btn-gold mt-6"><MessageCircle size={16} aria-hidden /> WhatsApp us</a>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} The Taste of Kerala, Mira Road. GST extra on all items.</p>
          <p>Images shown are for representation purpose only. <Link to="/credits" className="underline hover:text-gold">Photo credits</Link></p>
        </div>
      </div>
    </footer>
  )
}
