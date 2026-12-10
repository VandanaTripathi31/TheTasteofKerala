import { useState } from 'react'
import { fallbackImage, photo } from '../data/images'

// <SmartImage name="sadya" alt="..." /> – lazy, async-decoded, falls back to the brand mark if a photo is missing.
export default function SmartImage({ name, src, alt, className = '', priority = false, fit = 'cover', ...rest }) {
  const resolved = src || photo(name)
  const [failed, setFailed] = useState(false)
  const useFallback = !resolved || failed
  return (
    <img
      src={useFallback ? fallbackImage : resolved}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={`${className} ${useFallback ? 'bg-forest-dark object-contain p-6' : fit === 'cover' ? 'object-cover' : 'object-contain'}`}
      {...rest}
    />
  )
}
