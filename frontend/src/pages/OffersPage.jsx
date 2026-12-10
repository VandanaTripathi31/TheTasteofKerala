import { useEffect, useState } from 'react'
import PageHero from './PageHero'
import OfferCard from '../components/OfferCard'
import LoadingState from '../components/LoadingState'
import { getOffers } from '../services/contentService'
import { usePageMeta } from '../hooks/usePageMeta'

export default function OffersPage() {
  usePageMeta('Offers', 'Offers and promotions at The Taste of Kerala, Mira Road. Sample offers shown until the restaurant confirms its actual promotions.')
  const [offers, setOffers] = useState(null)
  useEffect(() => { getOffers().then(setOffers) }, [])
  return (
    <>
      <PageHero eyebrow="Offers" title="Offers & promotions" image="payasam" />
      <section className="py-16">
        <div className="container-x">
          <p role="note" className="mb-10 border-l-2 border-gold bg-cream p-4 text-sm text-charcoal/80"><strong>Demo content:</strong> the offers below are sample promotions to show the layout. They are not confirmed by the restaurant and are not currently available.</p>
          {offers ? <div className="grid gap-6 lg:grid-cols-2">{offers.map((o) => <OfferCard key={o.id} offer={o} />)}</div> : <LoadingState />}
        </div>
      </section>
    </>
  )
}
