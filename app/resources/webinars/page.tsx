import { Hero } from '@/components/site/hero'
import { Section } from '@/components/ui/section'
import { buildMetadata } from '@/lib/seo'
import { Calendar, Video } from 'lucide-react'
import { formatDate } from '@/lib/utils'

export const metadata = buildMetadata({
  title: 'Webinars',
  description:
    'Live and on-demand Orsay webinars on India sourcing, procurement technology, and digital operations.',
  path: '/resources/webinars',
})

const upcoming = [
  {
    title: 'The 2026 India Procurement Playbook — live walkthrough',
    date: '2026-05-14',
    description:
      'Nilesh Kumar Sinha walks through the 2026 playbook with a live Q&A for procurement heads.',
  },
  {
    title: 'Running a tender-compliant reverse auction — a PSU briefing',
    date: '2026-06-11',
    description:
      'A practitioner briefing for PSU procurement officers, with an Orsay vigilance-compliance specialist.',
  },
]

const onDemand = [
  {
    title: 'Sourcing castings from India — supplier panel design',
    date: '2026-02-06',
    description:
      'Case study from a German OEM consolidation. 45 min with Q&A.',
  },
  {
    title: 'Indian Labour Codes — a 45-minute HR primer',
    date: '2026-01-23',
    description:
      'Wage Code, Social Security, IR, OSH — what changes for global HR heads.',
  },
]

export default function WebinarsPage() {
  return (
    <>
      <Hero
        eyebrow="Webinars"
        title="Practitioner sessions, not marketing shows."
        subtitle="Monthly sessions with Orsay operators and invited clients. 45 minutes, 15 minutes Q&A, recording sent the same day."
      />

      <Section tone="default" padding="md">
        <h2 className="font-display text-2xl text-navy-900 md:text-3xl">
          Upcoming
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {upcoming.map((w) => (
            <article
              key={w.title}
              className="flex h-full flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-8"
            >
              <div className="flex items-center gap-2 text-gold-600">
                <Calendar className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-widest">
                  {formatDate(w.date)}
                </span>
              </div>
              <h3 className="font-display text-xl text-navy-900">{w.title}</h3>
              <p className="text-sm text-graphite-500 leading-relaxed">
                {w.description}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <h2 className="font-display text-2xl text-navy-900 md:text-3xl">
          On-demand
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {onDemand.map((w) => (
            <article
              key={w.title}
              className="flex h-full flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-8"
            >
              <div className="flex items-center gap-2 text-gold-600">
                <Video className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-widest">
                  Recorded · {formatDate(w.date)}
                </span>
              </div>
              <h3 className="font-display text-xl text-navy-900">{w.title}</h3>
              <p className="text-sm text-graphite-500 leading-relaxed">
                {w.description}
              </p>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
