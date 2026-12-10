export default function Field({ id, label, error, hint, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-bold tracking-widest uppercase text-forest/80">{label}</label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-charcoal/55">{hint}</p>}
      <p id={`${id}-err`} role="alert" className="mt-1 min-h-4 text-xs text-[#b3402e]">{error}</p>
    </div>
  )
}
