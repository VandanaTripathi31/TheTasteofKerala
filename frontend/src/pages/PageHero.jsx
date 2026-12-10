import SmartImage from '../components/SmartImage'
import { motion } from 'framer-motion'

export default function PageHero({ eyebrow, title, text, image }) {
  return (
    <section className="relative overflow-hidden bg-forest-dark text-ivory">
      {image && <SmartImage name={image} alt="" aria-hidden className="absolute inset-0 h-full w-full opacity-50" />}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/50 to-forest-dark" aria-hidden />
      <div className="container-x relative py-20 text-center md:py-28">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="eyebrow mb-4">{eyebrow}</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="text-5xl md:text-7xl">{title}</motion.h1>
        {text && <p className="mx-auto mt-5 max-w-2xl text-lg text-ivory/75">{text}</p>}
      </div>
    </section>
  )
}
