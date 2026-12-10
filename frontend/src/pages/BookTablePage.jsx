import PageHero from './PageHero'
import BookingForm from '../components/BookingForm'
import SmartImage from '../components/SmartImage'
import { usePageMeta } from '../hooks/usePageMeta'
import { restaurant } from '../data/restaurant'

export default function BookTablePage() {
  usePageMeta('Book a Table', 'Request a table at The Taste of Kerala, Mira Road East. Submit your booking request online; the restaurant will confirm.')
  return (
    <>
      <PageHero eyebrow="Reservations" title="Book a table" text="Request a table and we will get back to you to confirm." image="thali" />
      <section className="py-20">
        <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-8 border-l-2 border-gold bg-cream p-4 text-sm text-charcoal/80"><strong>Please note:</strong> this form sends a booking <em>request</em>. Your table is not reserved until the restaurant confirms it.</p>
            <BookingForm />
          </div>
          <aside className="space-y-6">
            <div className="aspect-[4/3] overflow-hidden"><SmartImage name="sadya-feast" alt="A Kerala sadhya feast" className="h-full w-full" /></div>
            <div className="bg-forest-dark p-7 text-ivory">
              <h2 className="text-3xl">Prefer to call?</h2>
              <ul className="mt-4 space-y-1">{restaurant.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`} className="hover:text-gold">{p.display}</a></li>)}</ul>
              <ul className="mt-5 space-y-1 border-t border-ivory/15 pt-4 text-sm text-ivory/75">{restaurant.timings.map((t) => <li key={t.label}>{t.label}: {t.hours}</li>)}</ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
