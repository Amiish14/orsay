import Link from 'next/link'
import { cn } from '@/lib/utils'

export function PillarCard({
  index,
  title,
  body,
  points,
  href,
  className,
}: {
  index: string
  title: string
  body: string
  points?: string[]
  href?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        'relative flex h-full flex-col gap-5 rounded-xl border border-graphite-200 bg-white p-8 shadow-card-sm card-lift overflow-hidden',
        className,
      )}
    >
      {/* Gold accent bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-semibold text-gold-600">
          {index}
        </span>
        <span className="h-px flex-1 bg-graphite-200" aria-hidden />
      </div>
      <h3 className="font-display text-2xl text-navy-900 tracking-display">
        {title}
      </h3>
      <p className="text-graphite-500 leading-relaxed">{body}</p>
      {points && (
        <ul className="mt-2 space-y-2 text-sm text-graphite-700">
          {points.map((p) => (
            <li key={p} className="flex gap-2">
              <span
                className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold-500"
                aria-hidden
              />
              {p}
            </li>
          ))}
        </ul>
      )}
      {href && (
        <Link
          href={href}
          className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-navy-700 hover:text-navy-500"
        >
          Explore →
        </Link>
      )}
    </div>
  )
}
