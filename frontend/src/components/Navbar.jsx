import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, ShoppingBag, X } from 'lucide-react'
import Logo from './Logo'
import { navLinks } from '../data/restaurant'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { pathname } = useLocation()
  const { count, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [drawerPath, setDrawerPath] = useState(null)
  const drawer = drawerPath === pathname
  const setDrawer = (open) => setDrawerPath(open ? pathname : null)
  const overHero = pathname === '/' && !scrolled

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setDrawerPath(null)
    if (drawer) window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [drawer])

  const linkClass = ({ isActive }) =>
    `relative py-2 text-[0.78rem] font-semibold tracking-[0.16em] uppercase transition-colors ${isActive ? 'text-gold' : 'text-ivory/85 hover:text-gold'}`

  return (
    <header className={`sticky top-0 z-40 transition-all duration-500 ${overHero ? 'bg-transparent' : 'bg-forest-dark/95 shadow-lg shadow-black/20 backdrop-blur'}`}>
      <div className="container-x grid h-20 grid-cols-[auto_1fr_auto] items-center gap-4">
        <Logo size={overHero ? 60 : 52} />
        <nav aria-label="Main" className="hidden justify-center gap-7 xl:flex">
          {navLinks.map((l) => <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>{l.label}</NavLink>)}
        </nav>
        <div className="col-start-3 flex items-center justify-end gap-3 xl:col-start-3">
          <Link to="/menu" className="btn btn-gold hidden sm:inline-flex">Order Now</Link>
          <button onClick={openCart} aria-label={`Open cart, ${count} items`} className="relative flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition hover:border-gold hover:text-gold">
            <ShoppingBag size={19} />
            {count > 0 && (
              <motion.span key={count} initial={{ scale: 0.4 }} animate={{ scale: 1 }} className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[0.68rem] font-bold text-forest-dark">{count}</motion.span>
            )}
          </button>
          <button onClick={() => setDrawer(true)} aria-label="Open menu" aria-expanded={drawer} className="flex h-11 w-11 items-center justify-center text-ivory xl:hidden">
            <Menu size={26} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {drawer && (
          <>
            <motion.div key="bg" className="fixed inset-0 z-50 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.aside key="panel" role="dialog" aria-modal="true" aria-label="Site menu" className="fixed top-0 right-0 bottom-0 z-50 flex w-[min(86vw,380px)] flex-col bg-forest-dark px-7 py-6 text-ivory"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              <div className="flex items-center justify-between">
                <Logo size={48} withText={false} />
                <button onClick={() => setDrawer(false)} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center"><X size={26} /></button>
              </div>
              <nav aria-label="Mobile" className="mt-10 flex flex-col">
                {navLinks.map((l, i) => (
                  <motion.div key={l.to} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.05 }}>
                    <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `block border-b border-ivory/10 py-4 font-serif text-3xl ${isActive ? 'text-gold' : ''}`}>{l.label}</NavLink>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 pt-8">
                <Link to="/menu" className="btn btn-gold">Order Now</Link>
                <Link to="/book-table" className="btn btn-outline-light">Book a Table</Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
