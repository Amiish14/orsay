import { Hero } from '@/components/site/hero'
import { Section } from '@/components/ui/section'
import { certifications } from '@/content/certifications'
import { Award } from 'lucide-react'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Certifications',
  description:
    'ISO 9001:2015, IATA, MTO, EcoVadis, ICS Madras Branch — the certifications that govern how Orsay runs client engagements.',
  path: '/about/certifications',
})

export default function CertificationsPage() {
  return (
    <>
      <Hero
        eyebrow="Compliance"
        title="Certified. Audited. Accountable."
        subtitle="Our certifications are not wall decorations. They are the operating system by which we run client engagements."
      />

      <Section tone="default" padding="md">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((c) => (
            <article
              key={c.name}
              className="flex flex-col gap-4 rounded-xl border border-graphite-200 bg-white p-6 shadow-card-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gold-50 text-gold-600">
                <Award className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="font-display text-xl text-navy-900">{c.name}</h3>
              <p className="text-sm text-graphite-700">
                <strong>Scope.</strong> {c.scope}
              </p>
              <p className="text-sm text-graphite-500 leading-relaxed">
                {c.body}
              </p>
              <p className="mt-auto text-xs font-medium uppercase tracking-widest text-gold-600">
                Renewal · {c.renewal}
              </p>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
