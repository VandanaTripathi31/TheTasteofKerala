import { Link } from 'react-router-dom'
import logo from '../assets/logo/logo-green-gold.jpg'

export default function Logo({ size = 56, withText = true, light = true }) {
  return (
    <Link to="/" aria-label="The Taste of Kerala, Mira Road – home" className="flex items-center gap-3">
      <img src={logo} alt="The Taste of Kerala logo" width={size} height={size} className="rounded-full" style={{ width: size, height: size }} />
      {withText && (
        <span className={`hidden leading-none sm:block ${light ? 'text-ivory' : 'text-forest'}`}>
          <span className="block font-serif text-xl font-semibold tracking-wide">The Taste of Kerala</span>
          <span className="mt-1 block text-[0.62rem] font-semibold tracking-[0.3em] text-gold uppercase">Mira Road</span>
        </span>
      )}
    </Link>
  )
}
