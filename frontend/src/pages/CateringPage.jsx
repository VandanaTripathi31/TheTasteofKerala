import PageHero from './PageHero'
import CateringForm from '../components/CateringForm'
import SectionHeading from '../components/SectionHeading'
import Reveal, { ImageReveal } from '../components/Reveal'
import SmartImage from '../components/SmartImage'
import { usePageMeta } from '../hooks/usePageMeta'
import { cateringOccasions } from '../data/content'
import { restaurant } from '../data/restaurant'

export default function CateringPage() {
  usePageMeta('Catering & Party Orders', 'Kerala food catering and party orders in Mira Road: weddings, family functions and corporate events from The Taste of Kerala.')
  return (
    <>
      <PageHero eyebrow="Catering" title="Party orders & outdoor catering" text={restaurant.catering} image="sadya" />
      <section className="py-24">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Kerala on your table" title="Food for every occasion" text="From a banana-leaf sadhya to Thalassery biryani and tea-time snacks, tell us your guest count and we will plan the menu with you." />
          </div>
          <ImageReveal className="aspect-[4/3]"><SmartImage name="sadya-feast" alt="Kerala feast served on banana leaves" className="h-full w-full" /></ImageReveal>
        </div>
        <div className="container-x mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {cateringOccasions.map((o, i) => <Reveal key={o.title} delay={i * 0.06} className="border-t-2 border-gold pt-5"><h3 className="text-2xl text-forest">{o.title}</h3><p className="mt-2 text-sm text-charcoal/70">{o.text}</p></Reveal>)}
        </div>
      </section>
      <section className="bg-cream py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Catering gallery" title="A spread worth gathering around" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {['sadya', 'biryani', 'parotta', 'thali'].map((k) => <ImageReveal key={k} className="aspect-square"><SmartImage name={k} alt="Kerala catering dish" className="h-full w-full" /></ImageReveal>)}
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div><SectionHeading eyebrow="Enquire" title="Tell us about your event" text="Share the date, guest count and any menu ideas. This is an enquiry, not a booking; the restaurant will reply with a quote." /></div>
          <CateringForm />
        </div>
      </section>
    </>
  )
}
