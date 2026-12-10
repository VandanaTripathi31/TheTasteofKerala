import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import SectionHeading from '../components/SectionHeading'
import Reveal, { ImageReveal } from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import TestimonialCard from '../components/TestimonialCard'
import NewsletterForm from '../components/NewsletterForm'
import FoodCard from '../components/FoodCard'
import DishModal from '../components/DishModal'
import { usePageMeta } from '../hooks/usePageMeta'
import { categories, menuItems } from '../data/menu'
import { chefsSpecialIds, dishStories, experience, testimonials, whyChooseUs } from '../data/content'
import { mapsDirectionsUrl, mapsEmbedUrl, restaurant } from '../data/restaurant'
import { whatsappUrl } from '../services/orderService'

const gridPhotos = [
  { key: 'appam', caption: 'Appam & stew', tall: true }, { key: 'fish-curry', caption: 'Meen curry' }, { key: 'dosa', caption: 'Masala dosa' },
  { key: 'parotta', caption: 'Kerala parotta' }, { key: 'biryani', caption: 'Thalassery biryani', tall: true }, { key: 'idli', caption: 'Idli & sambar' },
]

function TodaysSpecial() {
  // Driven only by facts on the printed menu: payasam on weekends, tea snacks 5-7 PM, otherwise the unlimited sadhya.
  const [now] = useState(() => new Date())
  const weekend = [0, 6].includes(now.getDay())
  const teaTime = now.getHours() >= 17 && now.getHours() < 19
  const spec = weekend
    ? { id: 'veg-specials-desert-payasam-saturday-sunday', eyebrow: 'Weekend special', note: 'Payasam is served on Saturday & Sunday.' }
    : teaTime
      ? { id: 'tea-snacks-kerala-special-tea-snacks-ada', eyebrow: 'Tea-time special', note: 'Kerala tea snacks are served 5 PM to 7 PM.' }
      : { id: 'thali-our-special-thali-kerala-sadhya', eyebrow: "Today's special", note: 'Unlimited veg sadhya with sambar, moru and papad.' }
  const item = menuItems.find((i) => i.id === spec.id)
  if (!item) return null
  return (
    <section className="bg-cream py-20 md:py-24" aria-labelledby="today-h">
      <div className="container-x grid items-center gap-10 md:grid-cols-2">
        <ImageReveal className="aspect-[5/4]"><SmartImage name={item.img} alt={item.name} className="h-full w-full" /></ImageReveal>
        <Reveal>
          <p className="eyebrow mb-3">{spec.eyebrow}</p>
          <h2 id="today-h" className="text-5xl text-forest">{item.name}</h2>
          <p className="mt-4 text-lg text-charcoal/70">{spec.note}</p>
          <p className="mt-6 font-serif text-4xl text-forest">&#8377;{item.price}</p>
          <Link to="/menu" className="btn btn-forest mt-8">Order Now <ArrowRight size={15} aria-hidden /></Link>
        </Reveal>
      </div>
    </section>
  )
}

