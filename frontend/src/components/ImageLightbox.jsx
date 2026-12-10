import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import SmartImage from './SmartImage'

export default function ImageLightbox({ items, index, onClose, onIndex }) {
  const open = index !== null && index >= 0
  const go = (d) => onIndex((index + d + items.length) % items.length)
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index])
  const item = open ? items[index] : null
  return (
    <AnimatePresence>
      {item && (
        <motion.div role="dialog" aria-modal="true" aria-label="Image viewer" className="fixed inset-0 z-50 flex flex-col bg-black/92" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <button onClick={onClose} aria-label="Close viewer" className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center text-ivory"><X size={26} /></button>
          <div className="relative flex flex-1 items-center justify-center p-4 md:p-12" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center bg-black/40 text-ivory md:left-6"><ChevronLeft size={26} /></button>
            <motion.div key={item.key} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="flex max-h-full max-w-full flex-col items-center">
              <SmartImage name={item.key} alt={item.caption} fit="contain" className="max-h-[78vh] w-auto max-w-full" />
              <p className="mt-4 text-center font-serif text-2xl text-ivory">{item.caption}</p>
              <p className="text-xs text-ivory/50">{index + 1} / {items.length}</p>
            </motion.div>
            <button onClick={() => go(1)} aria-label="Next photo" className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center bg-black/40 text-ivory md:right-6"><ChevronRight size={26} /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
