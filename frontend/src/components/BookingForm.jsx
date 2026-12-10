import { useState } from 'react'
import { CalendarCheck, CheckCircle2, MessageCircle } from 'lucide-react'
import Field from './Field'
import { useForm } from '../hooks/useForm'
import { isEmail, isPhone, required } from '../utils/validators'
import { submitBooking } from '../services/formsService'
import { whatsappUrl } from '../services/orderService'

const today = () => new Date().toISOString().slice(0, 10)
const times = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00']
const label = (t) => { const [h, m] = t.split(':').map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}` }

const initial = { name: '', phone: '', email: '', date: '', time: '', guests: '2', requests: '' }
const rules = {
  name: (v) => (required(v) ? '' : 'Please enter your name'),
  phone: (v) => (isPhone(v) ? '' : 'Enter a valid 10-digit mobile number'),
  email: (v) => (isEmail(v) ? '' : 'Enter a valid email address'),
  date: (v) => (!required(v) ? 'Choose a date' : v < today() ? 'Date cannot be in the past' : ''),
  time: (v) => (required(v) ? '' : 'Choose a time'),
  guests: (v) => (Number(v) >= 1 && Number(v) <= 30 ? '' : 'Guests must be between 1 and 30'),
}

export default function BookingForm() {
  const f = useForm(initial, rules)
  const [sent, setSent] = useState(null)
  const submit = async (e) => {
    e.preventDefault()
    if (!f.validate()) return
    await submitBooking(f.values)
    setSent(f.values)
  }

  if (sent) {
    const msg = `Table booking request – The Taste of Kerala\nName: ${sent.name}\nPhone: ${sent.phone}\nDate: ${sent.date}\nTime: ${label(sent.time)}\nGuests: ${sent.guests}${sent.requests ? `\nRequests: ${sent.requests}` : ''}`
    return (
      <div role="status" className="border border-gold bg-white p-8 text-center md:p-12">
        <CheckCircle2 size={44} className="mx-auto text-gold" aria-hidden />
        <h2 className="mt-4 text-4xl text-forest">Booking request received</h2>
        <p className="mx-auto mt-4 max-w-md text-charcoal/75">Thank you, {sent.name}. This is a <strong>booking request only</strong>, not a confirmed reservation. The restaurant has to confirm your table. For the quickest reply, send it on WhatsApp.</p>
        <dl className="mx-auto mt-6 grid max-w-sm grid-cols-2 gap-y-2 text-left text-sm">
          <dt className="text-charcoal/55">Date</dt><dd className="font-semibold">{sent.date}</dd>
          <dt className="text-charcoal/55">Time</dt><dd className="font-semibold">{label(sent.time)}</dd>
          <dt className="text-charcoal/55">Guests</dt><dd className="font-semibold">{sent.guests}</dd>
        </dl>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={whatsappUrl(msg)} target="_blank" rel="noreferrer" className="btn btn-forest"><MessageCircle size={16} aria-hidden /> Send on WhatsApp</a>
          <button className="btn btn-outline-dark" onClick={() => { f.reset(); setSent(null) }}>New request</button>
        </div>
      </div>
    )
  }

  const input = (id, props = {}) => ({ id, className: 'field', value: f.values[id], onChange: f.set(id), 'aria-invalid': Boolean(f.errors[id]), 'aria-describedby': `${id}-err`, ...props })
  return (
    <form onSubmit={submit} noValidate className="grid gap-x-5 sm:grid-cols-2">
      <Field id="name" label="Full name" error={f.errors.name}><input {...input('name', { autoComplete: 'name' })} /></Field>
      <Field id="phone" label="Phone number" error={f.errors.phone}><input {...input('phone', { type: 'tel', inputMode: 'tel', autoComplete: 'tel' })} /></Field>
      <Field id="email" label="Email" error={f.errors.email} className="sm:col-span-2"><input {...input('email', { type: 'email', autoComplete: 'email' })} /></Field>
      <Field id="date" label="Date" error={f.errors.date}><input {...input('date', { type: 'date', min: today() })} /></Field>
      <Field id="time" label="Time" error={f.errors.time}>
        <select {...input('time')}><option value="">Select a time</option>{times.map((t) => <option key={t} value={t}>{label(t)}</option>)}</select>
      </Field>
      <Field id="guests" label="Number of guests" error={f.errors.guests} className="sm:col-span-2"><input {...input('guests', { type: 'number', min: 1, max: 30 })} /></Field>
      <Field id="requests" label="Special requests" className="sm:col-span-2" hint="Optional: occasion, seating, dietary needs."><textarea {...input('requests', { rows: 4 })} /></Field>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-forest w-full sm:w-auto"><CalendarCheck size={16} aria-hidden /> Request a table</button>
        <p className="mt-3 text-xs text-charcoal/55">Submitting sends a booking request only. Your table is not confirmed until the restaurant replies.</p>
      </div>
    </form>
  )
}
