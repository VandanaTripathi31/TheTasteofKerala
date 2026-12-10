import { useState } from 'react'

// Tiny form helper: validators = { field: (value, all) => 'error message' | '' }
export function useForm(initial, validators) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const set = (name) => (e) => {
    const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setValues((s) => ({ ...s, [name]: v }))
    if (errors[name]) setErrors((s) => ({ ...s, [name]: '' }))
  }
  const validate = () => {
    const next = {}
    Object.entries(validators).forEach(([k, fn]) => { const m = fn(values[k], values); if (m) next[k] = m })
    setErrors(next)
    return Object.keys(next).length === 0
  }
  const reset = () => { setValues(initial); setErrors({}) }
  return { values, errors, set, validate, reset, setValues }
}
