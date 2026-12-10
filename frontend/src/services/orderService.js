import { restaurant } from '../data/restaurant'
import { formatPrice } from '../utils/format'

export const whatsappUrl = (text) =>
  `https://wa.me/${restaurant.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const buildOrderMessage = ({ lines, subtotal, orderType, customer, instructions }) => {
  const out = [`*New order – ${restaurant.name}, ${restaurant.location}*`, '']
  lines.forEach((l, i) => {
    out.push(`${i + 1}. ${l.name}${l.option ? ` (${l.option})` : ''} x ${l.qty} = ${formatPrice(l.price * l.qty)}`)
  })
  out.push('', `Subtotal: ${formatPrice(subtotal)} (GST extra)`)
  out.push(`Order type: ${orderType === 'dine-in' ? 'Dine-in' : 'Takeaway'}`)
  if (customer.name) out.push(`Name: ${customer.name}`)
  if (customer.phone) out.push(`Phone: ${customer.phone}`)
  if (instructions) out.push(`Instructions: ${instructions}`)
  return out.join('\n')
}

// Placeholder for POST /api/orders once the backend exists.
export const submitOrder = async (payload) => ({ ok: true, channel: 'whatsapp', payload })
