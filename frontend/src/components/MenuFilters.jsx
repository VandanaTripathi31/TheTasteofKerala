import { Search, X } from 'lucide-react'

const diets = [['all', 'All'], ['veg', 'Veg'], ['nonveg', 'Non-Veg']]

export default function MenuFilters({ query, setQuery, diet, setDiet }) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <div className="relative flex-1">
        <label htmlFor="menu-search" className="sr-only">Search dishes</label>
        <Search size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-forest/50" aria-hidden />
        <input id="menu-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search dishes, e.g. appam, biryani, prawns"
          className="field pr-10 pl-11" />
        {query && <button onClick={() => setQuery('')} aria-label="Clear search" className="absolute top-1/2 right-3 -translate-y-1/2 p-1 text-forest/60"><X size={16} /></button>}
      </div>
      <div role="radiogroup" aria-label="Diet filter" className="flex border border-[#d9cdb4] bg-white">
        {diets.map(([v, l]) => (
          <button key={v} role="radio" aria-checked={diet === v} onClick={() => setDiet(v)}
            className={`flex-1 px-5 py-3 text-xs font-bold tracking-widest uppercase transition md:flex-none ${diet === v ? 'bg-forest text-ivory' : 'text-forest hover:bg-cream'}`}>{l}</button>
        ))}
      </div>
    </div>
  )
}
