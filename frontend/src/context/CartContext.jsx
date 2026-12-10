import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'ttok:cart:v1'

const lineKey = (item, option) => `${item.id}::${option?.label ?? ''}`

const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD': {
      const { item, option, qty } = action
      const key = lineKey(item, option)
      const price = option ? option.price : item.price
      const exists = state.lines.find((l) => l.key === key)
      const lines = exists
        ? state.lines.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l))
        : [...state.lines, { key, id: item.id, name: item.name, option: option?.label ?? '', price, qty, img: item.img, veg: option ? option.veg : item.veg }]
      return { ...state, lines }
    }
    case 'SET_QTY':
      return { ...state, lines: state.lines.map((l) => (l.key === action.key ? { ...l, qty: Math.max(1, action.qty) } : l)) }
    case 'REMOVE':
      return { ...state, lines: state.lines.filter((l) => l.key !== action.key) }
    case 'CLEAR':
      return { ...state, lines: [] }
    case 'FIELD':
      return { ...state, [action.field]: action.value }
    default:
      return state
  }
}

const initial = { lines: [], orderType: 'dine-in', name: '', phone: '', instructions: '' }
const load = () => {
  try { return { ...initial, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') } } catch { return initial }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  const [open, setOpen] = useState(false)

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)) }, [state])

  const add = useCallback((item, option = null, qty = 1) => dispatch({ type: 'ADD', item, option, qty }), [])
  const value = useMemo(() => {
    const count = state.lines.reduce((n, l) => n + l.qty, 0)
    const subtotal = state.lines.reduce((n, l) => n + l.qty * l.price, 0)
    return {
      ...state, count, subtotal, open,
      openCart: () => setOpen(true), closeCart: () => setOpen(false),
      add,
      setQty: (key, qty) => dispatch({ type: 'SET_QTY', key, qty }),
      remove: (key) => dispatch({ type: 'REMOVE', key }),
      clear: () => dispatch({ type: 'CLEAR' }),
      setField: (field, value) => dispatch({ type: 'FIELD', field, value }),
      qtyOf: (id) => state.lines.filter((l) => l.id === id).reduce((n, l) => n + l.qty, 0),
    }
  }, [state, open, add])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext)
