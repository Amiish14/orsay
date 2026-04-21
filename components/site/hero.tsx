import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { cn } from '@/lib/utils'

export interface HeroProps {
  eyebrow?: string
  title: React.ReactNode
  subtitle?: React.ReactNode
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  size?: 'sm' | 'md' | 'lg'
  children?: React.ReactNode
}

function HeroGlobe() {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full opacity-20 md:opacity-30"
      aria-hidden="true"
    >
      {/* Outer ring */}
      <circle cx="200" cy="200" r="160" stroke="#C9A227" strokeWidth="0.8" opacity="0.4" />
      <circle cx="200" cy="200" r="120" stroke="#C9A227" strokeWidth="0.6" opacity="0.3" />
      <circle cx="200" cy="200" r="80" stroke="#C9A227" strokeWidth="0.5" opacity="0.25" />
      {/* Latitude lines (ellipses) */}
      <ellipse cx="200" cy="200" rx="160" ry="60" stroke="#C9A227" strokeWidth="0.5" opacity="0.25" />
      <ellipse cx="200" cy="200" rx="160" ry="110" stroke="#C9A227" strokeWidth="0.5" opacity="0.2" />
      {/* Longitude lines */}
      <ellipse cx="200" cy="200" rx="60" ry="160" stroke="#C9A227" strokeWidth="0.5" opacity="0.25" />
      <ellipse cx="200" cy="200" rx="110" ry="160" stroke="#C9A227" strokeWidth="0.5" opacity="0.2" />
      {/* Cross axes */}
      <line x1="40" y1="200" x2="360" y2="200" stroke="#C9A227" strokeWidth="0.4" opacity="0.15" />
      <line x1="200" y1="40" x2="200" y2="360" stroke="#C9A227" strokeWidth="0.4" opacity="0.15" />
      {/* Accent nodes — connection points */}
      <circle cx="120" cy="140" r="3" fill="#C9A227" opacity="0.6" />
      <circle cx="260" cy="170" r="4" fill="#C9A227" opacity="0.7" />
      <circle cx="180" cy="280" r="3" fill="#C9A227" opacity="0.5" />
      <circle cx="300" cy="240" r="3.5" fill="#C9A227" opacity="0.6" />
      <circle cx="100" cy="220" r="2.5" fill="#C9A227" opacity="0.4" />
      <circle cx="230" cy="120" r="3" fill="#C9A227" opacity="0.5" />
      {/* Connection lines between nodes */}
      <line x1="120" y1="140" x2="260" y2="170" stroke="#C9A227" strokeWidth="0.6" opacity="0.3" />
      <line x1="260" y1="170" x2="300" y2="240" stroke="#C9A227" strokeWidth="0.6" opacity="0.25" />
      <line x1="300" y1="240" x2="180" y2="280" stroke="#C9A227" strokeWidth="0.6" opacity="0.25" />
      <line x1="180" y1="280" x2="100" y2="220" stroke="#C9A227" strokeWidth="0.6" opacity="0.2" />
      <line x1="100" y1="220" x2="120" y2="140" stroke="#C9A227" strokeWidth="0.6" opacity="0.2" />
      <line x1="230" y1="120" x2="260" y2="170" stroke="#C9A227" strokeWidth="0.6" opacity="0.3" />
      {/* Outer decorative arcs */}
      <path d="M80 100 A 140 140 0 0 1 320 100" stroke="#C9A227" strokeWidth="0.4" fill="none" opacity="0.15" />
      <path d="M80 300 A 140 140 0 0 0 320 300" stroke="#C9A227" strokeWidth="0.4" fill="none" opacity="0.15" />
    </svg>
  )
}

export function Hero({
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  tone = 'dark',
  align = 'left',
  size = 'md',
  children,
}: HeroProps) {
  const dark = tone === 'dark'
  const padding = {
    sm: 'py-16 md:py-20',
    md: 'py-20 md:py-28',
    lg: 'py-24 md:py-36',
  }[size]

  return (
    <section
      className={cn(
        'relative overflow-hidden',
        dark ? 'bg-hero text-white' : 'bg-white text-navy-900',
        padding,
      )}
    >
      {dark && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-hero-grid opacity-30 [background-size:24px_24px]"
        />
      )}
      {/* Globe illustration on right side for large heroes */}
      {dark && size === 'lg' && (
        <div
          aria-hidden="true"
          className="absolute -right-20 top-1/2 hidden h-[500px] w-[500px] -translate-y-1/2 md:block lg:right-0 lg:h-[600px] lg:w-[600px]"
        >
          <HeroGlobe />
        </div>
      )}
      <Container className="relative">
        <div
          className={cn(
            'flex flex-col gap-6',
            align === 'center' && 'items-center text-center mx-auto max-w-3xl',
            align === 'left' && 'max-w-3xl',
          )}
        >
          {eyebrow && (
            <p
              className={cn(
                'eyebrow',
                dark && 'text-gold-400',
              )}
            >
              {eyebrow}
            </p>
          )}
          <h1
            className={cn(
              'font-display text-4xl leading-[1.05] tracking-display md:text-5xl lg:text-6xl text-balance',
              dark ? 'text-white' : 'text-navy-900',
            )}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={cn(
                'text-lg md:text-xl max-w-2xl text-balance',
                dark ? 'text-graphite-200' : 'text-graphite-500',
              )}
            >
              {subtitle}
            </p>
          )}
          {(primaryCta || secondaryCta) && (
            <div className="mt-2 flex flex-wrap gap-3">
              {primaryCta && (
                <Button asChild size="lg" variant={dark ? 'primary' : 'secondary'} className="btn-lift">
                  <Link href={primaryCta.href}>{primaryCta.label}</Link>
                </Button>
              )}
              {secondaryCta && (
                <Button
                  asChild
                  size="lg"
                  variant={dark ? 'onDark' : 'outline'}
                >
                  <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
                </Button>
              )}
            </div>
          )}
          {children}
        </div>
      </Container>
    </section>
  )
}
