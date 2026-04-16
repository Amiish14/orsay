import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Hero } from '@/components/site/hero'
import { Section, SectionEyebrow } from '@/components/ui/section'
import { BulletList } from '@/components/site/bullet-list'
import { JobApplicationForm } from '@/components/forms/job-application-form'
import { jobs, getJob } from '@/content/jobs'
import { buildMetadata } from '@/lib/seo'

export async function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const j = getJob(params.slug)
  if (!j) return {}
  return buildMetadata({
    title: j.title,
    description: j.summary,
    path: `/careers/${j.slug}`,
  })
}

export default function JobPage({ params }: { params: { slug: string } }) {
  const j = getJob(params.slug)
  if (!j) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: j.title,
    description: j.summary,
    datePosted: new Date().toISOString(),
    employmentType: j.type.toUpperCase().replace('-', '_'),
    hiringOrganization: {
      '@type': 'Organization',
      name: 'Orsay International Pvt. Ltd.',
      sameAs: 'https://orsayinternational.com',
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: j.location,
        addressCountry: 'IN',
      },
    },
  }

  return (
    <>
      <Hero eyebrow={j.team} title={j.title} subtitle={j.summary}>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-xs uppercase tracking-widest text-graphite-300">
          <span>{j.location}</span>
          <span>{j.type}</span>
          <span>{j.level}</span>
          <span>{j.compensation}</span>
        </div>
      </Hero>

      <Section tone="default" padding="md">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionEyebrow>What you’ll do</SectionEyebrow>
            <BulletList className="mt-6" items={j.responsibilities} />

            <SectionEyebrow className="mt-12">What we’re looking for</SectionEyebrow>
            <BulletList className="mt-6" items={j.requirements} />
          </div>
          <div className="md:col-span-5">
            <div className="sticky top-24 rounded-xl border border-graphite-200 bg-white p-6">
              <h3 className="font-display text-xl text-navy-900">Apply</h3>
              <p className="mt-2 text-sm text-graphite-500">
                One form, two minutes. We read every application.
              </p>
              <div className="mt-6">
                <JobApplicationForm role={j.title} />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="muted" padding="sm">
        <Link
          href="/careers"
          className="text-sm font-semibold text-navy-700 hover:text-navy-500"
        >
          ← All open roles
        </Link>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  )
}
