import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import PageHero from './PageHero'
import ContactForm from '../components/ContactForm'
import Reveal from '../components/Reveal'
import { usePageMeta } from '../hooks/usePageMeta'
import { mapsDirectionsUrl, mapsEmbedUrl, restaurant } from '../data/restaurant'
import { whatsappUrl } from '../services/orderService'

export default function ContactPage() {
  usePageMeta('Contact', 'Address, phone numbers, WhatsApp and directions for The Taste of Kerala, Sheetal Nagar, Mira Road East.')
  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch" text="Call, message on WhatsApp or drop in. We are in Sheetal Nagar, Mira Road East." image="spices" />
      <section className="py-20">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-9">
            <Reveal>
              <h2 className="flex items-center gap-2 text-3xl text-forest"><MapPin className="text-gold" size={22} aria-hidden /> Address</h2>
              <address className="mt-3 text-lg text-charcoal/75 not-italic">{restaurant.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
              <a href={mapsDirectionsUrl} target="_blank" rel="noreferrer" className="btn btn-forest mt-5">Get directions</a>
            </Reveal>
            <Reveal>
              <h2 className="flex items-center gap-2 text-3xl text-forest"><Phone className="text-gold" size={22} aria-hidden /> Call us</h2>
              <ul className="mt-3 space-y-1 text-lg">{restaurant.phones.map((p) => <li key={p.tel}><a className="hover:text-gold" href={`tel:${p.tel}`}>{p.display}</a></li>)}</ul>
              <a href={whatsappUrl('Hello, I would like to enquire about The Taste of Kerala.')} target="_blank" rel="noreferrer" className="btn btn-outline-dark mt-5"><MessageCircle size={16} aria-hidden /> WhatsApp us</a>
            </Reveal>
            <Reveal>
              <h2 className="flex items-center gap-2 text-3xl text-forest"><Clock className="text-gold" size={22} aria-hidden /> Service timings</h2>
              <ul className="mt-3 divide-y divide-forest/10 border-y border-forest/10">{restaurant.timings.map((t) => <li key={t.label} className="flex justify-between gap-4 py-3"><span>{t.label}</span><span className="font-semibold">{t.hours}</span></li>)}</ul>
              <p className="mt-3 text-sm text-charcoal/55">Timings are as printed on our menu folder.</p>
            </Reveal>
          </div>
          <Reveal>
            <h2 className="mb-6 text-3xl text-forest">Send an enquiry</h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>
      <section aria-label="Map" className="h-[420px] border-t border-forest/10">
        <iframe title="Map showing The Taste of Kerala, Mira Road East" src={mapsEmbedUrl} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  )
}
