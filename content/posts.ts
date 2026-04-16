export interface Post {
  slug: string
  title: string
  dek: string
  author: string
  publishedAt: string
  readingTime: string
  topic: string
  body: string // simple markdown-ish prose
  takeaways?: string[]
}

export const posts: Post[] = [
  {
    slug: '2026-india-procurement-playbook',
    title: 'The 2026 India Procurement Playbook',
    dek: 'Category strategy, auction design, supplier consolidation, and the technology stack a modern India procurement office actually needs.',
    author: 'Orsay Research',
    publishedAt: '2026-02-07',
    readingTime: '14 min',
    topic: 'Procurement strategy',
    body: `India has moved from being a low-cost workshop to a strategic supply node — and procurement leaders who still run it with a 2015 playbook leave 12–18% of category value on the table every year. This article lays out a practical 2026 playbook, built from 50+ Orsay engagements over the last eighteen months.

## Start with a category map, not a savings target
Every failed India consolidation begins the same way: a CFO sets a number, a CPO agrees to it, and a category manager is told to go get it. The better path is a four-week category map. We classify eighteen months of spend to a single taxonomy, sort categories by size and maturity, and only then choose where to put executive attention.

## Build a real supplier panel before you run the auction
An auction with four incumbents and no new entrants is not an auction — it is a negotiation with visible rankings. A healthy event has 8–12 pre-qualified bidders, of which at least a third are new entrants. Supplier development is the unglamorous work that drives auction outcomes.

## Technology is the backbone, not the trophy
The tech stack required is unromantic: a spend-analytics tool, an e-sourcing platform, a contract repository, and a supplier master. None of these need to be Tier-1. What they need to be is integrated, governed, and actually used.

## Measure the right things
Category teams are still measured on signed savings. The number that matters is realised savings — verified against invoices twelve months after award. The gap between the two is where category strategies quietly fail.

## The thirty-month roadmap
The most successful India procurement transformations we’ve seen run on a thirty-month arc: months 0–6 data and taxonomy, 6–18 category waves, 18–30 operating-model institutionalisation. Anyone promising a six-month transformation is selling a pilot, not a programme.`,
    takeaways: [
      'Start with a category map; pick where to play before you pick how to play.',
      'A real supplier panel has new entrants — at least one-third of the bidders.',
      'Realised savings, verified against invoices, is the only number that matters.',
    ],
  },
  {
    slug: 'landed-cost-india-realities',
    title: 'Landed cost realities: why your India price isn’t your India cost',
    dek: 'A walk through ex-works vs FOB vs CIF vs DAP, plus GST, customs, insurance, and in-country logistics — with the numbers that catch buyers out.',
    author: 'Orsay Research',
    publishedAt: '2026-01-17',
    readingTime: '11 min',
    topic: 'Landed cost',
    body: `Every new India buyer asks the same question in the first month: "why is my final invoice 14% higher than the quote?" The answer is almost never the supplier — it’s the hidden layers between ex-works and DAP.

## The four bands to watch
**Band 1 — Inland to port.** 2–4% of FOB, highly variable by origin cluster.
**Band 2 — Port, customs, documentation.** 1.5–3% when handled well; 5%+ when handled poorly.
**Band 3 — Ocean / air freight and insurance.** Commodity-driven, well-known.
**Band 4 — Destination landing and domestic logistics.** The band most under-estimated by first-time buyers.

## The GST question
Indian suppliers quote GST-exclusive prices. For a foreign buyer exporting out of India under an LUT, GST is zero-rated — but the paperwork must be clean. An incorrect shipping bill can hold an 18% refund for months.

## Incoterm discipline
We recommend DAP for new buyers — it forces the supplier to own the complexity. Mature buyers with an India agent can move to FOB and capture the margin their supplier was earning on inland logistics.

## What good looks like
A mature India procurement operation has a landed-cost model in which every line of the quote is visible, benchmarked, and owned by a named person.`,
    takeaways: [
      'Ex-works quotes hide 10–15% of real landed cost; insist on DAP for your first year.',
      'GST is zero-rated for exporters under LUT — but only if your paperwork is clean.',
      'Name an owner for each landed-cost band; un-owned lines drift up every quarter.',
    ],
  },
  {
    slug: 'tender-compliant-reverse-auction',
    title: 'What a tender-compliant reverse auction actually looks like',
    dek: 'For PSU buyers — a practical mapping of GFR 2017, CVC guidelines, and audit-trail design onto a live e-auction.',
    author: 'Orsay Research',
    publishedAt: '2025-12-19',
    readingTime: '13 min',
    topic: 'PSU procurement',
    body: `Reverse auctions in Indian public-sector buying are lawful, well-supported by GFR 2017, and increasingly endorsed by the CVC — provided the audit trail is beyond reproach. This article lays out the practical requirements.

## The three legal pillars
**GFR 2017 Rule 166** permits reverse auctions for procurement above specified value thresholds. **CVC Circular 03/01/12** and its 2017 update codify transparency and audit requirements. **Manual for Procurement of Goods 2017** provides the operating framework.

## What the vigilance officer reads
The vigilance officer will look for five things: (i) written, dated rules set before the auction, (ii) a supplier qualification record, (iii) an immutable event log, (iv) a clear award trail, (v) retention of all artefacts for the statutory period.

## Run a mock
The best PSU auctions we’ve run were preceded by a formal mock with the vigilance officer in the room. A mock answers questions before they become post-auction disputes.

## Document, document, document
Every parameter — reserve price, decrement, extension rule, tie-breaker — must exist as a written, signed document dated before the event. eSourcing Pro enforces this by design.`,
    takeaways: [
      'Written, dated rules before the event are non-negotiable.',
      'Run a mock with the vigilance officer in the room.',
      'Retain all artefacts for the statutory period; eSourcing Pro does this by default.',
    ],
  },
  {
    slug: 'india-labour-codes-global-hr',
    title: 'India’s new Labour Codes: what global HR heads need to know',
    dek: 'Wage Code, Social Security, IR, and OSH — the practical implications for a 100-headcount India entity.',
    author: 'Orsay Research',
    publishedAt: '2025-11-21',
    readingTime: '10 min',
    topic: 'HR & compliance',
    body: `India’s four Labour Codes consolidate 29 central labour laws into a more coherent framework. Implementation has been rolling rather than big-bang, but global HR heads running Indian entities need to be ready.

## The four Codes
**Code on Wages** defines wages, floor wage, and extends minimum-wage protection. **Social Security Code** expands PF, ESI, and introduces provisions for gig and platform workers. **Industrial Relations Code** modernises dispute resolution and layoff thresholds. **Occupational Safety, Health and Working Conditions Code** consolidates workplace-safety obligations.

## The wage definition change
The new definition of "wages" changes PF and gratuity calculations. For most white-collar employees with allowance-heavy structures, PF and gratuity liabilities rise. Run the numbers.

## What to prepare now
Clean employee master data, corrected CTC structures, an updated leave policy, and a payroll engine that accommodates both the old and new rules. PHRMS handles this natively.`,
    takeaways: [
      'The new "wages" definition raises PF and gratuity for most white-collar employees.',
      'Gig- and platform-worker provisions change how you contract non-employees.',
      'Start with master-data hygiene; everything else depends on it.',
    ],
  },
  {
    slug: 'india-supplier-qc-vs-delivery',
    title: 'Why your India supplier passed QC and still shipped late',
    dek: 'The gap between quality qualification and delivery qualification — and how to close it.',
    author: 'Orsay Research',
    publishedAt: '2025-10-15',
    readingTime: '9 min',
    topic: 'Supplier management',
    body: `Every seasoned sourcing professional has this scar: a supplier that passed every technical audit, produced a flawless first-article sample, and then shipped weeks late. Quality qualification and delivery qualification are different disciplines, and the market still treats them as one.

## The three hidden delivery risks
**Capacity reality.** The supplier has the machines, but also has eight other customers.
**Working-capital choke.** Raw-material purchase waits for the next tranche of payment.
**Sub-tier opacity.** The critical casting comes from a small foundry that nobody audited.

## A twelve-point delivery audit
Orsay runs a specific delivery audit covering capacity utilisation, order book, raw-material lead times, working-capital position, sub-tier dependencies, and shift discipline. It takes two days on-site.

## The contract clause most people miss
An acceptance-of-order clause that binds the supplier to a committed delivery within three working days of order — not a polite "best efforts" line — changes behaviour.`,
    takeaways: [
      'QC and delivery are separate disciplines; audit both.',
      'Sub-tier opacity is the single biggest cause of late shipments.',
      'A firm acceptance-of-order clause shifts the behavioural baseline.',
    ],
  },
  {
    slug: 'make-in-india-decision-tree',
    title: 'Make-in-India for non-Indian buyers: a decision tree',
    dek: 'Should you make in India, buy in India, or both? A practical framework.',
    author: 'Orsay Research',
    publishedAt: '2025-09-04',
    readingTime: '12 min',
    topic: 'India strategy',
    body: `The Make-in-India rhetoric has produced real industrial depth, but a non-Indian buyer still has three very different pathways, and choosing wrong is expensive.

## The three pathways
**Buy from India.** Source from qualified Indian suppliers. Fastest, lowest capex, no entity risk.
**Make in India via a JV.** Jointly own a facility with an Indian partner. Medium capex, shared upside, real governance cost.
**Make in India wholly-owned.** Set up a WOS. Highest capex, full control, longest ramp.

## Five questions that drive the answer
**Volume.** Below 2–3 years of stable 50,000-unit demand, don’t manufacture.
**IP exposure.** If the core IP is on the shop floor, favour wholly-owned.
**Time to first revenue.** Under twelve months, only Buy-from-India works.
**Local-content mandate.** Defence, railways, energy — mandates may force Make.
**Exit optionality.** Buy > JV > WOS on this axis.

## The Orsay view
For nine in ten new-to-India buyers, start by buying, qualify a stable supply, then revisit in year three with real data.`,
    takeaways: [
      'For most new buyers, start by buying — not by building.',
      'Five practical questions outrank every abstract strategy deck.',
      'Revisit the decision in year three with real operating data.',
    ],
  },
]

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug)
}
