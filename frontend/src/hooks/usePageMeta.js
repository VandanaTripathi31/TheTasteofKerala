import { useEffect } from 'react'

export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | The Taste of Kerala, Mira Road` : 'The Taste of Kerala | Mira Road'
    let tag = document.querySelector('meta[name="description"]')
    if (!tag) { tag = document.createElement('meta'); tag.name = 'description'; document.head.appendChild(tag) }
    if (description) tag.content = description
  }, [title, description])
}
