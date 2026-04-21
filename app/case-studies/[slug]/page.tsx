import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Hero } from '@/components/site/hero'
import { Section, SectionEyebrow } from '@/components/ui/section'
import { CtaBand } from '@/components/site/cta-band'
import { Button } from '@/components/ui/button'
import { caseStudies, getCaseStudy } from '@/content/case-studies'
import { buildMetadata } from '@/lib/seo'

export async function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const c = getCaseStudy(params.slug)
  if (!c) return {}
  return buildMetadata({
    title: c.title,
    description: c.headline,
    path: `/case-studies/${c.slug}`,
  })
}

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string }
}) {
  const c = getCaseStudy(params.slug)
  if (!c) notFound()

  return (
    <>
      <Hero eyebrow={`${c.industry} · ${c.solution}`} title={c.title} subtitle={c.headline}>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs uppercase tracking-widest text-graphite-300">
          <span>Client: {c.client}</span>
          <span>Geography: {c.geography}</span>
          <span>Year: {c.year}</span>
          <span>{c.readingTime} read</span>
        </div>
      </Hero>

      <Section tone="default" padding="md">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-3">
          {c.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-graphite-200 bg-white p-6 text-center"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                {m.label}
              </p>
              <p className="mt-3 font-display text-3xl text-navy-900">
                {m.value}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="mx-auto max-w-3xl">
          <SectionEyebrow>Challenge</SectionEyebrow>
          <h2 className="mt-3 font-display text-3xl text-navy-900 tracking-display">
            The business problem.
          </h2>
          <p className="mt-5 text-lg text-graphite-600 leading-relaxed">
            {c.challenge}
          </p>
        </div>
      </Section>

      <Section tone="default" padding="md">
        <div className="mx-auto max-w-3xl">
          <SectionEyebrow>Solution</SectionEyebrow>
          <h2 className="mt-3 font-display text-3xl text-navy-900 tracking-display">
            What Orsay proposed.
          </h2>
          <p className="mt-5 text-lg text-graphite-600 leading-relaxed">
            {c.solutionBody}
          </p>
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="mx-auto max-w-3xl">
          <SectionEyebrow>Execution</SectionEyebrow>
          <h2 className="mt-3 font-display text-3xl text-navy-900 tracking-display">
            How we delivered.
          </h2>
          <p className="mt-5 text-lg text-graphite-600 leading-relaxed">
            {c.execution}
          </p>
        </div>
      </Section>

      <Section tone="default" padding="md">
        <div className="mx-auto max-w-3xl">
          <SectionEyebrow>Outcome</SectionEyebrow>
          <h2 className="mt-3 font-display text-3xl text-navy-900 tracking-display">
            What changed.
          </h2>
          <p className="mt-5 text-lg text-graphite-600 leading-relaxed">
            {c.outcome}
          </p>

          {c.quote && (
            <figure className="mt-10 rounded-xl border-l-4 border-gold-500 bg-navy-50 p-8">
              <blockquote className="font-display text-xl italic text-navy-900 md:text-2xl">
                “{c.quote.body}”
              </blockquote>
              <figcaption className="mt-4 text-sm text-graphite-500">
                — {c.quote.attribution}
              </figcaption>
            </figure>
          )}
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
            Related
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button asChild variant="outline">
              <Link href={`/solutions/${c.solutionSlug}`}>
                Solution: {c.solution}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={`/industries/${c.industrySlug}`}>
                Industry: {c.industry}
              </Link>
            </Button>
          </div>
        </div>
      </Section>

      <CtaBand
        heading="Have a similar challenge?"
        body="Send us the outline and we’ll tell you, in a 30-minute call, whether we can help."
        primaryCta={{ label: 'Book a 30-min call', href: '/contact#book' }}
        secondaryCta={{ label: 'More case studies', href: '/case-studies' }}
      />
    </>
  )
}
