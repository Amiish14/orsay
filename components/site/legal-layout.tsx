import { Hero } from '@/components/site/hero'
import { Section } from '@/components/ui/section'
import { Prose } from '@/components/site/prose'

export function LegalLayout({
  eyebrow,
  title,
  subtitle,
  lastUpdated,
  children,
}: {
  eyebrow: string
  title: string
  subtitle?: string
  lastUpdated: string
  children: React.ReactNode
}) {
  return (
    <>
      <Hero eyebrow={eyebrow} title={title} subtitle={subtitle} size="sm" />
      <Section tone="default" padding="md">
        <div className="mx-auto max-w-3xl">
          <p className="mb-8 text-sm text-graphite-400">
            Last updated: {lastUpdated}
          </p>
          <Prose>{children}</Prose>
        </div>
      </Section>
    </>
  )
}
