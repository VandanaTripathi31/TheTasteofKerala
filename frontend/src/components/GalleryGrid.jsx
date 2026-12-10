import { motion } from 'framer-motion'
import SmartImage from './SmartImage'

export default function GalleryGrid({ items, onOpen }) {
  return (
    <motion.ul layout className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
      {items.map((it) => (
        <motion.li layout key={it.key} className="break-inside-avoid" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <button onClick={() => onOpen(it)} className="group relative block w-full overflow-hidden text-left" aria-label={`Open photo: ${it.caption}`}>
            <SmartImage name={it.key} alt={it.caption} className={`w-full transition duration-700 group-hover:scale-105 ${it.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`} />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-dark/85 to-transparent p-4 pt-12 font-serif text-xl text-ivory opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">{it.caption}</span>
          </button>
        </motion.li>
      ))}
    </motion.ul>
  )
}
