import * as React from 'react'
import { cn } from '@/lib/utils'

export function Prose({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'prose prose-slate max-w-none prose-headings:font-display prose-headings:text-navy-900 prose-headings:tracking-display prose-p:text-graphite-600 prose-a:text-navy-700 prose-a:no-underline hover:prose-a:underline prose-li:text-graphite-600 prose-strong:text-navy-900',
        className,
      )}
    >
      {children}
    </div>
  )
}
