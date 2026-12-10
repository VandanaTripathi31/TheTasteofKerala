import { Link } from 'react-router-dom'
import SmartImage from './SmartImage'
import { ArrowRight } from 'lucide-react'

export default function OfferCard({ offer }) {
  return (
    <article className="group grid overflow-hidden border border-forest/10 bg-white md:grid-cols-[0.9fr_1.1fr]">
      <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto">
        <SmartImage name={offer.img} alt={offer.title} className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
        <span className="absolute top-3 left-3 bg-gold px-2.5 py-1 text-[0.65rem] font-bold tracking-widest uppercase text-forest-dark">{offer.tag}</span>
      </div>
      <div className="flex flex-col p-7">
        <h3 className="text-3xl text-forest">{offer.title}</h3>
        <p className="mt-3 text-charcoal/70">{offer.text}</p>
        <p className="mt-4 text-xs text-charcoal/50">{offer.terms}</p>
        <Link to={offer.cta.to} className="mt-auto inline-flex items-center gap-2 pt-6 text-xs font-bold tracking-widest uppercase text-forest hover:text-gold">{offer.cta.label} <ArrowRight size={14} aria-hidden /></Link>
      </div>
    </article>
  )
}
