import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { CalendarCheck, ChevronDown } from 'lucide-react'
import SmartImage from './SmartImage'
import { restaurant } from '../data/restaurant'

const words = 'Experience the Authentic Taste of Kerala'.split(' ')

export default function HeroSection() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, 120])
  return (
    <section className="relative -mt-20 flex min-h-[100svh] items-end overflow-hidden bg-forest-dark text-ivory">
      <motion.div style={{ y }} className="absolute inset-0 -top-10 -bottom-10">
        <motion.div initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }} className="h-full w-full">
          <SmartImage name="hero-sadhya" alt="A traditional Kerala sadhya served on a banana leaf" className="h-full w-full" priority />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/55 to-forest-dark/35" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-dark/70 via-transparent to-transparent" aria-hidden />

      <div className="container-x relative pt-40 pb-20 md:pb-28">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="eyebrow mb-6">{restaurant.name} &middot; {restaurant.location}</motion.p>
        <h1 className="max-w-4xl text-[clamp(2.9rem,8vw,6.6rem)] leading-[0.98]" aria-label="Experience the Authentic Taste of Kerala">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
              <motion.span className="inline-block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.4 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}>
                {i === 3 || i === 4 ? <em className="text-gold">{w}</em> : w}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: 0.8 }} className="mt-7 max-w-xl text-lg text-ivory/80">
          {restaurant.strap}. Banana-leaf sadhya, flaky parotta, coconut gravies and Thalassery biryani, cooked the Kerala way in Mira Road.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5, duration: 0.8 }} className="mt-9 flex flex-wrap gap-3">
          <Link to="/menu" className="btn btn-gold">Order Now</Link>
          <Link to="/menu" className="btn btn-outline-light">Explore Menu</Link>
          <Link to="/book-table" className="btn btn-outline-light"><CalendarCheck size={16} aria-hidden /> Book a Table</Link>
        </motion.div>
      </div>
      <a href="#intro" aria-label="Scroll to content" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-ivory/70 md:block"><ChevronDown size={28} /></a>
    </section>
  )
}
