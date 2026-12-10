import { useMemo, useState } from 'react'
import PageHero from './PageHero'
import GalleryGrid from '../components/GalleryGrid'
import ImageLightbox from '../components/ImageLightbox'
import SectionHeading from '../components/SectionHeading'
import { usePageMeta } from '../hooks/usePageMeta'
import { gallery, galleryFilters } from '../data/gallery'
import { PlayCircle } from 'lucide-react'

export default function GalleryPage() {
  usePageMeta('Gallery', 'Photos of Kerala sadhya, appam, biryani, seafood and the Kerala dining experience at The Taste of Kerala, Mira Road.')
  const [filter, setFilter] = useState('all')
  const [index, setIndex] = useState(null)
  const items = useMemo(() => (filter === 'all' ? gallery : gallery.filter((g) => g.group === filter)), [filter])
  return (
    <>
      <PageHero eyebrow="Gallery" title="A taste you can see" text="Kerala cuisine, signature dishes and the dining experience. Photographs are representative." image="sadya-feast" />
      <section className="py-16">
        <div className="container-x">
          <div role="tablist" aria-label="Gallery filter" className="no-scrollbar mb-10 flex gap-2 overflow-x-auto">
            {galleryFilters.map((f) => (
              <button key={f.id} role="tab" aria-selected={filter === f.id} onClick={() => setFilter(f.id)}
                className={`shrink-0 border px-5 py-2.5 text-xs font-bold tracking-widest uppercase transition ${filter === f.id ? 'border-forest bg-forest text-ivory' : 'border-forest/25 text-forest hover:border-gold'}`}>{f.label}</button>
            ))}
          </div>
          <GalleryGrid items={items} onOpen={(it) => setIndex(items.indexOf(it))} />
        </div>
      </section>
      <section className="bg-forest-dark py-20 text-ivory">
        <div className="container-x">
          <SectionHeading light eyebrow="Video gallery" title="Kitchen films are coming" text="Short videos of our kitchen and signature dishes will be added here once the restaurant shares footage." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[1, 2, 3].map((k) => (
              <div key={k} className="relative aspect-video overflow-hidden bg-black">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 border border-ivory/15 text-ivory/60"><PlayCircle size={40} aria-hidden /><span className="text-xs tracking-widest uppercase">Video coming soon</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ImageLightbox items={items} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </>
  )
}
