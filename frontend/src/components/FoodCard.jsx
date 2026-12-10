import { motion } from 'framer-motion'
import { MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react'
import SmartImage from './SmartImage'
import VegMark from './VegMark'
import { useCart } from '../context/CartContext'
import { dietOf, priceLabel } from '../utils/format'
import { whatsappUrl } from '../services/orderService'

export function Tag({ children, tone = 'gold' }) {
  const tones = { gold: 'bg-gold text-forest-dark', forest: 'bg-forest text-ivory', light: 'bg-ivory/90 text-forest' }
  return <span className={`px-2 py-1 text-[0.62rem] font-bold tracking-[0.14em] uppercase ${tones[tone]}`}>{children}</span>
}

function AddControl({ item, onOpen }) {
  const { add, qtyOf, lines, setQty, remove } = useCart()
  const hasOptions = Boolean(item.options?.length)
  const askPrice = item.price == null && !hasOptions
  const qty = qtyOf(item.id)
  const line = lines.find((l) => l.id === item.id)
  return (
    <>
      {!item.available ? (
        <span className="text-xs font-bold tracking-widest uppercase text-charcoal/50">Unavailable</span>
      ) : askPrice ? (
        <a href={whatsappUrl(`Hello, what is the price of ${item.name}?`)} target="_blank" rel="noreferrer" className="btn btn-outline-dark px-3.5! py-2.5!"><MessageCircle size={14} aria-hidden /> Ask</a>
      ) : hasOptions ? (
        <button onClick={() => onOpen(item)} className="btn btn-outline-dark px-3.5! py-2.5!">Choose{qty > 0 ? ` (${qty})` : ''}</button>
      ) : qty > 0 && line ? (
        <div className="inline-flex items-center bg-forest text-ivory" role="group" aria-label={`Quantity of ${item.name}`}>
          <button aria-label="Decrease quantity" onClick={() => (line.qty > 1 ? setQty(line.key, line.qty - 1) : remove(line.key))} className="flex h-10 w-10 items-center justify-center"><Minus size={15} /></button>
          <span className="min-w-6 text-center text-sm font-bold">{line.qty}</span>
          <button aria-label="Increase quantity" onClick={() => add(item)} className="flex h-10 w-10 items-center justify-center"><Plus size={15} /></button>
        </div>
      ) : (
        <button onClick={() => add(item)} className="btn btn-forest px-3.5! py-2.5!" aria-label={`Add ${item.name} to cart`}><ShoppingBag size={14} aria-hidden /> Add</button>
      )}
    </>
  )
}

export default function FoodCard({ item, onOpen }) {
  const { hasVeg, hasNonVeg } = dietOf(item)
  const askPrice = item.price == null && !item.options?.length

  return (
    <motion.article layout="position" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5 }}
      className={`group flex flex-col bg-white shadow-[0_1px_0_#e3d8c0] ${item.available ? '' : 'opacity-60'}`}>
      <button type="button" onClick={() => onOpen(item)} className="relative block aspect-[16/10] overflow-hidden text-left" aria-label={`View details of ${item.name}`}>
        <SmartImage name={item.img} alt={item.name} className="h-full w-full transition duration-700 group-hover:scale-105" />
        <span className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {item.chefSpecial && <Tag>Chef&rsquo;s Special</Tag>}
          {item.bestseller && <Tag tone="forest">Bestseller</Tag>}
          {item.tags.filter((t) => !(item.chefSpecial && t === 'Chef')).map((t) => <Tag key={t} tone="light">{t}</Tag>)}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-2">
          <span className="mt-1.5 flex gap-1">{hasVeg && <VegMark veg />}{hasNonVeg && <VegMark veg={false} />}</span>
          <h3 className="font-serif text-[1.35rem] leading-snug text-forest">{item.name}</h3>
        </div>
        {item.description && <p className="mt-2 line-clamp-2 text-sm text-charcoal/65">{item.description}</p>}
        {item.availability && <p className="mt-2 text-xs font-semibold text-gold">{item.availability}</p>}
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <p className={`font-semibold ${askPrice ? 'text-sm text-charcoal/60' : 'text-lg text-forest'}`}>{priceLabel(item)}</p>

          <AddControl item={item} onOpen={onOpen} />
        </div>
      </div>
    </motion.article>
  )
}


// Photo-less row for dishes whose photo is already shown by a sibling card
export function CompactRow({ item, onOpen }) {
  const { hasVeg, hasNonVeg } = dietOf(item)
  const askPrice = item.price == null && !item.options?.length
  return (
    <article className={`flex items-center gap-4 border-b border-forest/10 py-4 ${item.available ? '' : 'opacity-60'}`}>
      <span className="flex gap-1">{hasVeg && <VegMark veg />}{hasNonVeg && <VegMark veg={false} />}</span>
      <button type="button" onClick={() => onOpen(item)} className="min-w-0 flex-1 text-left" aria-label={`View details of ${item.name}`}>
        <h3 className="font-serif text-xl leading-snug text-forest">{item.name}{item.chefSpecial && <span className="ml-2 align-middle"><Tag>Chef&rsquo;s Special</Tag></span>}</h3>
        {item.description && <p className="line-clamp-1 text-sm text-charcoal/60">{item.description}</p>}
        {item.availability && <p className="text-xs font-semibold text-gold">{item.availability}</p>}
      </button>
      <p className={`shrink-0 font-semibold ${askPrice ? 'text-sm text-charcoal/60' : 'text-forest'}`}>{priceLabel(item)}</p>
      <div className="shrink-0"><AddControl item={item} onOpen={onOpen} /></div>
    </article>
  )
}
