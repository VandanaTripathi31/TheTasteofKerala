import { Trash2 } from 'lucide-react'
import SmartImage from './SmartImage'
import QuantityControl from './QuantityControl'
import VegMark from './VegMark'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

export default function CartItem({ line }) {
  const { setQty, remove } = useCart()
  return (
    <li className="flex gap-4 border-b border-ivory/10 py-4">
      <SmartImage name={line.img} alt="" className="h-20 w-20 shrink-0" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="flex items-center gap-2 font-serif text-lg leading-tight text-ivory"><VegMark veg={line.veg} /> {line.name}</p>
            {line.option && <p className="mt-0.5 text-xs text-ivory/60">{line.option}</p>}
          </div>
          <button onClick={() => remove(line.key)} aria-label={`Remove ${line.name}`} className="p-1 text-ivory/50 hover:text-gold"><Trash2 size={16} /></button>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <QuantityControl dark value={line.qty} onChange={(q) => setQty(line.key, q)} label={`Quantity of ${line.name}`} />
          <span className="font-semibold text-gold">{formatPrice(line.price * line.qty)}</span>
        </div>
      </div>
    </li>
  )
}
