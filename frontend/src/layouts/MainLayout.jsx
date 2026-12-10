import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import AnnouncementBar from '../components/AnnouncementBar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CartDrawer from '../components/CartDrawer'
import FloatingCartButton from '../components/FloatingCartButton'
import LoadingState from '../components/LoadingState'
import WhatsAppButton from '../components/WhatsAppButton'

export default function MainLayout() {
  const { pathname } = useLocation()
  // Reset scroll on route change (menu deep-links scroll themselves)
  useEffect(() => { if (!window.location.search) window.scrollTo(0, 0) }, [pathname])
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2">Skip to content</a>
      <AnnouncementBar />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main id="main" key={pathname} className="flex-1" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
          <Suspense fallback={<LoadingState />}><Outlet /></Suspense>
        </motion.main>
      </AnimatePresence>
      <Footer />
      <CartDrawer />
      <FloatingCartButton />
      <WhatsAppButton />
    </div>
  )
}
