export const required = (v) => String(v ?? '').trim().length > 0
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim())
// Indian mobile: 10 digits starting 6-9, optional +91 / 91 / 0 prefix
export const isPhone = (v) => /^[6-9]\d{9}$/.test(String(v).replace(/[\s-]/g, '').replace(/^(\+91|91|0)/, ''))
