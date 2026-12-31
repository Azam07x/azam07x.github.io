'use client'

import { type FormEvent, useState } from 'react'
import { profile } from '@/lib/portfolio'

// Web3Forms access keys are public by design: they only allow sending to the owner's inbox.
const ACCESS_KEY = 'a3f163fa-8c03-4e61-a0c2-3cfc1ca588b2'

const opportunities = ['Full-time job', 'Internship', 'Freelance', 'Collaboration']

const inputClass =
  'w-full rounded-lg border border-input bg-background px-4 py-3 text-base text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40'

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    data.append('access_key', ACCESS_KEY)
    data.append('subject', `Portfolio: ${data.get('opportunity')} from ${data.get('name')}`)
    setStatus('sending')

    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error(result.message)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 rounded-2xl bg-card p-6 text-card-foreground md:p-8">
      <fieldset>
        <legend className="pb-3 font-medium">What is this about?</legend>
        <div className="flex flex-wrap gap-2">
          {opportunities.map((opportunity, index) => (
            <label
              key={opportunity}
              className="cursor-pointer rounded-full border border-input px-4 py-2.5 has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-3 has-focus-visible:ring-ring/40"
            >
              <input type="radio" name="opportunity" value={opportunity} defaultChecked={index === 0} className="sr-only" />
              {opportunity}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2 font-medium">
          Your name
          <input name="name" required maxLength={100} autoComplete="name" className={inputClass} />
        </label>
        <label className="flex flex-col gap-2 font-medium">
          Email
          <input name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
        </label>
      </div>
      <label className="flex flex-col gap-2 font-medium">
        Company or role (optional)
        <input name="company" maxLength={150} autoComplete="organization" className={inputClass} />
      </label>
      <label className="flex flex-col gap-2 font-medium">
        Message
        <textarea name="message" required maxLength={3000} rows={5} className={inputClass} />
      </label>
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" className="hidden" />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="h-12 rounded-full bg-primary px-6 font-medium text-primary-foreground disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending...' : 'Send message'}
      </button>
      <p role="status" className="leading-relaxed empty:hidden">
        {status === 'sent' && 'Message sent. Azam will reply to your email.'}
        {status === 'error' && `The message was not sent. Try again, or write to ${profile.email}.`}
      </p>
    </form>
  )
}
