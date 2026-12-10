import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import Field from './Field'
import { useForm } from '../hooks/useForm'
import { isEmail, isPhone, required } from '../utils/validators'
import { submitContact } from '../services/formsService'

const rules = {
  name: (v) => (required(v) ? '' : 'Please enter your name'),
  phone: (v) => (isPhone(v) ? '' : 'Enter a valid 10-digit mobile number'),
  email: (v) => (!required(v) || isEmail(v) ? '' : 'Enter a valid email address'),
  message: (v) => (String(v).trim().length >= 10 ? '' : 'Please write at least 10 characters'),
}

export default function ContactForm() {
  const f = useForm({ name: '', phone: '', email: '', message: '' }, rules)
  const [done, setDone] = useState(false)
  const submit = async (e) => { e.preventDefault(); if (!f.validate()) return; await submitContact(f.values); setDone(true) }
  if (done) return (
    <div role="status" className="border border-gold bg-white p-10 text-center">
      <CheckCircle2 size={40} className="mx-auto text-gold" aria-hidden />
      <h3 className="mt-3 text-3xl text-forest">Message noted</h3>
      <p className="mt-3 text-charcoal/70">Thanks, {f.values.name}. For anything urgent, please call us directly.</p>
      <button className="btn btn-outline-dark mt-6" onClick={() => { f.reset(); setDone(false) }}>Send another</button>
    </div>
  )
  const p = (id, extra = {}) => ({ id, className: 'field', value: f.values[id], onChange: f.set(id), 'aria-invalid': Boolean(f.errors[id]), 'aria-describedby': `${id}-err`, ...extra })
  return (
    <form onSubmit={submit} noValidate className="grid gap-x-5 sm:grid-cols-2">
      <Field id="name" label="Your name" error={f.errors.name}><input {...p('name', { autoComplete: 'name' })} /></Field>
      <Field id="phone" label="Phone" error={f.errors.phone}><input {...p('phone', { type: 'tel', autoComplete: 'tel' })} /></Field>
      <Field id="email" label="Email (optional)" error={f.errors.email} className="sm:col-span-2"><input {...p('email', { type: 'email', autoComplete: 'email' })} /></Field>
      <Field id="message" label="Message" error={f.errors.message} className="sm:col-span-2"><textarea {...p('message', { rows: 5 })} /></Field>
      <div className="sm:col-span-2"><button className="btn btn-forest" type="submit"><Send size={15} aria-hidden /> Send enquiry</button></div>
    </form>
  )
}
