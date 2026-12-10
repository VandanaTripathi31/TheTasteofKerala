import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import MenuCategory from '../components/MenuCategory'
import MenuFilters from '../components/MenuFilters'
import DishModal from '../components/DishModal'
import LoadingState from '../components/LoadingState'
import { getCategories, getMenuItems, getMenuNotes } from '../services/menuService'
import { dietOf } from '../utils/format'
import { usePageMeta } from '../hooks/usePageMeta'
import { photo } from '../data/images'
import { restaurant } from '../data/restaurant'

export default function MenuPage() {
  usePageMeta('Menu', 'Explore the full menu of The Taste of Kerala, Mira Road: Kerala breakfast, sadhya, biryani, chicken, seafood, combos, Indian and Chinese dishes with prices.')
  const [params, setParams] = useSearchParams()
  const [data, setData] = useState(null)
  const [query, setQuery] = useState('')
  const [diet, setDiet] = useState('all')
  const [active, setActive] = useState(null)
  const [dish, setDish] = useState(null)
  const navRef = useRef(null)

  useEffect(() => {
    Promise.all([getCategories(), getMenuItems(), getMenuNotes()]).then(([categories, items, notes]) => setData({ categories, items, notes }))
  }, [])

  const filtered = useMemo(() => {
    if (!data) return []
    const q = query.trim().toLowerCase()
    return data.items.filter((it) => {
      const { hasVeg, hasNonVeg } = dietOf(it)
      if (diet === 'veg' && !hasVeg) return false
      if (diet === 'nonveg' && !hasNonVeg) return false
      if (!q) return true
      return `${it.name} ${it.description} ${it.section}`.toLowerCase().includes(q)
    })
  }, [data, query, diet])

  const byCategory = useMemo(() => {
    if (!data) return []
    return data.categories.map((c) => ({ c, items: filtered.filter((i) => i.category === c.id) })).filter((g) => g.items.length)
  }, [data, filtered])

  // scroll to ?category= on load
  const wanted = params.get('category')
  useEffect(() => {
    if (!data || !wanted) return
    requestAnimationFrame(() => document.getElementById(wanted)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [data, wanted])

  // scroll-spy
  useEffect(() => {
    if (!byCategory.length) return undefined
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
    }, { rootMargin: '-30% 0px -60% 0px' })
    byCategory.forEach(({ c }) => { const el = document.getElementById(c.id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [byCategory])

  useEffect(() => {
    navRef.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [active])

  const jump = (id) => {
    setParams({ category: id }, { replace: true })
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  if (!data) return <LoadingState label="Loading menu" />

  return (
    <>
      <section className="relative overflow-hidden bg-forest-dark text-ivory">
        <img src={photo('puttu') || undefined} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/60 to-forest-dark" />
        <div className="container-x relative py-20 text-center md:py-28">
          <p className="eyebrow mb-4">{restaurant.promise}</p>
          <h1 className="text-5xl md:text-7xl">Our Menu</h1>
          <p className="mx-auto mt-5 max-w-xl text-ivory/75">{restaurant.strap}. Prices are exactly as printed in our menu folder; GST is extra.</p>
        </div>
      </section>

      <div className="container-x pt-8 pb-4">
        <MenuFilters query={query} setQuery={setQuery} diet={diet} setDiet={setDiet} />
      </div>
      <div className="sticky top-20 z-30 border-y border-forest/10 bg-ivory/95 backdrop-blur">
        <div className="container-x py-3">
          <nav ref={navRef} aria-label="Menu categories" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto">
            {byCategory.map(({ c }) => (
              <button key={c.id} onClick={() => jump(c.id)} aria-current={active === c.id}
                className={`shrink-0 border px-4 py-2 text-xs font-bold tracking-widest uppercase transition ${active === c.id ? 'border-gold bg-gold text-forest-dark' : 'border-forest/20 text-forest hover:border-gold'}`}>{c.name}</button>
            ))}
          </nav>
        </div>
      </div>

      <div className="container-x pb-10">
        {byCategory.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-24 text-center">
            <SearchX size={40} className="text-gold" aria-hidden />
            <p className="font-serif text-3xl text-forest">No dishes found</p>
            <p className="text-charcoal/65">Try a different search or clear the filters.</p>
            <button className="btn btn-outline-dark mt-2" onClick={() => { setQuery(''); setDiet('all') }}>Reset filters</button>
          </div>
        ) : byCategory.map(({ c, items }) => <MenuCategory key={c.id} category={c} items={items} onOpen={setDish} />)}

        <aside className="mt-6 border border-gold/40 bg-cream p-6" aria-label="Menu notes">
          <h2 className="font-serif text-2xl text-forest">Good to know</h2>
          <ul className="mt-3 grid gap-x-8 gap-y-1 text-sm text-charcoal/75 md:grid-cols-2">{data.notes.map((n) => <li key={n}>&bull; {n}</li>)}</ul>
        </aside>
      </div>

      <DishModal item={dish} onClose={() => setDish(null)} onSelect={setDish} />
    </>
  )
}
