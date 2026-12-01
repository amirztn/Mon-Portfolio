import { useMemo, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { CheckIcon } from './Icons'

type FieldName = 'name' | 'email' | 'message'
type Values = Record<FieldName, string>
type Errors = Partial<Record<FieldName, string>>
type Status = 'idle' | 'sending' | 'success' | 'error'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT

function validateField(field: FieldName, value: string): string | undefined {
  const v = value.trim()
  switch (field) {
    case 'name':
      if (!v) return 'Le nom est requis.'
      if (v.length < 2) return 'Le nom doit contenir au moins 2 caractères.'
      return undefined
    case 'email':
      if (!v) return "L'adresse e-mail est requise."
      if (!EMAIL_RE.test(v)) return "Format d'e-mail invalide (ex. nom@domaine.fr)."
      return undefined
    case 'message':
      if (!v) return 'Le message est requis.'
      if (v.length < 10) return 'Le message doit contenir au moins 10 caractères.'
      return undefined
  }
}

const emptyValues: Values = { name: '', email: '', message: '' }

export default function ContactForm() {
  const [values, setValues] = useState<Values>(emptyValues)
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<Status>('idle')

  // Validation en temps réel : recalculée à chaque frappe
  const errors = useMemo<Errors>(() => {
    const result: Errors = {}
    ;(Object.keys(values) as FieldName[]).forEach((f) => {
      const err = validateField(f, values[f])
      if (err) result[f] = err
    })
    return result
  }, [values])

  const visibleError = (f: FieldName) => (touched[f] || submitted ? errors[f] : undefined)

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  const onBlur = (f: FieldName) => setTouched((prev) => ({ ...prev, [f]: true }))

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    if (Object.keys(errors).length > 0) return

    setStatus('sending')
    try {
      if (ENDPOINT) {
        // Envoi AJAX (sans rechargement de la page)
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
      } else {
        // Aucun service configuré : on simule l'envoi pour la démonstration
        await new Promise((resolve) => setTimeout(resolve, 800))
      }
      setStatus('success')
      setValues(emptyValues)
      setTouched({})
      setSubmitted(false)
    } catch {
      setStatus('error')
    }
  }

  const fieldClass = (f: FieldName) =>
    `input ${visibleError(f) ? 'border-red-500 focus:border-red-500 dark:border-red-500' : ''}`

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-800 dark:text-slate-200">
          Nom <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={onChange}
          onBlur={() => onBlur('name')}
          aria-invalid={Boolean(visibleError('name'))}
          aria-describedby={visibleError('name') ? 'name-error' : undefined}
          className={fieldClass('name')}
          placeholder="Votre nom"
        />
        {visibleError('name') && (
          <p id="name-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {visibleError('name')}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-800 dark:text-slate-200">
          E-mail <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={onChange}
          onBlur={() => onBlur('email')}
          aria-invalid={Boolean(visibleError('email'))}
          aria-describedby={visibleError('email') ? 'email-error' : undefined}
          className={fieldClass('email')}
          placeholder="vous@exemple.fr"
        />
        {visibleError('email') && (
          <p id="email-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {visibleError('email')}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-800 dark:text-slate-200">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={onChange}
          onBlur={() => onBlur('message')}
          aria-invalid={Boolean(visibleError('message'))}
          aria-describedby={visibleError('message') ? 'message-error' : undefined}
          className={`${fieldClass('message')} resize-y`}
          placeholder="Parlez-moi de votre projet ou de votre offre d'alternance..."
        />
        {visibleError('message') && (
          <p id="message-error" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
            {visibleError('message')}
          </p>
        )}
      </div>

      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto">
        {status === 'sending' ? 'Envoi en cours...' : 'Envoyer le message'}
      </button>

      <div aria-live="polite">
        {status === 'success' && (
          <p
            role="status"
            className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800 animate-fade-up dark:bg-emerald-500/10 dark:text-emerald-300"
          >
            <CheckIcon className="h-4 w-4 shrink-0" />
            Merci ! Votre message a bien été envoyé, je vous répondrai rapidement.
          </p>
        )}
        {status === 'error' && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 animate-fade-up dark:bg-red-500/10 dark:text-red-300"
          >
            Une erreur est survenue pendant l'envoi. Réessayez ou écrivez-moi directement par e-mail.
          </p>
        )}
      </div>
    </form>
  )
}
