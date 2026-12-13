import { useRef, useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import Button from './Button.jsx'
import { validateContact } from '../lib/validate.js'
import { FORM_ID, PROFILE } from '../data/profile.js'

const EMPTY = { name: '', email: '', subject: '', message: '' }

const FIELD =
  'w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition focus:border-accent'

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  )
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [feedback, setFeedback] = useState('')
  const honeypot = useRef(null)

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onBlur = (e) => {
    const found = validateContact(values)
    const { name } = e.target
    setErrors((er) => ({ ...er, [name]: found[name] }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    if (status === 'loading') return

    const found = validateContact(values)
    setErrors(found)
    if (Object.keys(found).length) {
      setStatus('idle')
      setFeedback('')
      const first = Object.keys(found)[0]
      document.getElementById(`cf-${first}`)?.focus()
      return
    }

    // Bots fill hidden fields; humans never see this one.
    if (honeypot.current?.value) return

    if (!FORM_ID) {
      setStatus('error')
      setFeedback(
        `The contact form is not connected yet, so your message was not sent. Please email ${PROFILE.email} or message me on WhatsApp.`,
      )
      return
    }

    setStatus('loading')
    setFeedback('')
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 15000)

    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          _replyto: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
        signal: controller.signal,
      })

      // Only a confirmed 2xx response counts as success.
      if (res.ok) {
        setStatus('success')
        setFeedback('Thank you. Your message was sent and I will get back to you soon.')
        setValues(EMPTY)
        setErrors({})
        return
      }

      let detail = ''
      try {
        const data = await res.json()
        detail = data?.errors?.map((x) => x.message).join(' ') || ''
      } catch {
        /* response had no JSON body */
      }
      setStatus('error')
      setFeedback(
        `${detail || 'Something went wrong while sending your message.'} Please try again, or email ${PROFILE.email}.`,
      )
    } catch (err) {
      setStatus('error')
      setFeedback(
        err?.name === 'AbortError'
          ? `The request timed out. Please try again, or email ${PROFILE.email}.`
          : `Network error, your message was not sent. Please check your connection or email ${PROFILE.email}.`,
      )
    } finally {
      clearTimeout(timer)
    }
  }

  const aria = (name) => ({
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `cf-${name}-error` : undefined,
  })

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="cf-name" label="Full Name" error={errors.name}>
          <input id="cf-name" name="name" type="text" autoComplete="name" value={values.name} onChange={onChange} onBlur={onBlur} className={FIELD} placeholder="Your full name" {...aria('name')} />
        </Field>
        <Field id="cf-email" label="Email Address" error={errors.email}>
          <input id="cf-email" name="email" type="email" autoComplete="email" value={values.email} onChange={onChange} onBlur={onBlur} className={FIELD} placeholder="you@example.com" {...aria('email')} />
        </Field>
      </div>
      <Field id="cf-subject" label="Subject" error={errors.subject}>
        <input id="cf-subject" name="subject" type="text" value={values.subject} onChange={onChange} onBlur={onBlur} className={FIELD} placeholder="How can I help?" {...aria('subject')} />
      </Field>
      <Field id="cf-message" label="Message" error={errors.message}>
        <textarea id="cf-message" name="message" rows={5} value={values.message} onChange={onChange} onBlur={onBlur} className={`${FIELD} resize-y`} placeholder="Write your message here..." {...aria('message')} />
      </Field>

      {/* Honeypot: hidden from people and screen readers */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input ref={honeypot} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Button type="submit" disabled={status === 'loading'} className="w-full sm:w-auto">
        {status === 'loading' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Send Message
          </>
        )}
      </Button>

      <div role="status" aria-live="polite">
        {status === 'success' && (
          <p className="flex items-start gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            {feedback}
          </p>
        )}
        {status === 'error' && (
          <p className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            {feedback}
          </p>
        )}
      </div>
    </form>
  )
}
