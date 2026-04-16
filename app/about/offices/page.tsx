import { Hero } from '@/components/site/hero'
import { Section } from '@/components/ui/section'
import { offices } from '@/content/offices'
import { buildMetadata } from '@/lib/seo'
import { MapPin, Mail, Phone } from 'lucide-react'

export const metadata = buildMetadata({
  title: 'Offices',
  description:
    'Six regional offices, twenty-plus serviced cities, and an on-call delivery capability across India’s industrial corridors.',
  path: '/about/offices',
})

export default function OfficesPage() {
  return (
    <>
      <Hero
        eyebrow="Presence"
        title="Close to where your India business happens."
        subtitle="Six regional offices, twenty-plus serviced cities, and an on-call delivery capability across India’s industrial corridors."
      />

      <Section tone="default" padding="md">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {offices.map((o) => (
            <article
              key={o.city}
              className="flex h-full flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-6 shadow-card-sm"
            >
              <div className="flex items-center gap-2 text-gold-600">
                <MapPin className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-widest">
                  {o.city}
                </span>
              </div>
              <h3 className="font-display text-xl text-navy-900">{o.label}</h3>
              <p className="text-sm font-medium text-navy-700">{o.role}</p>
              {o.description && (
                <p className="text-sm text-graphite-500 leading-relaxed">
                  {o.description}
                </p>
              )}
              {o.address && (
                <p className="text-sm text-graphite-700">{o.address}</p>
              )}
              <div className="mt-auto space-y-1 pt-3 text-sm text-graphite-600">
                {o.phone && (
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-graphite-400" />
                    <a href={`tel:${o.phone.replace(/[^+\d]/g, '')}`}>
                      {o.phone}
                    </a>
                  </p>
                )}
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-graphite-400" />
                  <a
                    className="hover:text-navy-500"
                    href={`mailto:${o.email}`}
                  >
                    {o.email}
                  </a>
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl text-navy-900 md:text-3xl">
            Global network
          </h2>
          <p className="mt-4 text-graphite-500">
            Orsay extends through alliance partners in the UK, Germany, Japan,
            UAE, and Singapore. Enquiries handled via the Delhi registered
            office.
          </p>
        </div>
      </Section>
    </>
  )
}
