// Service layer: today it reads local data; later swap the bodies for fetch('/api/...') calls.
import { categories, menuItems, menuNotes } from '../data/menu'

const resolve = (value) => Promise.resolve(value)

export const getCategories = () => resolve(categories)
export const getMenuItems = () => resolve(menuItems)
export const getMenuItem = (id) => resolve(menuItems.find((i) => i.id === id) || null)
export const getMenuNotes = () => resolve(menuNotes)

// Synchronous helpers for components that render during the first paint.
export const menuSync = { categories, menuItems }
export const relatedItems = (item, count = 4) =>
  menuItems.filter((i) => i.category === item.category && i.id !== item.id && i.price !== undefined)
    .sort((a, b) => Number(b.section === item.section) - Number(a.section === item.section))
    .slice(0, count)
