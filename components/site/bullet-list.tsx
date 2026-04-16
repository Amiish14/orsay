import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export function BulletList({
  items,
  className,
  tone = 'gold',
}: {
  items: (string | { title: string; body?: string })[]
  className?: string
  tone?: 'gold' | 'navy'
}) {
  const bulletColor =
    tone === 'gold'
      ? 'text-gold-500'
      : 'text-navy-700'
  return (
    <ul className={cn('space-y-3 text-graphite-600', className)}>
      {items.map((item, i) => {
        const isObj = typeof item === 'object'
        return (
          <li key={i} className="flex items-start gap-3">
            <Check
              className={cn('mt-1 h-4 w-4 flex-shrink-0', bulletColor)}
              aria-hidden
            />
            <div>
              <p className="text-graphite-800">
                {isObj ? <strong>{item.title}</strong> : item}
                {isObj && item.body ? (
                  <>
                    {' — '}
                    <span className="text-graphite-500">{item.body}</span>
                  </>
                ) : null}
              </p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
