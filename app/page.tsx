import Link from 'next/link'
import {
  ArrowRight,
  BarChart3,
  BoxesIcon,
  ClipboardCheck,
  Factory,
  Gauge,
  HandshakeIcon,
  Layers,
  Route,
  Truck,
  Users,
} from 'lucide-react'
import { Hero } from '@/components/site/hero'
import { KpiStrip, CertStrip } from '@/components/site/kpi'
import { Container } from '@/components/ui/container'
import { Button } from '@/components/ui/button'
import {
  Section,
  SectionEyebrow,
  SectionHeading,
  SectionLede,
} from '@/components/ui/section'
import { PillarCard } from '@/components/site/pillar-card'
import { FeatureCard } from '@/components/site/feature-card'
import { Card, CardContent } from '@/components/ui/card'
import { CtaBand } from '@/components/site/cta-band'
import { caseStudies } from '@/content/case-studies'
import { posts } from '@/content/posts'
import { buildMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'

export const metadata = buildMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: '/',
})

const industries = [
  { name: 'Railways & Rolling Stock', href: '/industries/railways-rolling-stock', icon: Route },
  { name: 'Power & Energy', href: '/industries/power-energy', icon: Gauge },
  { name: 'Heavy Engineering', href: '/industries/heavy-engineering', icon: Factory },
  { name: 'Logistics & SCM', href: '/industries/logistics-scm', icon: Truck },
  { name: 'PSU & Government', href: '/industries/psu-government', icon: ClipboardCheck },
]

