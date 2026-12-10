// Frontend-phase handlers. Each returns the same shape a future REST call would.
const KEY = 'ttok:submissions'
const save = (type, data) => {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) || '[]')
    all.push({ type, data, at: new Date().toISOString() })
    localStorage.setItem(KEY, JSON.stringify(all.slice(-50)))
  } catch { /* storage unavailable – ignore */ }
}
export const submitBooking = async (data) => { save('booking', data); return { ok: true, status: 'request-received' } }
export const submitContact = async (data) => { save('contact', data); return { ok: true } }
export const submitCatering = async (data) => { save('catering', data); return { ok: true } }
export const subscribeNewsletter = async (data) => { save('newsletter', data); return { ok: true } }
