'use client'

import * as React from 'react'
import { Hero } from '@/components/site/hero'
import { Section, SectionEyebrow, SectionHeading } from '@/components/ui/section'
import { Button } from '@/components/ui/button'
import { Field, Input, Select, Textarea } from '@/components/ui/input'

export default function InvestorsPage() {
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
      const r = await fetch('/api/investor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await r.json()
      if (!r.ok) throw new Error(data?.message ?? 'Failed')
      setState('done')
      setMsg(
        'Thanks. A Director will respond within three working days under NDA.',
      )
    } catch (err: any) {
      setState('error')
      setMsg(err?.message ?? 'Something went wrong')
    }
  }

  return (
    <>
      <Hero
        eyebrow="Investor Relations"
        title="For qualified investors."
        subtitle="Orsay International is a growing, profitable, privately held company. We engage with qualified institutional and strategic investors under NDA. Access to the data room is granted on a case-by-case basis."
      />

      <Section tone="default" padding="md">
        <div className="mx-auto max-w-3xl">
          <p className="text-lg text-graphite-600 leading-relaxed">
            Orsay is pursuing strategic growth capital to accelerate its digital
            product roadmap, expand its European desk, and scale its pan-India
            delivery footprint. Serious enquiries from private equity, strategic
            investors, and family offices are welcome. Please complete the form
            below; a Director will respond within three working days under NDA.
          </p>
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="max-w-3xl">
          <SectionEyebrow>Request data-room access</SectionEyebrow>
          <SectionHeading className="mt-3">Let us know who you are.</SectionHeading>
        </div>
        <div className="mt-10 rounded-xl border border-graphite-200 bg-white p-8">
          {state === 'done' ? (
            <p className="text-graphite-700">{msg}</p>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
              <Field label="Name" required>
                <Input name="name" required />
              </Field>
              <Field label="Title" required>
                <Input name="title" required />
              </Field>
              <Field label="Firm" required>
                <Input name="firm" required />
              </Field>
              <Field label="Firm website">
                <Input name="website" placeholder="https://" />
              </Field>
              <Field label="Firm AUM / size" required>
                <Select name="aum" required defaultValue="">
                  <option value="" disabled>Select</option>
                  <option>&lt; $250M</option>
                  <option>$250M — $1B</option>
                  <option>$1B — $5B</option>
                  <option>&gt; $5B</option>
                  <option>Family office</option>
                  <option>Strategic / corporate</option>
                </Select>
              </Field>
              <Field label="Country" required>
                <Input name="country" required />
              </Field>
              <div className="md:col-span-2">
                <Field label="Mandate thesis" required>
                  <Textarea name="thesis" required rows={4} />
                </Field>
              </div>
              <div className="md:col-span-2">
                <Field label="Expected engagement" required>
                  <Select name="engagement" required defaultValue="">
                    <option value="" disabled>Select</option>
                    <option>Minority growth equity</option>
                    <option>Control buyout</option>
                    <option>Strategic partnership</option>
                    <option>Exploratory</option>
                  </Select>
                </Field>
              </div>
              <label className="md:col-span-2 flex items-start gap-2 text-sm text-graphite-500">
                <input type="checkbox" name="consent" required className="mt-1" />
                <span>
                  I confirm I am a qualified investor and consent to be
                  contacted under NDA.
                </span>
              </label>
              <div className="md:col-span-2">
                <Button type="submit" size="lg" disabled={state === 'loading'}>
                  {state === 'loading' ? 'Submitting…' : 'Request access'}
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
