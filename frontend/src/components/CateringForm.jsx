import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import Field from './Field'
import { useForm } from '../hooks/useForm'
import { isPhone, required } from '../utils/validators'
import { submitCatering } from '../services/formsService'
import { whatsappUrl } from '../services/orderService'

const today = () => new Date().toISOString().slice(0, 10)
const events = ['Family function', 'Wedding', 'Corporate event', 'Birthday / party', 'Other']
const rules = {
  name: (v) => (required(v) ? '' : 'Please enter your name'),
  phone: (v) => (isPhone(v) ? '' : 'Enter a valid 10-digit mobile number'),
  event: (v) => (required(v) ? '' : 'Select an event type'),
  date: (v) => (!required(v) ? 'Choose the event date' : v < today() ? 'Date cannot be in the past' : ''),
  guests: (v) => (Number(v) >= 10 ? '' : 'Catering enquiries start from 10 guests'),
}

export default function CateringForm() {
  const f = useForm({ name: '', phone: '', event: '', date: '', guests: '', details: '' }, rules)
  const [sent, setSent] = useState(null)
  const submit = async (e) => { e.preventDefault(); if (!f.validate()) return; await submitCatering(f.values); setSent(f.values) }
  if (sent) {
    const msg = `Catering enquiry – The Taste of Kerala\nName: ${sent.name}\nPhone: ${sent.phone}\nEvent: ${sent.event}\nDate: ${sent.date}\nGuests: ${sent.guests}${sent.details ? `\nDetails: ${sent.details}` : ''}`
    return (
      <div role="status" className="border border-gold bg-white p-10 text-center">
        <CheckCircle2 size={40} className="mx-auto text-gold" aria-hidden />
        <h3 className="mt-3 text-3xl text-forest">Enquiry noted</h3>
        <p className="mx-auto mt-3 max-w-md text-charcoal/70">This is an enquiry, not a booking. Send it on WhatsApp so the restaurant can discuss the menu and pricing with you.</p>
        <a href={whatsappUrl(msg)} target="_blank" rel="noreferrer" className="btn btn-forest mt-6">Send on WhatsApp</a>
      </div>
    )
  }
  const p = (id, extra = {}) => ({ id, className: 'field', value: f.values[id], onChange: f.set(id), 'aria-invalid': Boolean(f.errors[id]), 'aria-describedby': `${id}-err`, ...extra })
  return (
    <form onSubmit={submit} noValidate className="grid gap-x-5 sm:grid-cols-2">
      <Field id="name" label="Your name" error={f.errors.name}><input {...p('name', { autoComplete: 'name' })} /></Field>
      <Field id="phone" label="Phone" error={f.errors.phone}><input {...p('phone', { type: 'tel', autoComplete: 'tel' })} /></Field>
      <Field id="event" label="Event type" error={f.errors.event}>
        <select {...p('event')}><option value="">Select</option>{events.map((e) => <option key={e}>{e}</option>)}</select>
      </Field>
      <Field id="date" label="Event date" error={f.errors.date}><input {...p('date', { type: 'date', min: today() })} /></Field>
      <Field id="guests" label="Approx. guests" error={f.errors.guests} className="sm:col-span-2"><input {...p('guests', { type: 'number', min: 10 })} /></Field>
      <Field id="details" label="Menu ideas / details" className="sm:col-span-2"><textarea {...p('details', { rows: 4 })} /></Field>
      <div className="sm:col-span-2"><button className="btn btn-forest" type="submit"><Send size={15} aria-hidden /> Send catering enquiry</button></div>
    </form>
  )
}
