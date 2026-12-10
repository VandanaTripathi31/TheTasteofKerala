// Indian food-labelling convention: green square = vegetarian, red = non-vegetarian
export default function VegMark({ veg, label = true }) {
  const color = veg ? '#1f8a4c' : '#b3261e'
  return (
    <span className="inline-flex items-center gap-1.5" title={veg ? 'Vegetarian' : 'Non-vegetarian'}>
      <span className="flex h-4 w-4 items-center justify-center border-[1.5px] bg-white" style={{ borderColor: color }} aria-hidden>
        <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      </span>
      {label ? <span className="sr-only">{veg ? 'Vegetarian' : 'Non-vegetarian'}</span> : null}
    </span>
  )
}
