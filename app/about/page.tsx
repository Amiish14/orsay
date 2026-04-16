import Link from 'next/link'
import {
  Section,
  SectionEyebrow,
  SectionHeading,
  SectionLede,
} from '@/components/ui/section'
import { Hero } from '@/components/site/hero'
import { BulletList } from '@/components/site/bullet-list'
import { Prose } from '@/components/site/prose'
import { Button } from '@/components/ui/button'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'About Orsay International',
  description:
    'Orsay International is a privately held Indian company, headquartered in Delhi-NCR, offering integrated sourcing, procurement technology and digital operations for global buyers.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="About"
        title="Built in India, for the world."
        subtitle="Orsay International Pvt. Ltd. was founded to answer a simple question: what if a single partner could cover the entire India journey for a global buyer — sourcing, representation, procurement technology, and digital operations — with the rigour of an engineering company and the discipline of a software house? This is that company."
      />

      <Section tone="default" padding="md">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionEyebrow>Company</SectionEyebrow>
            <SectionHeading className="mt-3 text-3xl md:text-4xl">
              An overview
            </SectionHeading>
          </div>
          <div className="md:col-span-8">
            <Prose>
              <p>
                Orsay International is a privately held Indian company,
                headquartered in Delhi-NCR, with regional offices across
                Chennai, Hyderabad, Baroda, Mumbai, and Kolkata. Our approach
                combines a deep understanding of each client’s strategic goals
                with extensive technological and operational capability.
              </p>
              <p>
                We believe technology should simplify business, not complicate
                it; that it should free the operator, not tie them down. Orsay
                paves the way for a client’s market entry and growth in India —
                from strategy consulting tailored to local reality, to the
                deployment of best practices drawn from years of serving foreign
                companies across sectors.
              </p>
              <p>
                Our network is our net worth. Orsay’s pan-India footprint,
                combined with a global alliance network, ensures uninterrupted
                service delivery on time-critical projects across multiple
                time zones.
              </p>
            </Prose>
          </div>
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="rounded-xl border border-graphite-200 bg-white p-8 shadow-card-sm">
            <SectionEyebrow>Mission</SectionEyebrow>
            <h3 className="mt-3 font-display text-2xl text-navy-900 tracking-display">
              The single, trusted India partner.
            </h3>
            <p className="mt-4 text-graphite-500 leading-relaxed">
              To be the single, trusted India partner for global companies —
              pioneering integrated sourcing, procurement technology, and
              digital operations; modernising how buyers find, negotiate, and
              run their India supply; and maximising the measurable value
              delivered to every client across cost, speed, and compliance.
            </p>
          </div>
          <div className="rounded-xl border border-graphite-200 bg-white p-8 shadow-card-sm">
            <SectionEyebrow>Vision</SectionEyebrow>
            <h3 className="mt-3 font-display text-2xl text-navy-900 tracking-display">
              India as frictionless as any mature market.
            </h3>
            <p className="mt-4 text-graphite-500 leading-relaxed">
              A world where entering and operating in India is as frictionless
              for a global buyer as any mature market — because Orsay has set
              the standard for what integrated India partnership looks like.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="default" padding="lg">
        <div className="max-w-3xl">
          <SectionEyebrow>Values</SectionEyebrow>
          <SectionHeading className="mt-3">Core values.</SectionHeading>
          <SectionLede className="mt-5">
            Four commitments we hold ourselves to — read by every engineer,
            sourcing manager, and client lead in the firm.
          </SectionLede>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Quality',
              body: 'Assured quality that refuses to compromise. Every shipment, every auction, every line of code.',
            },
            {
              title: 'Commitment',
              body: 'We appraise time as carefully as money. Scheduled delivery is a contract, not an aspiration.',
            },
            {
              title: 'Expertise',
              body: 'Deep engineering, procurement, and technology depth — applied, not advertised.',
            },
            {
              title: 'Support',
              body: 'An in-house development and operations centre that owns the client outcome long after go-live.',
            },
          ].map((v) => (
            <div
              key={v.title}
              className="flex h-full flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-6"
            >
              <h3 className="font-display text-xl text-navy-900">{v.title}</h3>
              <p className="text-sm text-graphite-500 leading-relaxed">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted" padding="lg">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionEyebrow>Objectives</SectionEyebrow>
            <SectionHeading className="mt-3 text-3xl md:text-4xl">
              What we hold ourselves to.
            </SectionHeading>
            <p className="mt-5 text-graphite-500">
              To live up to the expectations of our clientele and our own brand
              identity, Orsay pursues the following objectives.
            </p>
          </div>
          <div className="md:col-span-7">
            <BulletList
              items={[
                'Conduct business in a fair, transparent, and ethical manner — without exception.',
                'Bridge the gap between global companies and the Indian market by providing customised components and services to international standards.',
                'Optimise total landed cost so that our clients receive the best outcome at the most reasonable cost.',
                'Emerge as a prime India representative for global companies, making the latest technologies and innovations available to the Indian market.',
                'Extend technical support to international companies at every stage of the supply chain — from sourcing to inventory to spare-part distribution.',
                'Assist in capacity building and training so that our clients’ teams stay current with the latest developments.',
              ]}
            />
          </div>
        </div>
      </Section>

      <Section tone="default" padding="md">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-navy-900 p-10 text-white">
          <div className="max-w-xl">
            <h3 className="font-display text-2xl text-white md:text-3xl">
              Meet the people behind the platform.
            </h3>
            <p className="mt-3 text-graphite-200">
              Orsay is led by operators who have spent decades in procurement,
              logistics, and enterprise technology — with the scar tissue to
              prove it.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="primary">
              <Link href="/about/leadership">Leadership</Link>
            </Button>
            <Button asChild variant="onDark">
              <Link href="/about/offices">Offices</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
