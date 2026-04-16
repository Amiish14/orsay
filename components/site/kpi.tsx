'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface Kpi {
  value: string
  label: string
}

export function KpiStrip({ items, className }: { items: Kpi[]; className?: string }) {
  return (
    <dl
      className={cn(
        'grid grid-cols-2 gap-8 border-y border-white/10 py-10 md:grid-cols-4',
        className,
      )}
    >
      {items.map((k) => (
        <div key={k.label}>
          <dt className="text-xs font-semibold uppercase tracking-widest text-gold-400">
            {k.label}
          </dt>
          <dd className="mt-2 font-display text-3xl text-white md:text-4xl">
            {k.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function CertStrip({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium uppercase tracking-widest text-graphite-300">
      {items.map((c, i) => (
        <React.Fragment key={c}>
          <span>{c}</span>
          {i < items.length - 1 && (
            <span className="h-1 w-1 rounded-full bg-white/20" aria-hidden />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}
