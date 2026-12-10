import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, ShoppingBag, X } from 'lucide-react'
import SmartImage from './SmartImage'
import VegMark from './VegMark'
import QuantityControl from './QuantityControl'
import { Tag } from './FoodCard'
import { useCart } from '../context/CartContext'
import { relatedItems } from '../services/menuService'
import { whatsappUrl } from '../services/orderService'
import { dietOf, formatPrice, priceLabel } from '../utils/format'

function DishBody({ item, onClose, onSelect }) {
  const { add, openCart } = useCart()
  const [qty, setQty] = useState(1)
  const [optIndex, setOptIndex] = useState(0)
  const related = useMemo(() => relatedItems(item), [item])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [item, onClose])

  return (
        <motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 md:items-center md:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-label={item.name} onClick={(e) => e.stopPropagation()}
            className="max-h-[94vh] w-full max-w-4xl overflow-y-auto bg-ivory md:grid md:grid-cols-2"
            initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 60, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[480px]">
              <SmartImage name={item.img} alt={item.name} className="absolute inset-0 h-full w-full" priority />
              <button onClick={onClose} aria-label="Close" className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center bg-forest-dark/80 text-ivory md:hidden"><X size={20} /></button>
            </div>
            <div className="flex flex-col p-6 md:p-9">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {item.chefSpecial && <Tag>Chef&rsquo;s Special</Tag>}
                  {item.tags.map((t) => <Tag key={t} tone="forest">{t}</Tag>)}
                </div>
                <button onClick={onClose} aria-label="Close" className="hidden h-9 w-9 items-center justify-center text-forest md:flex"><X size={22} /></button>
              </div>
              <h2 className="mt-4 flex items-start gap-3 text-4xl text-forest">
                <span className="mt-2.5 flex gap-1">{dietOf(item).hasVeg && <VegMark veg />}{dietOf(item).hasNonVeg && <VegMark veg={false} />}</span>{item.name}
              </h2>
              <p className="mt-1 text-xs font-semibold tracking-widest uppercase text-gold">{item.section}</p>
              <p className="mt-4 text-charcoal/75">{item.description || item.note || 'Prepared fresh in our kitchen, as printed on our menu.'}</p>
              {item.availability && <p className="mt-2 text-sm font-semibold text-gold">{item.availability}</p>}

              {item.options && (
                <fieldset className="mt-6">
                  <legend className="eyebrow mb-3">Choose</legend>
                  <div className="flex flex-wrap gap-2">
                    {item.options.map((o, i) => (
                      <label key={o.label} className={`cursor-pointer border px-4 py-2.5 text-sm font-semibold transition ${optIndex === i ? 'border-forest bg-forest text-ivory' : 'border-forest/25 hover:border-forest'}`}>
                        <input type="radio" name="opt" className="sr-only" checked={optIndex === i} onChange={() => setOptIndex(i)} />
                        {o.label} &middot; {formatPrice(o.price)}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

              <div className="mt-8 flex items-center justify-between border-t border-forest/10 pt-6">
                <p className="font-serif text-3xl text-forest">{item.options ? formatPrice(item.options[optIndex].price * qty) : item.price == null ? 'Ask for Price' : formatPrice(item.price * qty)}</p>
                {item.price != null || item.options ? <QuantityControl value={qty} onChange={setQty} /> : null}
              </div>
              {item.price == null && !item.options ? (
                <a href={whatsappUrl(`Hello, what is the price of ${item.name}?`)} target="_blank" rel="noreferrer" className="btn btn-forest mt-5"><MessageCircle size={16} aria-hidden /> Ask for price on WhatsApp</a>
              ) : (
                <button className="btn btn-forest mt-5" onClick={() => { add(item, item.options ? item.options[optIndex] : null, qty); onClose(); openCart() }}>
                  <ShoppingBag size={16} aria-hidden /> Add to cart
                </button>
              )}
              <p className="mt-3 text-xs text-charcoal/55">GST extra. Image shown is for representation purpose only.</p>

              {related.length > 0 && (
                <div className="mt-8">
                  <h3 className="mb-3 font-serif text-2xl text-forest">Related dishes</h3>
                  <ul className="grid grid-cols-2 gap-3">
                    {related.map((r) => (
                      <li key={r.id}>
                        <button onClick={() => onSelect(r)} className="flex w-full items-center gap-3 border border-forest/10 bg-white p-2 text-left transition hover:border-gold">
                          <SmartImage name={r.img} alt="" className="h-14 w-14 shrink-0" />
                          <span className="min-w-0 text-sm leading-tight"><span className="line-clamp-2 font-semibold text-forest">{r.name}</span><span className="text-xs text-charcoal/60">{priceLabel(r)}</span></span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
  )
}

export default function DishModal({ item, onClose, onSelect }) {
  return (
    <AnimatePresence>
      {item && <DishBody key={item.id} item={item} onClose={onClose} onSelect={onSelect} />}
    </AnimatePresence>
  )
}
