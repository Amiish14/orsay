'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function NewsletterForm({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const [email, setEmail] = React.useState('')
  const [state, setState] = React.useState<'idle' | 'loading' | 'done' | 'error'>(
    'idle',
  )
  const [message, setMessage] = React.useState('')

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setState('loading')
    try {
      const r = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await r.json()
      if (!r.ok) throw new Error(data?.message ?? 'Subscription failed')
      setState('done')
      setMessage('Check your inbox — confirm to complete subscription.')
    } catch (err: any) {
      setState('error')
      setMessage(err?.message ?? 'Something went wrong')
    }
  }

  const dark = variant === 'dark'

  if (state === 'done') {
    return (
      <p
        className={cn(
          'text-sm',
          dark ? 'text-graphite-200' : 'text-graphite-500',
        )}
      >
        {message}
      </p>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full max-w-md items-center gap-2"
      aria-label="Subscribe to the India Procurement Monthly"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@company.com"
        className={cn(
          'h-11 flex-1 rounded-md border px-3 text-sm ring-focus',
          dark
            ? 'border-white/10 bg-white/5 text-white placeholder:text-graphite-400'
            : 'border-graphite-200 bg-white text-graphite-900 placeholder:text-graphite-400',
        )}
      />
      <Button type="submit" size="md" variant="primary" disabled={state === 'loading'}>
        {state === 'loading' ? 'Subscribing…' : 'Subscribe'}
      </Button>
    </form>
  )
}
