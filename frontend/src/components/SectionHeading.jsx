import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, text, align = 'left', light = false, as: Tag = 'h2' }) {
  const center = align === 'center'
  return (
    <Reveal className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <Tag className={`text-4xl md:text-5xl ${light ? 'text-ivory' : 'text-forest'}`}>{title}</Tag>
      {text && <p className={`mt-5 text-base md:text-lg ${light ? 'text-ivory/75' : 'text-charcoal/70'}`}>{text}</p>}
    </Reveal>
  )
}