const featured = caseStudies.slice(0, 3)
const insights = posts.slice(0, 3)

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="SINCE 2010 · INDIA, INTEGRATED."
        title={
          <>
            Your India gateway for sourcing, procurement and{' '}
            <span className="text-gold-400">digital operations</span>.
          </>
        }
        subtitle="Orsay International handholds global companies through every step of their India journey — from finding the right supplier to running the procurement auction to operating the warehouse. One partner. One accountable team. One data view."
        primaryCta={{ label: 'Book a 30-min India call', href: '/contact#book' }}
        secondaryCta={{ label: 'Explore solutions', href: '/solutions' }}
        size="lg"
      >
        <div className="mt-12">
          <CertStrip
            items={[
              'ISO 9001:2015',
              'IATA',
              'MTO',
              'EcoVadis',
              'ICS Madras Branch',
            ]}
          />
        </div>
      </Hero>

      {/* Proof bar */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-hero-grid opacity-20 [background-size:20px_20px]" />
        <Container className="relative">
          <div className="py-14">
            <SectionEyebrow className="text-gold-400">By the numbers</SectionEyebrow>
            <h2 className="mt-3 max-w-3xl font-display text-3xl tracking-display md:text-4xl">
              Trusted by global buyers, built for India’s complexity.
            </h2>
            <KpiStrip
              items={[
                { value: '15+ yrs', label: 'Operating across India' },
                { value: '6 offices', label: 'Pan-India footprint' },
                { value: '50+', label: 'Global enterprise engagements' },
                { value: '₹1,200+ Cr', label: 'Spend managed through eSourcing Pro' },
              ]}
            />
          </div>
        </Container>
      </section>

      {/* Three pillars */}
      <Section tone="default" padding="lg" pattern="dots">
        <div className="max-w-3xl">
          <SectionEyebrow>The Orsay operating model</SectionEyebrow>
          <SectionHeading className="mt-3">
            One partner. Three interlocking capabilities.
          </SectionHeading>
          <SectionLede className="mt-5">
            Most India partners give you a fragment of the journey. Orsay gives
            you the whole chain — and the technology to see into every link of
            it.
          </SectionLede>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <PillarCard
            index="01"
            title="Sourcing & Representation"
            body="We find the right Indian supplier, qualify them against your global standard, and represent you on the ground through the life of the contract. Your interests protected, your landed cost transparent."
            href="/solutions/sourcing-representation"
            points={[
              'Engineering-led supplier qualification',
              'Commercial negotiation and contract in your name',
              'In-factory QC and pre-shipment inspection',
            ]}
          />
          <PillarCard
            index="02"
            title="Procurement Technology"
            body="eSourcing Pro runs your reverse auctions. Spend Management gives you a single view of every rupee spent. WMS tells you where every carton is, in real time. Software that pays for itself in one category."
            href="/solutions/esourcing-pro"
            points={[
              'Reverse, forward, Dutch, Japanese auctions',
              'Spend cube with AI-assisted classification',
              'Bin-level live warehouse visibility',
            ]}
          />
          <PillarCard
            index="03"
            title="Digital Labs"
            body="Proconnect ERP for your business suite. PHRMS for India-compliant HR and payroll. Telematics for fleet visibility. The operational backbone your India entity runs on, deployed and supported in-house."
            href="/solutions/proconnect-erp"
            points={[
              'India-first ERP, GST and statutory ready',
              'Payroll with PF, ESI, PT, TDS, gratuity',
              'AIS-140 compliant fleet telematics',
            ]}
          />
        </div>
      </Section>

      {/* Industries */}
      <Section tone="muted" padding="lg" divider="wave">
        <div className="max-w-3xl">
          <SectionEyebrow>Industries</SectionEyebrow>
          <SectionHeading className="mt-3">
            Depth in the industries that build India.
          </SectionHeading>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3 lg:grid-cols-5">
          {industries.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="group flex flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-5 shadow-card-sm card-lift"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-navy-50 text-navy-700">
                <i.icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="font-display text-lg text-navy-900">{i.name}</h3>
              <span className="inline-flex items-center gap-1 text-sm text-navy-700 group-hover:text-navy-500">
                Explore <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Featured case studies */}
      <Section tone="default" padding="lg" pattern="grid">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow>Work</SectionEyebrow>
            <SectionHeading className="mt-3">Outcomes, not adjectives.</SectionHeading>
            <SectionLede className="mt-5">
              A small sample of work Orsay has delivered across sectors. Every
              number below is post-contract, client-signed, and verifiable.
            </SectionLede>
          </div>
          <Button asChild variant="outline">
            <Link href="/case-studies">See all case studies</Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featured.map((c) => (
            <Link
              key={c.slug}
              href={`/case-studies/${c.slug}`}
              className="group block h-full"
            >
              <Card className="h-full overflow-hidden">
                <div className="flex items-start gap-2 bg-navy-50 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-navy-700">
                  <span>{c.industry}</span>
                  <span className="text-gold-500">·</span>
                  <span>{c.solution}</span>
                </div>
                <CardContent className="flex h-full flex-col gap-4">
                  <h3 className="font-display text-xl text-navy-900 group-hover:text-navy-500">
                    {c.title}
                  </h3>
                  <p className="text-sm text-graphite-500">{c.headline}</p>
                  <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-graphite-100 pt-4 text-center">
                    {c.metrics.map((m) => (
                      <div key={m.label}>
                        <dt className="text-[10px] font-semibold uppercase tracking-widest text-graphite-400">
                          {m.label}
                        </dt>
                        <dd className="mt-1 font-display text-base text-navy-900">
                          {m.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* Insights */}
      <Section tone="muted" padding="lg" divider="angle">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow>Insights</SectionEyebrow>
            <SectionHeading className="mt-3">
              Sharper thinking on India sourcing and procurement.
            </SectionHeading>
            <SectionLede className="mt-5">
              Monthly long-form analysis on the shifts shaping how the world
              buys from and operates in India.
            </SectionLede>
          </div>
          <Button asChild variant="outline">
            <Link href="/resources">All resources</Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {insights.map((p) => (
            <FeatureCard
              key={p.slug}
              eyebrow={p.topic}
              title={p.title}
              body={p.dek}
              href={`/resources/blog/${p.slug}`}
            />
          ))}
        </div>
      </Section>

      <CtaBand
        heading="Let’s talk about your India question."
        body="Whether it’s a single component you can’t source, an auction you want to run, or a full India operation you’re trying to stand up — we’ll give you a straight answer on whether we can help, in 30 minutes."
        primaryCta={{ label: 'Book a 30-min call', href: '/contact#book' }}
        secondaryCta={{
          label: 'Email: connect@orsayinternational.com',
          href: 'mailto:connect@orsayinternational.com',
        }}
      />
    </>
  )
}