export default function HomePage() {
  usePageMeta('Authentic Kerala Restaurant in Mira Road', 'The Taste of Kerala, Mira Road East: authentic Kerala sadhya, appam, parotta, Thalassery biryani, seafood and more. View the menu, order on WhatsApp or book a table.')
  const [dish, setDish] = useState(null)
  const chefs = chefsSpecialIds.map((id) => menuItems.find((i) => i.id === id)).filter(Boolean)
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      <HeroSection />

      {/* 4. Introduction */}
      <section id="intro" className="py-24 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <SectionHeading as="h2" eyebrow="Welcome" title="A taste that takes you home" />
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg text-charcoal/75">At The Taste of Kerala we cook the way Kerala kitchens do: coconut, curry leaves, black pepper and slow-roasted spices, with sunflower and coconut oil. From an all-day breakfast of puttu and appam to banana-leaf sadhya and Thalassery dum biryani, every plate is meant to feel like home.</p>
              <p className="mt-4 max-w-xl text-charcoal/65">{restaurant.motto}.</p>
              <div className="mt-8 flex flex-wrap gap-3"><Link to="/about" className="btn btn-outline-dark">Our story</Link><Link to="/menu" className="btn btn-forest">View menu</Link></div>
            </Reveal>
          </div>
          <div className="relative grid grid-cols-5 gap-4">
            <ImageReveal className="col-span-3 aspect-[3/4]"><SmartImage name="sadya-feast" alt="Kerala sadhya feast on a banana leaf" className="h-full w-full" /></ImageReveal>
            <ImageReveal className="col-span-2 mt-16 aspect-[3/5]"><SmartImage name="spices" alt="Kerala spices" className="h-full w-full" /></ImageReveal>
          </div>
        </div>
      </section>

      {/* 5. Signature dishes */}
      <section className="bg-forest-dark py-24 text-ivory md:py-28">
        <div className="container-x">
          <SectionHeading light eyebrow="Signature dishes" title="From the heart of Kerala" text="Six dishes that define a Kerala table, all on our menu." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {dishStories.map((d, i) => (
              <Reveal key={d.key} delay={(i % 3) * 0.08}>
                <Link to={d.to} className="group relative block aspect-[4/5] overflow-hidden">
                  <SmartImage name={d.key} alt={d.title} className="h-full w-full transition duration-[1200ms] group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/20 to-transparent" aria-hidden />
                  <span className="absolute inset-x-0 bottom-0 p-6">
                    <span className="block font-serif text-3xl">{d.title}</span>
                    <span className="mt-1 block text-sm text-ivory/75">{d.text}</span>
                    <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold tracking-widest text-gold uppercase">View on menu <ArrowRight size={13} aria-hidden /></span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why choose us */}
      <section className="py-24 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading eyebrow="Why choose us" title="Honest food, cooked the Kerala way" />
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {whyChooseUs.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.07} className="border-t border-gold/60 pt-5">
                <dt className="font-serif text-2xl text-forest">{w.title}</dt>
                <dd className="mt-2 text-sm text-charcoal/70">{w.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* 7. Authentic experience */}
      <section className="relative overflow-hidden py-28 text-ivory md:py-40">
        <SmartImage name="hero-sadhya" alt="" aria-hidden className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-forest-dark/80" aria-hidden />
        <div className="container-x relative">
          <SectionHeading light eyebrow="The Kerala food experience" title="Eat the way Kerala eats" text="Banana leaf, steel thali, a spoonful of coconut gravy and a plate that keeps coming back full." />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {experience.map((e, i) => (
              <Reveal key={e.title} delay={i * 0.1} className="border-l border-gold/70 pl-5">
                <h3 className="font-serif text-2xl">{e.title}</h3><p className="mt-2 text-sm text-ivory/75">{e.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Categories */}
      <section className="py-24 md:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Explore the menu" title="Something for every craving" />
            <Link to="/menu" className="btn btn-outline-dark">Full menu</Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {categories.map((c, i) => (
              <Reveal key={c.id} delay={(i % 5) * 0.05}>
                <Link to={`/menu?category=${c.id}`} className="group relative block aspect-square overflow-hidden">
                  <SmartImage name={c.img} alt={c.name} className="h-full w-full transition duration-700 group-hover:scale-110" />
                  <span className="absolute inset-0 bg-forest-dark/55 transition group-hover:bg-forest-dark/35" aria-hidden />
                  <span className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center text-ivory">
                    <span className="font-serif text-2xl leading-tight">{c.name}</span>
                    <span className="mt-1 text-[0.65rem] tracking-widest text-gold uppercase">{menuItems.filter((m) => m.category === c.id).length} dishes</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Chef's specials */}
      <section className="bg-cream py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Chef's specials" title="Marked special on our menu" text="Dishes our menu calls out as Chef's SPL or Kerala Special." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {chefs.map((it) => <FoodCard key={it.id} item={{ ...it, chefSpecial: true }} onOpen={setDish} />)}
          </div>
        </div>
      </section>

      {/* 10. Today's special */}
      <TodaysSpecial />

      {/* 11. Ambience / Kerala dining experience */}
      <section className="py-24 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Kerala dining experience" title="Backwaters on a plate" text="The coconut palms, houseboats and temple arches on our logo are a promise: warm Kerala hospitality at every table." />
          <div className="mt-12 grid auto-rows-[220px] gap-4 md:grid-cols-4 md:auto-rows-[260px]">
            <ImageReveal className="md:col-span-2 md:row-span-2"><SmartImage name="backwaters" alt="Kerala backwaters" className="h-full w-full" /></ImageReveal>
            <ImageReveal><SmartImage name="thali" alt="South Indian thali" className="h-full w-full" /></ImageReveal>
            <ImageReveal><SmartImage name="tea" alt="Kerala-style tea" className="h-full w-full" /></ImageReveal>
            <ImageReveal className="md:col-span-2"><SmartImage name="spices" alt="Spices of Kerala" className="h-full w-full" /></ImageReveal>
          </div>
        </div>
      </section>

      {/* 12. Testimonials */}
      <section className="bg-forest py-24 md:py-28">
        <div className="container-x">
          <SectionHeading light eyebrow="Guest love" title="What guests say" text="Sample feedback shown as a layout preview. Real guest reviews will replace these." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">{testimonials.map((t, i) => <Reveal key={t.id} delay={i * 0.08}><TestimonialCard t={t} /></Reveal>)}</div>
        </div>
      </section>

      {/* 13. Food gallery */}
      <section className="py-24 md:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="From our kitchen" title="A feast for the eyes" />
            <Link to="/gallery" className="btn btn-outline-dark">Open gallery</Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {gridPhotos.map((p, i) => (
              <Reveal key={p.key} delay={i * 0.05}>
                <Link to="/gallery" className="group relative block aspect-square overflow-hidden" aria-label={p.caption}>
                  <SmartImage name={p.key} alt={p.caption} className="h-full w-full transition duration-700 group-hover:scale-110" />
                  <span className="absolute inset-0 flex items-end bg-forest-dark/0 p-3 text-sm font-semibold text-ivory opacity-0 transition group-hover:bg-forest-dark/55 group-hover:opacity-100">{p.caption}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Catering */}
      <section className="relative overflow-hidden bg-forest-dark py-24 text-ivory md:py-28" aria-labelledby="cat2-h">
        <div className="container-x grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow mb-3">Party orders &amp; catering</p>
            <h2 id="cat2-h" className="text-5xl">Bring Kerala to your celebration</h2>
            <p className="mt-5 max-w-lg text-ivory/75">{restaurant.catering} Sadhya, biryani, curries and tea-time snacks for family functions, weddings and corporate events.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Link to="/catering" className="btn btn-gold">Catering enquiry</Link><a href={whatsappUrl('Hello, I would like to enquire about catering.')} target="_blank" rel="noreferrer" className="btn btn-outline-light"><MessageCircle size={16} aria-hidden /> WhatsApp</a></div>
          </Reveal>
          <ImageReveal className="aspect-[4/3]"><SmartImage name="sadya" alt="Kerala sadhya spread for catering" className="h-full w-full" /></ImageReveal>
        </div>
      </section>

      {/* 15 + 16. Hours, location & contact */}
      <section className="py-24 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Visit us" title="Find us in Mira Road" />
            <Reveal delay={0.1} className="mt-8 space-y-8">
              <div>
                <h3 className="flex items-center gap-2 font-serif text-2xl text-forest"><Clock size={18} className="text-gold" aria-hidden /> Service timings</h3>
                <ul className="mt-3 divide-y divide-forest/10 border-y border-forest/10 text-sm">
                  {restaurant.timings.map((t) => <li key={t.label} className="flex justify-between gap-4 py-3"><span>{t.label}</span><span className="font-semibold">{t.hours}</span></li>)}
                </ul>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-serif text-2xl text-forest"><MapPin size={18} className="text-gold" aria-hidden /> Address</h3>
                <address className="mt-2 text-charcoal/75 not-italic">{restaurant.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
                <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">{restaurant.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-2 hover:text-gold"><Phone size={14} className="text-gold" aria-hidden />{p.display}</a>)}</p>
              </div>
              <a href={mapsDirectionsUrl} target="_blank" rel="noreferrer" className="btn btn-forest">Get directions</a>
            </Reveal>
          </div>
          <div className="min-h-[360px] overflow-hidden border border-forest/10">
            <iframe title="Map showing The Taste of Kerala, Mira Road East" src={mapsEmbedUrl} className="h-full min-h-[420px] w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      {/* 17. Newsletter */}
      <section className="bg-forest py-20 text-ivory" aria-labelledby="nl-h">
        <div className="container-x flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-md"><p className="eyebrow mb-3">Offers &amp; news</p><h2 id="nl-h" className="text-4xl">Be first to hear about our offers</h2></div>
          <NewsletterForm />
        </div>
      </section>

      <DishModal item={dish} onClose={() => setDish(null)} onSelect={setDish} />
    </>
  )
}
