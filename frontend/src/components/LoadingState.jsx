export default function LoadingState({ label = 'Loading' }) {
  return (
    <div role="status" aria-live="polite" className="flex min-h-[40vh] items-center justify-center gap-3 text-forest">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      <span className="text-sm tracking-widest uppercase">{label}</span>
    </div>
  )
}
