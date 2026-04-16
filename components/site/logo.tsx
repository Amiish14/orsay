import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({
  tone = 'light',
  className,
}: {
  tone?: 'light' | 'dark'
  className?: string
}) {
  const primary = tone === 'dark' ? 'text-white' : 'text-navy-900'
  const accent = tone === 'dark' ? 'text-gold-400' : 'text-gold-500'

  return (
    <Link
      href="/"
      aria-label="Orsay International home"
      className={cn('flex items-center gap-2 ring-focus rounded-sm', className)}
    >
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          width="32"
          height="32"
          rx="6"
          className={tone === 'dark' ? 'fill-white/10' : 'fill-navy-900'}
        />
        <path
          d="M9 22V10h5.5a4.5 4.5 0 0 1 2.8 8l3.2 4h-3.3l-2.9-3.6H11V22H9zm2-5.4h3.5a2.6 2.6 0 0 0 0-5.2H11v5.2z"
          className={tone === 'dark' ? 'fill-gold-400' : 'fill-gold-500'}
        />
      </svg>
      <span className={cn('font-display text-lg font-semibold leading-none', primary)}>
        Orsay <span className={accent}>International</span>
      </span>
    </Link>
  )
}
