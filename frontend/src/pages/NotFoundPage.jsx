import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFoundPage() {
  usePageMeta('Page not found')
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow mb-3">404</p>
      <h1 className="text-5xl text-forest md:text-6xl">This page is off the menu</h1>
      <p className="mt-4 max-w-md text-charcoal/70">The page you were looking for does not exist. Let us get you back to something delicious.</p>
      <div className="mt-8 flex gap-3"><Link to="/" className="btn btn-forest">Home</Link><Link to="/menu" className="btn btn-outline-dark">View menu</Link></div>
    </section>
  )
}
