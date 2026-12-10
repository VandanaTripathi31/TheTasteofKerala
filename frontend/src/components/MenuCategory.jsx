import FoodCard, { CompactRow } from './FoodCard'
import { photoName } from '../data/images'

// One category block: groups items by their printed section heading.
export default function MenuCategory({ category, items, onOpen }) {
  const sections = items.reduce((acc, it) => { (acc[it.section] ||= []).push(it); return acc }, {})
  return (
    <section id={category.id} aria-labelledby={`h-${category.id}`} className="scroll-mt-40 py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-2 border-b border-forest/15 pb-4">
        <div>
          <p className="eyebrow mb-2">{category.tagline}</p>
          <h2 id={`h-${category.id}`} className="text-4xl text-forest">{category.name}</h2>
        </div>
        {category.timing && <p className="text-sm font-semibold text-forest/70">Served {category.timing}</p>}
      </div>
      {Object.entries(sections).map(([name, list]) => (
        <div key={name} className="mb-10">
          {Object.keys(sections).length > 1 && <h3 className="mb-5 font-serif text-2xl text-gold">{name}</h3>}
          {(() => {
            // one photo card per distinct photo; repeats become compact rows
            const seen = new Set()
            const photoCards = []
            const rows = []
            list.forEach((it) => {
              const key = photoName(it.img) || `none-${it.id}`
              if (seen.has(key) || !photoName(it.img)) rows.push(it)
              else { seen.add(key); photoCards.push(it) }
            })
            return (
              <>
                {photoCards.length > 0 && <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{photoCards.map((it) => <FoodCard key={it.id} item={it} onOpen={onOpen} />)}</div>}
                {rows.length > 0 && <div className={`grid gap-x-12 md:grid-cols-2 ${photoCards.length ? 'mt-6' : ''}`}>{rows.map((it) => <CompactRow key={it.id} item={it} onOpen={onOpen} />)}</div>}
              </>
            )
          })()}
        </div>
      ))}
    </section>
  )
}
