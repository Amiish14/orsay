import Link from 'next/link'
import { Hero } from '@/components/site/hero'
import { Section, SectionEyebrow, SectionHeading } from '@/components/ui/section'
import { Prose } from '@/components/site/prose'
import { Button } from '@/components/ui/button'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Partners',
  description:
    'Orsay’s strength is the depth of its partner ecosystem — a carefully curated network of specialist manufacturers, technology providers, and service partners.',
  path: '/about/partners',
})

export default function PartnersPage() {
  return (
    <>
      <Hero
        eyebrow="Network"
        title="A network, not a supplier list."
        subtitle="Orsay’s strength is the depth of its partner ecosystem — a carefully curated network of specialist manufacturers, technology providers, and service partners, assembled over fifteen years of project execution."
      />

      <Section tone="default" padding="md">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionEyebrow>Philosophy</SectionEyebrow>
            <SectionHeading className="mt-3 text-3xl md:text-4xl">
              Partnership philosophy.
            </SectionHeading>
          </div>
          <div className="md:col-span-8">
            <Prose>
              <p>
                We do not pad a “partners” list for website optics. Every
                partner named on this page has worked with Orsay on at least
                three delivered engagements, has passed our commercial and
                quality vetting, and is contractually aligned on client
                outcomes.
              </p>
            </Prose>
          </div>
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-xl border border-graphite-200 bg-white p-8">
            <h3 className="font-display text-xl text-navy-900">
              Sourcing & manufacturing partners
            </h3>
            <p className="mt-4 text-sm text-graphite-500 leading-relaxed">
              Orsay works with a vetted panel of Indian and international
              manufacturers across heavy engineering, precision machining,
              electricals, hydraulics, and rolling stock components. Partner
              names are disclosed on request under mutual NDA as part of any
              active engagement. This protects both our clients’ competitive
              position and our partners’ commercial interests.
            </p>
          </article>
          <article className="rounded-xl border border-graphite-200 bg-white p-8">
            <h3 className="font-display text-xl text-navy-900">
              Technology partners
            </h3>
            <p className="mt-4 text-sm text-graphite-500 leading-relaxed">
              Orsay’s digital products are built and maintained in-house. Where
              third-party capability is required — cloud infrastructure,
              identity, payments, maps, AI — we partner selectively with
              best-in-class providers (AWS, Microsoft Azure, Auth0, Stripe,
              Mapbox, Anthropic) under standard enterprise agreements.
            </p>
          </article>
          <article className="rounded-xl border border-graphite-200 bg-white p-8">
            <h3 className="font-display text-xl text-navy-900">
              Channel & alliance partners
            </h3>
            <p className="mt-4 text-sm text-graphite-500 leading-relaxed">
              Orsay is actively expanding its global alliance network, with a
              focus on European OEMs and EPC contractors seeking an India
              execution partner. Prospective partners can apply via the
              partner programme.
            </p>
            <Button asChild variant="link" className="mt-4">
              <Link href="/partners">Apply to the partner programme →</Link>
            </Button>
          </article>
        </div>
      </Section>
    </>
  )
}
