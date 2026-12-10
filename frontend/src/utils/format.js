export const formatPrice = (n) => `₹${Number(n).toLocaleString('en-IN')}`

export const priceLabel = (item) => {
  if (item.options?.length) {
    const prices = item.options.map((o) => o.price)
    const min = Math.min(...prices)
    return `From ${formatPrice(min)}`
  }
  return item.price == null ? 'Ask for Price' : formatPrice(item.price)
}

export const dietOf = (item) => {
  const flags = item.options?.length ? item.options.map((o) => o.veg) : [item.veg]
  return { hasVeg: flags.some(Boolean), hasNonVeg: flags.some((f) => !f) }
}
