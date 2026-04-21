import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'

export function CtaBand({
  heading,
  body,
  primaryCta,
  secondaryCta,
}: {
  heading: string
  body: string
  primaryCta?: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
}) {
  return (
    <section className="relative bg-navy-900 text-white overflow-hidden">
      {/* Subtle geometric accent */}
      <div aria-hidden className="absolute inset-0 bg-hero-grid opacity-15 [background-size:20px_20px]" />
      <div aria-hidden className="absolute -right-24 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-gold-500/5 blur-3xl" />
      <Container className="relative">
        <div className="flex flex-col gap-6 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl md:text-4xl text-white tracking-display">
              {heading}
            </h2>
            <p className="mt-4 text-graphite-200 md:text-lg">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {primaryCta && (
              <Button asChild size="lg" variant="primary">
                <Link href={primaryCta.href}>{primaryCta.label}</Link>
              </Button>
            )}
            {secondaryCta && (
              <Button asChild size="lg" variant="onDark">
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
