'use client'

import * as React from 'react'
import { Hero } from '@/components/site/hero'
import { Section, SectionEyebrow, SectionHeading } from '@/components/ui/section'
import { Button } from '@/components/ui/button'
import { Field, Input, Select, Textarea } from '@/components/ui/input'

const tracks = [
  {
    title: 'Referral Partners',
    body: 'Introduce qualified opportunities, earn a fee on closed business.',
  },
  {
    title: 'Co-delivery Partners',
    body: 'Deliver jointly on larger engagements, share revenue on agreed scopes.',
  },
  {
    title: 'Technology Resellers',
    body: 'Licence eSourcing Pro and Proconnect modules under Orsay partner agreement.',
  },
]

export default function PartnersProgrammePage() {
  const [state, setState] = React.useState<'idle' | 'loading' | 'done' | 'error'>(
    'idle',
  )
  const [msg, setMsg] = React.useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('loading')
    const fd = new FormData(e.currentTarget)
    const body = Object.fromEntries(fd.entries())
    try {
      const r = await fetch('/api/partner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await r.json()
      if (!r.ok) throw new Error(data?.message ?? 'Failed')
      setState('done')
      setMsg('Thanks — a Director will review and respond within five working days.')
    } catch (err: any) {
      setState('error')
      setMsg(err?.message ?? 'Something went wrong')
    }
  }

  return (
    <>
      <Hero
        eyebrow="Partners"
        title="Partner with Orsay on the India opportunity."
        subtitle="A structured channel programme for consulting firms, technology resellers, and regional specialists who want to extend Orsay’s reach — and share in the outcome."
      />

      <Section tone="default" padding="md">
        <div className="max-w-3xl">
          <SectionEyebrow>Three tracks</SectionEyebrow>
          <SectionHeading className="mt-3">Pick the track that fits.</SectionHeading>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tracks.map((t) => (
            <div
              key={t.title}
              className="flex h-full flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-6"
            >
              <h3 className="font-display text-lg text-navy-900">{t.title}</h3>
              <p className="text-sm text-graphite-500 leading-relaxed">{t.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="max-w-3xl">
          <SectionEyebrow>Apply</SectionEyebrow>
          <SectionHeading className="mt-3">
            Tell us about your firm.
          </SectionHeading>
        </div>
        <div className="mt-10 rounded-xl border border-graphite-200 bg-white p-8">
          {state === 'done' ? (
            <p className="text-graphite-700">{msg}</p>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
              <Field label="Company" required>
                <Input name="company" required />
              </Field>
              <Field label="Country" required>
                <Input name="country" required />
              </Field>
              <Field label="Website">
                <Input name="website" placeholder="https://" />
              </Field>
              <Field label="Partnership interest" required>
                <Select name="track" required defaultValue="">
                  <option value="" disabled>
                    Select
                  </option>
                  {tracks.map((t) => (
                    <option key={t.title} value={t.title}>
                      {t.title}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Your name" required>
                <Input name="name" required />
              </Field>
              <Field label="Email" required>
                <Input type="email" name="email" required />
              </Field>
              <div className="md:col-span-2">
                <Field label="Your current client base">
                  <Textarea name="clientBase" rows={4} />
                </Field>
              </div>
              <label className="md:col-span-2 flex items-start gap-2 text-sm text-graphite-500">
                <input type="checkbox" name="consent" required className="mt-1" />
                <span>
                  I consent to Orsay contacting me regarding this application.
                </span>
              </label>
              <div className="md:col-span-2">
                <Button type="submit" size="lg" disabled={state === 'loading'}>
                  {state === 'loading' ? 'Submitting…' : 'Submit application'}
                </Button>
                {state === 'error' && (
                  <p className="mt-2 text-sm text-danger">{msg}</p>
                )}
              </div>
            </form>
          )}
        </div>
      </Section>
    </>
  )
}
