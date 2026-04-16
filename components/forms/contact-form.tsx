'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Field, Input, Select, Textarea } from '@/components/ui/input'

const topics = [
  'Sourcing',
  'eSourcing Pro',
  'Digital',
  'Partnership',
  'Careers',
  'Media',
  'Other',
] as const

export function ContactForm() {
  const [state, setState] = React.useState<'idle' | 'loading' | 'done' | 'error'>(
    'idle',
  )
  const [message, setMessage] = React.useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('loading')
    const form = e.currentTarget
    const fd = new FormData(form)
    const body = Object.fromEntries(fd.entries())
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await r.json()
      if (!r.ok) throw new Error(data?.message ?? 'Failed')
      setState('done')
      setMessage(
        'Thanks — a Director or regional lead will respond within one working day.',
      )
      form.reset()
    } catch (err: any) {
      setState('error')
      setMessage(err?.message ?? 'Something went wrong')
    }
  }

  if (state === 'done') {
    return (
      <div className="rounded-lg border border-success/30 bg-success/5 p-5 text-sm text-graphite-700">
        {message}
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Field label="Full name" required>
        <Input name="name" required autoComplete="name" />
      </Field>
      <Field label="Work email" required>
        <Input type="email" name="email" required autoComplete="email" />
      </Field>
      <Field label="Company" required>
        <Input name="company" required autoComplete="organization" />
      </Field>
      <Field label="Country" required>
        <Input name="country" required autoComplete="country-name" />
      </Field>
      <div className="md:col-span-2">
        <Field label="Topic" required>
          <Select name="topic" required defaultValue="">
            <option value="" disabled>
              Select a topic
            </option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <div className="md:col-span-2">
        <Field label="Your message" required>
          <Textarea name="message" required rows={5} />
        </Field>
      </div>
      <label className="md:col-span-2 flex items-start gap-2 text-sm text-graphite-500">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>
          I agree that Orsay may contact me about this enquiry. I have read the{' '}
          <a href="/privacy" className="underline">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      <div className="md:col-span-2">
        <Button type="submit" size="lg" disabled={state === 'loading'}>
          {state === 'loading' ? 'Sending…' : 'Send message'}
        </Button>
        {state === 'error' && (
          <p className="mt-2 text-sm text-danger">{message}</p>
        )}
      </div>
    </form>
  )
}
