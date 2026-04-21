import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Hero } from '@/components/site/hero'
import {
  Section,
  SectionEyebrow,
  SectionHeading,
} from '@/components/ui/section'
import { Button } from '@/components/ui/button'
import { BulletList } from '@/components/site/bullet-list'
import { CtaBand } from '@/components/site/cta-band'
import { solutions, getSolution } from '@/content/solutions'
import { caseStudies } from '@/content/case-studies'
import { buildMetadata } from '@/lib/seo'

export async function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const s = getSolution(params.slug)
  if (!s) return {}
  return buildMetadata({
    title: s.title,
    description: s.tagline,
    path: `/solutions/${s.slug}`,
  })
}

export default function SolutionDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const s = getSolution(params.slug)
  if (!s) notFound()

  const relatedCase = caseStudies.find((c) => c.solutionSlug === s.slug)

  return (
    <>
      <Hero
        eyebrow={s.eyebrow ?? 'Solutions'}
        title={s.hero.title}
        subtitle={s.hero.subtitle}
        primaryCta={s.hero.primaryCta}
        secondaryCta={s.hero.secondaryCta}
      />

      <Section tone="default" padding="md">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionEyebrow>Who it is for</SectionEyebrow>
            <SectionHeading className="mt-3 text-3xl md:text-4xl">
              Built for these buyers.
            </SectionHeading>
          </div>
          <div className="md:col-span-8">
            <BulletList items={s.whoFor} />
          </div>
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="max-w-3xl">
          <SectionEyebrow>What it does</SectionEyebrow>
          <SectionHeading className="mt-3">Capabilities.</SectionHeading>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {s.whatItDoes.map((f) => (
            <div
              key={f.title}
              className="flex h-full flex-col gap-2 rounded-xl border border-graphite-200 bg-white p-6"
            >
              <h3 className="font-display text-lg text-navy-900">{f.title}</h3>
              <p className="text-sm text-graphite-500 leading-relaxed">
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {s.howItWorks && (
        <Section tone="default" padding="md">
          <div className="max-w-3xl">
            <SectionEyebrow>How it works</SectionEyebrow>
            <SectionHeading className="mt-3">The engagement flow.</SectionHeading>
          </div>
          <ol className="mt-10 space-y-4">
            {s.howItWorks.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-5 rounded-xl border border-graphite-200 bg-white p-6"
              >
                <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-navy-900 font-mono text-sm font-semibold text-gold-400">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-graphite-700">{step}</p>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {s.engagement && (
        <Section tone="muted" padding="md">
          <div className="max-w-3xl">
            <SectionEyebrow>Engagement models</SectionEyebrow>
            <SectionHeading className="mt-3">
              Three ways to partner.
            </SectionHeading>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {s.engagement.map((e) => (
              <div
                key={e.title}
                className="flex h-full flex-col gap-2 rounded-xl border border-graphite-200 bg-white p-6"
              >
                <h3 className="font-display text-lg text-navy-900">
                  {e.title}
                </h3>
                <p className="text-sm text-graphite-500 leading-relaxed">
                  {e.body}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {s.why && (
        <Section tone="default" padding="md">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <SectionEyebrow>Why Orsay</SectionEyebrow>
              <SectionHeading className="mt-3 text-3xl md:text-4xl">
                What you get that others don’t.
              </SectionHeading>
            </div>
            <div className="md:col-span-8">
              <BulletList items={s.why} />
            </div>
          </div>
        </Section>
      )}

      {s.security && (
        <Section tone="muted" padding="md">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <SectionEyebrow>Security & compliance</SectionEyebrow>
              <SectionHeading className="mt-3 text-3xl md:text-4xl">
                Audit-ready by design.
              </SectionHeading>
            </div>
            <div className="md:col-span-8">
              <BulletList items={s.security} tone="navy" />
            </div>
          </div>
        </Section>
      )}

      {relatedCase && (
        <Section tone="default" padding="md">
          <div className="rounded-2xl border border-graphite-200 bg-navy-900 p-10 text-white">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-400">
              Related case study
            </p>
            <h3 className="mt-3 font-display text-2xl md:text-3xl">
              {relatedCase.title}
            </h3>
            <p className="mt-3 max-w-2xl text-graphite-200">
              {relatedCase.headline}
            </p>
            <div className="mt-6">
              <Button asChild variant="primary">
                <Link href={`/case-studies/${relatedCase.slug}`}>
                  Read the story
                </Link>
              </Button>
            </div>
          </div>
        </Section>
      )}

      <CtaBand
        heading={`Ready to talk ${s.title}?`}
        body="Tell us the category, volume, or outcome you’re targeting. We’ll tell you — in a 30-minute call — whether we can help."
        primaryCta={{ label: 'Book a 30-min call', href: '/contact#book' }}
        secondaryCta={{ label: 'See case studies', href: '/case-studies' }}
      />
    </>
  )
}
