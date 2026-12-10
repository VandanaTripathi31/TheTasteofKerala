import { Quote } from 'lucide-react'

export default function TestimonialCard({ t }) {
  return (
    <figure className="flex h-full flex-col border border-forest/10 bg-white p-8">
      <Quote size={28} className="text-gold" aria-hidden />
      <blockquote className="mt-4 flex-1 font-serif text-2xl leading-snug text-forest">{t.quote}</blockquote>
      <figcaption className="mt-6 flex items-center justify-between text-sm">
        <span className="font-semibold">{t.name}</span>
        <span className="bg-cream px-2 py-1 text-[0.65rem] font-bold tracking-widest uppercase text-forest/70">{t.meta}</span>
      </figcaption>
    </figure>
  )
}
