import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Hero } from '@/components/site/hero'
import { Section, SectionEyebrow, SectionHeading } from '@/components/ui/section'
import { BulletList } from '@/components/site/bullet-list'
import { CtaBand } from '@/components/site/cta-band'
import { Button } from '@/components/ui/button'
import { industries, getIndustry } from '@/content/industries'
import { caseStudies } from '@/content/case-studies'
import { buildMetadata } from '@/lib/seo'

export async function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const i = getIndustry(params.slug)
  if (!i) return {}
  return buildMetadata({
    title: i.title,
    description: i.tagline,
    path: `/industries/${i.slug}`,
  })
}

export default function IndustryDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const i = getIndustry(params.slug)
  if (!i) notFound()
  const related = caseStudies.filter((c) => c.industrySlug === i.slug)

  return (
    <>
      <Hero eyebrow="Industry" title={i.title} subtitle={i.tagline} />

      <Section tone="default" padding="md">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionEyebrow>Overview</SectionEyebrow>
            <SectionHeading className="mt-3 text-3xl md:text-4xl">
              How we work in {i.title.toLowerCase()}.
            </SectionHeading>
          </div>
          <div className="md:col-span-7">
            <p className="text-lg text-graphite-600 leading-relaxed">
              {i.body}
            </p>
            <div className="mt-8">
              <BulletList items={i.highlights} />
            </div>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="muted" padding="md">
          <div className="max-w-3xl">
            <SectionEyebrow>Case studies</SectionEyebrow>
            <SectionHeading className="mt-3">Work in this sector.</SectionHeading>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((c) => (
              <Link
                key={c.slug}
                href={`/case-studies/${c.slug}`}
                className="group flex h-full flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-6 transition hover:border-navy-500/30 hover:shadow-card-md"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                  {c.solution}
                </p>
                <h3 className="font-display text-lg text-navy-900 group-hover:text-navy-500">
                  {c.title}
                </h3>
                <p className="text-sm text-graphite-500">{c.headline}</p>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <CtaBand
        heading={`Working in ${i.title}? Let’s compare notes.`}
        body="Share the component, category, or operation you’re trying to solve — we’ll tell you if we can help, in one call."
        primaryCta={{ label: 'Book a 30-min call', href: '/contact#book' }}
        secondaryCta={{ label: 'Explore solutions', href: '/solutions' }}
      />
    </>
  )
}
