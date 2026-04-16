import Link from 'next/link'
import { Hero } from '@/components/site/hero'
import { Section, SectionEyebrow, SectionHeading } from '@/components/ui/section'
import { Button } from '@/components/ui/button'
import { jobs } from '@/content/jobs'
import { buildMetadata } from '@/lib/seo'
import { ArrowUpRight, MapPin } from 'lucide-react'

export const metadata = buildMetadata({
  title: 'Careers',
  description:
    'Open roles at Orsay International — engineering, sourcing, client services, and delivery.',
  path: '/careers',
})

export default function CareersPage() {
  return (
    <>
      <Hero
        eyebrow="Careers"
        title="Build the India partner that global buyers actually want."
        subtitle="Orsay is a small team doing serious work. If you want to build software that runs real auctions, methodology that runs real supply chains, and a brand that global buyers trust — we’d like to talk."
      />

      <Section tone="default" padding="md">
        <div className="max-w-3xl">
          <SectionEyebrow>Why work here</SectionEyebrow>
          <SectionHeading className="mt-3">What you get at Orsay.</SectionHeading>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Real outcomes',
              body: 'Every role here ships to a client who measures outcomes in money, weeks, and audit reports.',
            },
            {
              title: 'Product depth',
              body: 'Three in-house digital products — eSourcing Pro, Proconnect, PHRMS — with active roadmaps.',
            },
            {
              title: 'Director access',
              body: 'No layers between you and the people making the decisions. You’ll see the business clearly.',
            },
          ].map((b) => (
            <div
              key={b.title}
              className="rounded-xl border border-graphite-200 bg-white p-6"
            >
              <h3 className="font-display text-lg text-navy-900">{b.title}</h3>
              <p className="mt-3 text-sm text-graphite-500 leading-relaxed">
                {b.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted" padding="md" id="open-roles">
        <div className="max-w-3xl">
          <SectionEyebrow>Open roles</SectionEyebrow>
          <SectionHeading className="mt-3">We’re hiring for.</SectionHeading>
        </div>
        <div className="mt-10 grid gap-4">
          {jobs.map((j) => (
            <Link
              key={j.slug}
              href={`/careers/${j.slug}`}
              className="group grid gap-4 rounded-xl border border-graphite-200 bg-white p-6 transition hover:border-navy-500/30 hover:shadow-card-md md:grid-cols-12"
            >
              <div className="md:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                  {j.team}
                </p>
                <h3 className="mt-2 font-display text-xl text-navy-900 group-hover:text-navy-500">
                  {j.title}
                </h3>
              </div>
              <div className="md:col-span-5">
                <p className="text-sm text-graphite-500 leading-relaxed">
                  {j.summary}
                </p>
              </div>
              <div className="flex items-start md:col-span-2 md:justify-end">
                <div className="flex flex-col items-start text-xs text-graphite-500 md:items-end">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {j.location}
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 font-semibold text-navy-700 group-hover:text-navy-500">
                    View role <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="default" padding="md">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>Don’t see your role?</SectionEyebrow>
          <SectionHeading className="mt-3">We’d still like to meet.</SectionHeading>
          <p className="mt-5 text-graphite-500">
            If you have deep procurement, engineering, or product experience
            and think you’d fit here, write to us with your CV and a short
            note on what you’d want to own.
          </p>
          <div className="mt-6">
            <Button asChild size="lg">
              <Link href="mailto:careers@orsayinternational.com">
                careers@orsayinternational.com
              </Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
