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
  const goldFill = tone === 'dark' ? '#D9B94A' : '#C9A227'

  return (
    <Link
      href="/"
      aria-label="Orsay International home"
      className={cn('flex items-center gap-2.5 ring-focus rounded-sm group', className)}
    >
      {/* Orsay monogram — compass-rose "O" representing global connectivity */}
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <rect
          width="36"
          height="36"
          rx="8"
          className={tone === 'dark' ? 'fill-white/10' : 'fill-navy-900'}
        />
        <circle cx="18" cy="18" r="10" stroke={goldFill} strokeWidth="1.8" fill="none" />
        <path d="M18 9v18M9 18h18" stroke={goldFill} strokeWidth="0.6" opacity="0.5" />
        <path d="M18 14l4 4-4 4-4-4z" fill={goldFill} opacity="0.9" />
        <circle cx="18" cy="9.5" r="1.2" fill={goldFill} />
        <circle cx="18" cy="26.5" r="1.2" fill={goldFill} />
        <circle cx="9.5" cy="18" r="1.2" fill={goldFill} />
        <circle cx="26.5" cy="18" r="1.2" fill={goldFill} />
      </svg>
      <div className="flex flex-col leading-none">
        <span className={cn('font-display text-lg font-semibold', primary)}>
          Orsay
        </span>
        <span className={cn('font-display text-[11px] font-medium tracking-[0.12em] uppercase', accent)}>
          International
        </span>
      </div>
    </Link>
  )
}
