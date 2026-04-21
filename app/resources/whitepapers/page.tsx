import { Hero } from '@/components/site/hero'
import { Section, SectionEyebrow } from '@/components/ui/section'
import { buildMetadata } from '@/lib/seo'
import { FileText } from 'lucide-react'

export const metadata = buildMetadata({
  title: 'Whitepapers',
  description:
    'Deep-dive research reports on India procurement, sourcing strategy, and digital operations.',
  path: '/resources/whitepapers',
})

const whitepapers = [
  {
    title: 'The 2026 India Procurement Playbook',
    teaser:
      'A 42-page playbook covering category strategy, auction design, supplier consolidation and the technology stack.',
    pages: 42,
    topic: 'Procurement strategy',
  },
  {
    title: 'Landed cost in India: the hidden 14%',
    teaser:
      'A working model of every cost band between ex-works and DAP, with benchmarks across ports and corridors.',
    pages: 28,
    topic: 'Landed cost',
  },
  {
    title: 'Tender-compliant reverse auctions for Indian PSUs',
    teaser:
      'GFR 2017, CVC guidelines, and an audit-trail design that stands up to vigilance review.',
    pages: 34,
    topic: 'PSU procurement',
  },
  {
    title: 'The India Labour Codes — HR leader’s guide',
    teaser:
      'A practical briefing on Wage Code, Social Security, IR, and OSH for global HR leaders running Indian entities.',
    pages: 24,
    topic: 'HR & compliance',
  },
]

export default function WhitepapersPage() {
  return (
    <>
      <Hero
        eyebrow="Whitepapers"
        title="Research, not marketing collateral."
        subtitle="Multi-week deep-dives on specific India procurement questions — written by Orsay operators, reviewed by senior practitioners."
      />

      <Section tone="default" padding="md">
        <div className="grid gap-6 md:grid-cols-2">
          {whitepapers.map((w) => (
            <article
              key={w.title}
              className="flex h-full flex-col gap-3 rounded-xl border border-graphite-200 bg-white p-8"
            >
              <div className="flex items-center gap-3 text-gold-600">
                <FileText className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-widest">
                  {w.topic}
                </span>
                <span className="text-xs text-graphite-300">·</span>
                <span className="text-xs text-graphite-500">{w.pages} pages</span>
              </div>
              <h3 className="font-display text-xl text-navy-900">{w.title}</h3>
              <p className="text-sm text-graphite-500 leading-relaxed">
                {w.teaser}
              </p>
              <form
                action="/api/contact"
                method="POST"
                className="mt-auto flex gap-2 pt-4"
              >
                <input
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  required
                  className="h-10 flex-1 rounded-md border border-graphite-200 px-3 text-sm"
                />
                <input type="hidden" name="topic" value={`Whitepaper: ${w.title}`} />
                <button
                  type="submit"
                  className="inline-flex h-10 items-center rounded-md bg-navy-500 px-4 text-sm font-semibold text-white hover:bg-navy-700"
                >
                  Get PDF
                </button>
              </form>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="muted" padding="md">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrow>Why we don’t gate everything</SectionEyebrow>
          <p className="mt-4 text-graphite-500">
            Most whitepapers on the internet are sales collateral in a PDF
            wrapper. Orsay’s are written to stand on their own. If you want
            one, we’d like to know who you are — but we won’t bombard you.
          </p>
        </div>
      </Section>
    </>
  )
}
