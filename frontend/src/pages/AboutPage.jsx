import { Link } from 'react-router-dom'
import PageHero from './PageHero'
import SectionHeading from '../components/SectionHeading'
import Reveal, { ImageReveal } from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import { usePageMeta } from '../hooks/usePageMeta'
import { restaurant } from '../data/restaurant'

const pillars = [
  { title: 'Fresh, honest ingredients', text: 'Coconut, curry leaves, black pepper, kokum and whole spices are the backbone of Kerala cooking, and of our kitchen.' },
  { title: 'Traditional methods', text: 'Slow-cooked gravies, tawa-fried fish, banana-leaf wrapped podichoru and steamed puttu, made the way they are in Kerala homes.' },
  { title: 'Healthy & hygienic', text: `${restaurant.promise}. We mostly cook in sunflower and coconut oil.` },
]

export default function AboutPage() {
  usePageMeta('About Us', 'The story, food philosophy and Kerala cooking traditions behind The Taste of Kerala, Mira Road East.')
  return (
    <>
      <PageHero eyebrow="About us" title="The Taste of Kerala" text={`${restaurant.strap}.`} image="hero-sadhya" />

      <section className="py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <ImageReveal className="aspect-[4/5]"><SmartImage name="sadya" alt="Kerala sadhya" className="h-full w-full" /></ImageReveal>
          <div>
            <SectionHeading eyebrow="Our story" title="A taste that takes you home" />
            <Reveal delay={0.1} className="mt-6 space-y-4 text-lg text-charcoal/75">
              <p>The Taste of Kerala is a Kerala restaurant in Sheetal Nagar, Mira Road East, serving the food of God&rsquo;s Own Country to Mira Road and beyond. Our menu runs from an all-day Kerala breakfast to banana-leaf meals, Thalassery dum biryani, seafood and tea-time snacks.</p>
              <p>Our motto says it simply: <em>{restaurant.motto.toLowerCase()}</em>.</p>
              <p className="text-base text-charcoal/55">Founding history, ownership and chef details will be added here once the restaurant shares them.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-cream py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Kerala food culture" title="Rice, coconut and a lot of love" text="Kerala's table is built around rice, coconut, fish, and spices that travelled across the Malabar coast for centuries. A sadhya is served on a banana leaf and eaten with the hand; appam and stew are Sunday-morning classics; parotta and curry end a long day." align="center" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[['appam', 'Appam & stew'], ['puttu', 'Puttu & kadala'], ['fish-curry', 'Meen curry']].map(([k, c], i) => (
              <Reveal key={k} delay={i * 0.08}><div className="relative aspect-[4/5] overflow-hidden"><SmartImage name={k} alt={c} className="h-full w-full" /><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-dark/85 to-transparent p-5 pt-16 font-serif text-2xl text-ivory">{c}</span></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Our culinary philosophy" title="Cook simply, season boldly" />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {pillars.map((p, i) => <Reveal key={p.title} delay={i * 0.08} className="border-t-2 border-gold pt-5"><h3 className="text-3xl text-forest">{p.title}</h3><p className="mt-3 text-charcoal/70">{p.text}</p></Reveal>)}
          </div>
        </div>
      </section>

      <section className="bg-forest-dark py-24 text-ivory">
        <div className="container-x grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">Meet the kitchen</p>
            <h2 className="text-5xl">Our chefs</h2>
            <p className="mt-5 text-ivory/75">Our kitchen team will be introduced here. Chef names and profiles will be added once the restaurant confirms them.</p>
            <Link to="/contact" className="btn btn-gold mt-8">Talk to us</Link>
          </div>
          <ImageReveal className="aspect-[4/3]"><SmartImage name="thali" alt="A Kerala thali, served" className="h-full w-full" /></ImageReveal>
        </div>
      </section>

      <section className="py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Atmosphere" title="Warm, relaxed, family-friendly" text="We keep things simple and welcoming: a place to enjoy a quiet breakfast, a family lunch or an evening of Kerala snacks and tea." />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {['backwaters', 'palms', 'tea'].map((k) => <ImageReveal key={k} className="aspect-[4/3]"><SmartImage name={k} alt="Kerala atmosphere" className="h-full w-full" /></ImageReveal>)}
          </div>
        </div>
      </section>
    </>
  )
}
