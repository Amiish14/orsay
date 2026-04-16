import Link from 'next/link'
import { Hero } from '@/components/site/hero'
import { Section } from '@/components/ui/section'
import { caseStudies } from '@/content/case-studies'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Case Studies',
  description:
    'A live sample of Orsay engagements across sectors and geographies. Every metric has been signed off by the respective client.',
  path: '/case-studies',
})

export default function CaseStudiesIndexPage() {
  return (
    <>
      <Hero
        eyebrow="Work"
        title="Outcomes. Measured. Documented."
        subtitle="A live sample of Orsay engagements, across sectors and geographies. Every metric has been signed off by the respective client."
      />

      <Section tone="default" padding="md">
        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((c) => (
            <Link
              key={c.slug}
              href={`/case-studies/${c.slug}`}
              className="group block"
            >
              <article className="flex h-full flex-col gap-4 rounded-xl border border-graphite-200 bg-white p-8 shadow-card-sm transition hover:border-navy-500/30 hover:shadow-card-md">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-600">
                  <span>{c.industry}</span>
                  <span className="text-graphite-300">·</span>
                  <span>{c.solution}</span>
                  <span className="text-graphite-300">·</span>
                  <span>{c.year}</span>
                </div>
                <h2 className="font-display text-2xl text-navy-900 tracking-display group-hover:text-navy-500">
                  {c.title}
                </h2>
                <p className="text-graphite-500 leading-relaxed">{c.headline}</p>
                <dl className="mt-auto grid grid-cols-3 gap-4 border-t border-graphite-100 pt-4 text-center">
                  {c.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="text-[10px] font-semibold uppercase tracking-widest text-graphite-400">
                        {m.label}
                      </dt>
                      <dd className="mt-1 font-display text-lg text-navy-900">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Link>
          ))}
        </div>
      </Section>
    </>
  )
}
