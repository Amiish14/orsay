'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Field, Input, Textarea } from '@/components/ui/input'

export function JobApplicationForm({ role }: { role: string }) {
  const [state, setState] = React.useState<'idle' | 'loading' | 'done' | 'error'>(
    'idle',
  )
  const [message, setMessage] = React.useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('loading')
    const form = e.currentTarget
    const fd = new FormData(form)
    fd.set('role', role)
    try {
      const r = await fetch('/api/jobs/apply', {
        method: 'POST',
        body: fd,
      })
      const data = await r.json()
      if (!r.ok) throw new Error(data?.message ?? 'Failed')
      setState('done')
      setMessage(
        'Thanks — we’ll review your application and respond within ten working days.',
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
      <Field label="Email" required>
        <Input type="email" name="email" required autoComplete="email" />
      </Field>
      <Field label="Phone" required>
        <Input type="tel" name="phone" required autoComplete="tel" />
      </Field>
      <Field label="LinkedIn URL">
        <Input name="linkedin" placeholder="https://linkedin.com/in/…" />
      </Field>
      <Field label="Notice period">
        <Input name="notice" placeholder="30 days" />
      </Field>
      <Field label="Expected CTC">
        <Input name="ctc" placeholder="e.g. ₹XX lakh" />
      </Field>
      <div className="md:col-span-2">
        <Field label="Cover note" required>
          <Textarea
            name="note"
            required
            rows={4}
            placeholder="What would you want to own here, and why?"
          />
        </Field>
      </div>
      <div className="md:col-span-2">
        <Field label="CV (PDF)" required hint="Max 5 MB">
          <input
            type="file"
            name="cv"
            accept="application/pdf"
            required
            className="block w-full text-sm text-graphite-700 file:mr-4 file:rounded-md file:border file:border-graphite-200 file:bg-graphite-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-navy-700 hover:file:bg-graphite-100"
          />
        </Field>
      </div>
      <label className="md:col-span-2 flex items-start gap-2 text-sm text-graphite-500">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>
          I consent to Orsay processing my application under its{' '}
          <a href="/privacy" className="underline">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      <div className="md:col-span-2">
        <Button type="submit" size="lg" disabled={state === 'loading'}>
          {state === 'loading' ? 'Submitting…' : 'Submit application'}
        </Button>
        {state === 'error' && (
          <p className="mt-2 text-sm text-danger">{message}</p>
        )}
      </div>
    </form>
  )
}
