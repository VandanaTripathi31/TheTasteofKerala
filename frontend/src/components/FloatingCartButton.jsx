import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'

export default function FloatingCartButton() {
  const { count, subtotal, openCart } = useCart()
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.button initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} onClick={openCart}
          className="fixed right-4 bottom-5 z-30 flex items-center gap-3 rounded-full bg-gold py-3 pr-5 pl-4 text-forest-dark shadow-xl shadow-black/30 md:right-6">
          <ShoppingBag size={20} aria-hidden />
          <span className="text-sm font-bold">{count} {count === 1 ? 'item' : 'items'} &middot; {formatPrice(subtotal)}</span>
          <span className="sr-only">View cart</span>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
