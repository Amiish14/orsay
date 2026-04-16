import Link from 'next/link'
import { ArrowUpRight, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FeatureCard({
  icon: Icon,
  eyebrow,
  title,
  body,
  href,
  className,
}: {
  icon?: LucideIcon
  eyebrow?: string
  title: string
  body: string
  href?: string
  className?: string
}) {
  const content = (
    <div
      className={cn(
        'group flex h-full flex-col gap-4 rounded-xl border border-graphite-200 bg-white p-6 shadow-card-sm transition hover:border-navy-500/30 hover:shadow-card-md',
        className,
      )}
    >
      {Icon && (
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-navy-50 text-navy-700">
          <Icon className="h-5 w-5" aria-hidden />
        </div>
      )}
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
          {eyebrow}
        </p>
      )}
      <h3 className="font-display text-xl text-navy-900">{title}</h3>
      <p className="text-sm text-graphite-500 leading-relaxed">{body}</p>
      {href && (
        <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-navy-700 group-hover:text-navy-900">
          Read more <ArrowUpRight className="h-4 w-4" />
        </span>
      )}
    </div>
  )

  return href ? <Link href={href}>{content}</Link> : content
}
