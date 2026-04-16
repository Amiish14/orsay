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
                <Button asChild size="lg" variant={dark ? 'primary' : 'secondary'}>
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
