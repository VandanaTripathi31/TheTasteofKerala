import { useState } from 'react'
import { useForm } from '../hooks/useForm'
import { isEmail } from '../utils/validators'
import { subscribeNewsletter } from '../services/formsService'

export default function NewsletterForm() {
  const f = useForm({ email: '' }, { email: (v) => (isEmail(v) ? '' : 'Please enter a valid email address') })
  const [done, setDone] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    if (!f.validate()) return
    await subscribeNewsletter(f.values)
    setDone(true)
  }
  if (done) return <p role="status" className="font-serif text-2xl text-ivory">Thank you. We&rsquo;ll keep you posted on offers.</p>
  return (
    <form onSubmit={submit} noValidate className="flex w-full max-w-lg flex-col gap-3 sm:flex-row">
      <div className="flex-1">
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input id="nl-email" type="email" className="field" placeholder="Your email address" value={f.values.email} onChange={f.set('email')} aria-invalid={Boolean(f.errors.email)} aria-describedby="nl-err" autoComplete="email" />
        <p id="nl-err" role="alert" className="mt-1 min-h-5 text-xs text-[#ffb3a7]">{f.errors.email}</p>
      </div>
      <button className="btn btn-gold h-[50px]" type="submit">Subscribe</button>
    </form>
  )
}
