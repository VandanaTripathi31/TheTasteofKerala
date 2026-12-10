import { Minus, Plus } from 'lucide-react'

export default function QuantityControl({ value, onChange, min = 1, dark = false, label = 'quantity' }) {
  const base = dark ? 'border-ivory/30 text-ivory' : 'border-forest/30 text-forest'
  return (
    <div className={`inline-flex items-center border ${base}`} role="group" aria-label={label}>
      <button type="button" aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange(value - 1)} className="flex h-9 w-9 items-center justify-center disabled:opacity-35"><Minus size={15} /></button>
      <span className="min-w-8 text-center text-sm font-bold tabular-nums" aria-live="polite">{value}</span>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(value + 1)} className="flex h-9 w-9 items-center justify-center"><Plus size={15} /></button>
    </div>
  )
}
