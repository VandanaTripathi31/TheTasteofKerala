import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MessageCircle, ShoppingBag, X } from 'lucide-react'
import CartItem from './CartItem'
import { useCart } from '../context/CartContext'
import { buildOrderMessage, submitOrder, whatsappUrl } from '../services/orderService'
import { formatPrice } from '../utils/format'
import { isPhone, required } from '../utils/validators'

export default function CartDrawer() {
  const cart = useCart()
  const { open, closeCart, lines, subtotal, orderType, name, phone, instructions, setField, clear } = cart
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && closeCart()
    if (open) window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open, closeCart])

  const order = async () => {
    const next = {}
    if (!required(name)) next.name = 'Please enter your name'
    if (!isPhone(phone)) next.phone = 'Enter a valid 10-digit mobile number'
    setErrors(next)
    if (Object.keys(next).length) return
    const message = buildOrderMessage({ lines, subtotal, orderType, customer: { name, phone }, instructions })
    await submitOrder({ lines, orderType, name, phone, instructions })
    window.open(whatsappUrl(message), '_blank', 'noopener')
    setSent(true)
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div key="bg" className="fixed inset-0 z-50 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeCart} />
          <motion.aside key="panel" role="dialog" aria-modal="true" aria-label="Your order" className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-md flex-col bg-forest-dark text-ivory"
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
            <div className="flex items-center justify-between border-b border-ivory/10 px-6 py-5">
              <h2 className="font-serif text-3xl">Your Order</h2>
              <button onClick={closeCart} aria-label="Close cart" className="flex h-10 w-10 items-center justify-center"><X size={24} /></button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <ShoppingBag size={42} className="text-gold" aria-hidden />
                <p className="font-serif text-2xl">{sent ? 'Order sent to WhatsApp' : 'Your cart is empty'}</p>
                <p className="text-sm text-ivory/65">{sent ? 'Please complete the message in WhatsApp. The restaurant will confirm your order.' : 'Add dishes from the menu to start your order.'}</p>
                <Link to="/menu" onClick={() => { closeCart(); setSent(false) }} className="btn btn-gold">Explore Menu</Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6">
                  <ul>{lines.map((l) => <CartItem key={l.key} line={l} />)}</ul>

                  <fieldset className="mt-6">
                    <legend className="eyebrow mb-3">Order type</legend>
                    <div className="grid grid-cols-2 gap-2">
                      {[['dine-in', 'Dine-in'], ['takeaway', 'Takeaway']].map(([v, l]) => (
                        <label key={v} className={`cursor-pointer border px-4 py-3 text-center text-sm font-semibold transition ${orderType === v ? 'border-gold bg-gold text-forest-dark' : 'border-ivory/25 hover:border-gold'}`}>
                          <input type="radio" name="orderType" value={v} checked={orderType === v} onChange={() => setField('orderType', v)} className="sr-only" />{l}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="mt-6 space-y-4 pb-6">
                    <div>
                      <label htmlFor="cart-name" className="mb-1 block text-xs tracking-widest uppercase text-ivory/70">Your name</label>
                      <input id="cart-name" className="field" value={name} onChange={(e) => setField('name', e.target.value)} aria-invalid={Boolean(errors.name)} autoComplete="name" />
                      {errors.name && <p role="alert" className="mt-1 text-xs text-[#ff9c8f]">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="cart-phone" className="mb-1 block text-xs tracking-widest uppercase text-ivory/70">Mobile number</label>
                      <input id="cart-phone" type="tel" inputMode="tel" className="field" value={phone} onChange={(e) => setField('phone', e.target.value)} aria-invalid={Boolean(errors.phone)} autoComplete="tel" />
                      {errors.phone && <p role="alert" className="mt-1 text-xs text-[#ff9c8f]">{errors.phone}</p>}
                    </div>
                    <div>
                      <label htmlFor="cart-notes" className="mb-1 block text-xs tracking-widest uppercase text-ivory/70">Special instructions</label>
                      <textarea id="cart-notes" rows={3} className="field" value={instructions} onChange={(e) => setField('instructions', e.target.value)} placeholder="Less spicy, no onion, etc." />
                    </div>
                  </div>
                </div>

                <div className="border-t border-ivory/10 px-6 py-5">
                  <dl className="space-y-1 text-sm">
                    <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-semibold">{formatPrice(subtotal)}</dd></div>
                    <div className="flex justify-between text-ivory/60"><dt>GST &amp; packing</dt><dd>Extra, added at billing</dd></div>
                  </dl>
                  <button onClick={order} className="btn btn-gold mt-4 w-full"><MessageCircle size={16} aria-hidden /> Order on WhatsApp</button>
                  <button onClick={clear} className="mt-3 w-full text-xs tracking-widest uppercase text-ivory/55 hover:text-gold">Clear cart</button>
                  <p className="mt-3 text-center text-[0.7rem] text-ivory/50">No online payment. Your order is sent to the restaurant on WhatsApp and confirmed by them.</p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
