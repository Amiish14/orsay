import * as React from 'react'
import { cn } from '@/lib/utils'
import { Container } from './container'

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  tone?: 'default' | 'muted' | 'navy' | 'accent'
  padding?: 'sm' | 'md' | 'lg'
  bleed?: boolean
  pattern?: 'none' | 'grid' | 'dots'
  divider?: 'none' | 'wave' | 'angle'
}

const tones: Record<NonNullable<SectionProps['tone']>, string> = {
  default: 'bg-white text-graphite-700',
  muted: 'bg-section-cool text-graphite-700',
  navy: 'bg-hero text-white',
  accent: 'bg-navy-900 text-white',
}

const paddings: Record<NonNullable<SectionProps['padding']>, string> = {
  sm: 'py-12 md:py-16',
  md: 'py-16 md:py-24',
  lg: 'py-20 md:py-32',
}

const patterns: Record<NonNullable<SectionProps['pattern']>, string> = {
  none: '',
  grid: 'bg-pattern-grid',
  dots: 'bg-pattern-dots',
}

const dividers: Record<NonNullable<SectionProps['divider']>, string> = {
  none: '',
  wave: 'section-divider-wave',
  angle: 'section-divider-angle',
}

export function Section({
  className,
  tone = 'default',
  padding = 'md',
  bleed = false,
  pattern = 'none',
  divider = 'none',
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        tones[tone],
        paddings[padding],
        patterns[pattern],
        dividers[divider],
        className,
      )}
      {...props}
    >
      {bleed ? children : <Container>{children}</Container>}
    </section>
  )
}

export function SectionEyebrow({
  children,
  className,
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('eyebrow', className)}>{children}</p>
}

export function SectionHeading({
  children,
  className,
  as: As = 'h2',
}: {
  children: React.ReactNode
  className?: string
  as?: 'h1' | 'h2' | 'h3'
}) {
  return (
    <As
      className={cn(
        'font-display text-3xl text-balance md:text-4xl lg:text-5xl tracking-display',
        className,
      )}
    >
      {children}
    </As>
  )
}

export function SectionLede({
  children,
  className,
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        'max-w-2xl text-lg text-graphite-500 md:text-xl leading-relaxed text-balance',
        className,
      )}
    >
      {children}
    </p>
  )
}
