import PageHero from './PageHero'
import { photoCredits } from '../data/credits'
import { usePageMeta } from '../hooks/usePageMeta'

export default function CreditsPage() {
  usePageMeta('Photo Credits', 'Attribution for the Creative Commons photographs used on The Taste of Kerala website.')
  return (
    <>
      <PageHero eyebrow="Credits" title="Photo credits" text="Representative food photography from Wikimedia Commons, used under the licences below. These are not photographs of the restaurant's own dishes." />
      <section className="py-16">
        <ul className="container-x grid gap-3 text-sm md:grid-cols-2">
          {photoCredits.map((c) => (
            <li key={c.name} className="border border-forest/10 bg-white p-4">
              <a href={c.page} target="_blank" rel="noreferrer" className="font-semibold text-forest underline">{c.title}</a>
              <p className="mt-1 text-charcoal/70">{c.author} &middot; {c.license}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
