export interface CaseStudy {
  slug: string
  title: string
  client: string
  industry: string
  industrySlug: string
  solution: string
  solutionSlug: string
  geography: string
  year: number
  readingTime: string
  headline: string
  challenge: string
  solutionBody: string
  execution: string
  outcome: string
  quote?: { body: string; attribution: string }
  metrics: { label: string; value: string }[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'european-signalling-oem-enters-indian-metro',
    title: 'European signalling OEM enters Indian metro market',
    client: 'A European signalling OEM',
    industry: 'Railways & Rolling Stock',
    industrySlug: 'railways-rolling-stock',
    solution: 'Sourcing & Representation',
    solutionSlug: 'sourcing-representation',
    geography: 'India — pan-metro',
    year: 2024,
    readingTime: '5 min',
    headline:
      '3 qualified suppliers, first order ₹8.4 Cr, delivered on a 14-week timeline.',
    challenge:
      'A European signalling OEM wanted to enter the Indian metro market for point machines and interlocking sub-assemblies. They had no India-registered entity, no local engineering presence, and no familiarity with the RDSO qualification process. An earlier attempt via a local agent had stalled after six months.',
    solutionBody:
      'Orsay proposed an integrated representation model — we became the OEM’s India face for technical qualification, supplier liaison, and regulatory documentation. Over ten weeks we qualified three sub-assembly vendors across Pune and Bengaluru, aligned the OEM’s drawings to IRS standards, and ran a joint technical audit. Orsay then negotiated the commercial terms and structured the contract.',
    execution:
      'Timeline 14 weeks. Team of four — a sourcing lead, two application engineers, and a compliance specialist. Weekly joint steer-co with the OEM’s product head. Full documentation trail captured in Proconnect.',
    outcome:
      'First purchase order of ₹8.4 Cr placed within 14 weeks of kick-off. Two additional vendors qualified and placed on the panel for the next tranche. The OEM’s India representation contract was extended for three years.',
    quote: {
      body: 'Orsay became our India brain. Not an agent, not a consultant — our team.',
      attribution: 'Head of India, European signalling OEM',
    },
    metrics: [
      { label: 'Time to first PO', value: '14 weeks' },
      { label: 'Qualified suppliers', value: '3' },
      { label: 'First-order value', value: '₹8.4 Cr' },
    ],
  },
  {
    slug: 'reverse-auction-steel-castings',
    title: 'Reverse auction cuts steel casting cost 19%',
    client: 'A mid-size heavy engineering manufacturer',
    industry: 'Heavy Engineering',
    industrySlug: 'heavy-engineering',
    solution: 'eSourcing Pro',
    solutionSlug: 'esourcing-pro',
    geography: 'India — West',
    year: 2025,
    readingTime: '4 min',
    headline: '₹6.2 Cr annual savings from a single English reverse auction.',
    challenge:
      'A mid-size heavy engineering client was buying ~₹32 Cr per year of steel castings from a panel of four incumbent suppliers. Category pricing had not been competitively benchmarked in over three years, and the CFO suspected 15-20% of value was being left on the table.',
    solutionBody:
      'Orsay ran a full e-sourcing project on the eSourcing Pro platform. Over four weeks, we developed a twelve-supplier panel (four incumbents plus eight pre-qualified new entrants), ran a two-stage technical qualification, and conducted a single-lot English reverse auction with strict timing rules and transparent rank visibility.',
    execution:
      'Four-week cycle. Pre-auction briefing for all twelve bidders. Two-hour live auction with 38 bids placed. Automatic extensions triggered three times in the final minutes.',
    outcome:
      'The auction closed at 19.2% below the prevailing price, delivering ₹6.2 Cr of annualised savings. Three of the four incumbents retained business at improved terms; one new supplier was added to the panel. The full audit trail — every bid, every supplier communication, every rule — was archived in the platform and handed to the client’s internal audit team.',
    metrics: [
      { label: 'Savings', value: '19.2%' },
      { label: 'Annualised value', value: '₹6.2 Cr' },
      { label: 'Bidders', value: '12' },
    ],
  },
  {
    slug: 'gulf-epc-switchgear-sourcing',
    title: 'Gulf EPC contractor sources switchgear from India',
    client: 'A Gulf-based EPC contractor',
    industry: 'Power & Energy',
    industrySlug: 'power-energy',
    solution: 'Sourcing & Warehouse Management',
    solutionSlug: 'sourcing-representation',
    geography: 'India-to-Gulf',
    year: 2024,
    readingTime: '5 min',
    headline: '₹14 Cr project delivered with zero quality incident.',
    challenge:
      'A Gulf-based EPC contractor needed 11kV and 33kV switchgear panels for a substation project. Previous orders from South-East Asia had been late and partially non-compliant with the client’s technical specification. They wanted India origin, but had no vetted Indian supplier base.',
    solutionBody:
      'Orsay shortlisted five Indian switchgear manufacturers, conducted factory audits, and matched their type-test certificates to the project specification. We structured a single-source contract with a Gujarat-based manufacturer, embedded an Orsay QC engineer at the factory for the duration of build, and staged the delivery through a bonded warehouse tracked on Orsay WMS.',
    execution:
      'Nine-month engagement. Three Orsay engineers embedded at factory. WMS tracked 142 line items across three shipments.',
    outcome:
      '₹14 Cr project delivered on schedule with zero NCR at site commissioning. The contractor has since standardised Orsay as its India switchgear channel.',
    metrics: [
      { label: 'Project value', value: '₹14 Cr' },
      { label: 'NCRs at site', value: '0' },
      { label: 'Schedule variance', value: '0 days' },
    ],
  },
  {
    slug: 'german-oem-consolidation',
    title: 'German OEM consolidates 7 suppliers to 2',
    client: 'A German industrial OEM',
    industry: 'Heavy Engineering',
    industrySlug: 'heavy-engineering',
    solution: 'Spend Management',
    solutionSlug: 'spend-management',
    geography: 'India — multi-cluster',
    year: 2025,
    readingTime: '4 min',
    headline: '28% category-spend reduction through disciplined consolidation.',
    challenge:
      'A German OEM’s India buying office was sourcing precision-machined components from seven suppliers across five cities. Price variance between suppliers for comparable parts was 22%. There was no clean spend taxonomy and no consolidated reporting.',
    solutionBody:
      'Orsay deployed its Spend Management platform, ingested 18 months of invoice data, and classified every line to a standardised taxonomy. Within six weeks the procurement head had a clear category map and a consolidation business case. Orsay then ran a targeted e-sourcing event to select the two best suppliers.',
    execution:
      'Six-week discovery + twelve-week consolidation. Dashboard live for procurement head, CFO, and category managers.',
    outcome:
      'Supplier base cut from seven to two. 28% reduction in category spend. Lead-time improved from 9 to 6 weeks on average. Invoice exceptions down 72%.',
    metrics: [
      { label: 'Spend reduction', value: '28%' },
      { label: 'Suppliers', value: '7 → 2' },
      { label: 'Lead time', value: '9 → 6 weeks' },
    ],
  },
  {
    slug: 'psu-utility-tender-auction',
    title: 'PSU utility runs first tender-compliant e-auction',
    client: 'An Indian public-sector utility',
    industry: 'PSU & Government',
    industrySlug: 'psu-government',
    solution: 'eSourcing Pro',
    solutionSlug: 'esourcing-pro',
    geography: 'India — North',
    year: 2024,
    readingTime: '5 min',
    headline: '₹22 Cr auction with a CVC-compliant audit trail.',
    challenge:
      'A state-owned utility wanted to convert its annual cable-and-conductor tender to a reverse auction, but legal was concerned about compliance with GFR 2017 and CVC guidelines. Previous digital attempts had been rejected in audit.',
    solutionBody:
      'Orsay configured eSourcing Pro to the utility’s tender-evaluation framework, exposed every rule as a written, dated parameter, and ran a mock auction with the vigilance officer present. After sign-off, the live auction was run with ten pre-qualified bidders.',
    execution:
      'Eight-week engagement including mock, rehearsal, and live event. Full vigilance-attended audit walk-through post-auction.',
    outcome:
      '₹22 Cr awarded through a fully CVC-compliant e-auction. The utility has since adopted eSourcing Pro for all open-value tenders above ₹5 Cr.',
    metrics: [
      { label: 'Auction value', value: '₹22 Cr' },
      { label: 'Pre-qualified bidders', value: '10' },
      { label: 'Audit exceptions', value: '0' },
    ],
  },
  {
    slug: '3pl-multi-client-visibility',
    title: '3PL operator gains live multi-client stock visibility',
    client: 'An Indian 3PL operator',
    industry: 'Logistics & SCM',
    industrySlug: 'logistics-scm',
    solution: 'Warehouse Management',
    solutionSlug: 'warehouse-management',
    geography: 'India — West',
    year: 2025,
    readingTime: '4 min',
    headline: 'Pick accuracy 94% → 99.6% across six client accounts.',
    challenge:
      'A 3PL operator running six client accounts out of one 120,000 sq ft warehouse had no shared stock view. Each client received a spreadsheet twice a week. Disputes over shrinkage and ageing were a weekly fire.',
    solutionBody:
      'Orsay deployed WMS with a multi-tenant data model. Each client got a branded portal. All put-aways and picks were scanner-driven from day one.',
    execution:
      'Ten-week rollout. Android handhelds deployed to all shift staff. SOP refresh and three-week hypercare.',
    outcome:
      'Pick accuracy up from 94% to 99.6%. Shrinkage disputes cut by 84%. Two new client accounts won on the strength of the live-visibility demo.',
    metrics: [
      { label: 'Pick accuracy', value: '99.6%' },
      { label: 'Shrinkage disputes', value: '−84%' },
      { label: 'Client accounts', value: '6 → 8' },
    ],
  },
  {
    slug: 'proconnect-erp-rollout',
    title: 'Manufacturing group rolls out Proconnect ERP in 6 months',
    client: 'A multi-plant Indian manufacturing group',
    industry: 'Heavy Engineering',
    industrySlug: 'heavy-engineering',
    solution: 'Proconnect ERP',
    solutionSlug: 'proconnect-erp',
    geography: 'India — multi-plant',
    year: 2024,
    readingTime: '5 min',
    headline: 'Replaced 4 legacy systems with a 42% TCO reduction.',
    challenge:
      'A three-plant manufacturing group was running Tally for finance, a custom Java app for production, Excel for HR, and a pirated CRM. Close of books took 18 days; there was no single source of truth.',
    solutionBody:
      'Orsay deployed Proconnect across Finance, HR, Inventory, and Project modules. Data was migrated over two weekends. The development team stayed on-site through go-live.',
    execution:
      'Six-month phased rollout. Plant 1 live in month four, Plants 2 and 3 by month six.',
    outcome:
      'Close of books down from 18 days to 5. 42% TCO reduction vs the previous stack. HR headcount redeployed from data entry to partnering.',
    metrics: [
      { label: 'Rollout time', value: '6 months' },
      { label: 'TCO reduction', value: '42%' },
      { label: 'Close-of-books', value: '18 → 5 days' },
    ],
  },
  {
    slug: 'telematics-fleet-deployment',
    title: 'Indian logistics fleet deploys Telematics on 180 trucks',
    client: 'An Indian long-haul logistics operator',
    industry: 'Logistics & SCM',
    industrySlug: 'logistics-scm',
    solution: 'Telematics / VTS',
    solutionSlug: 'telematics-vts',
    geography: 'India — pan-India',
    year: 2025,
    readingTime: '4 min',
    headline: 'Fuel variance down 11%, accidents down 34%.',
    challenge:
      'A long-haul operator with 180 trucks had no real fuel control, sporadic driver behaviour issues, and an insurance premium that had risen 22% over three years. AIS-140 mandate was also looming.',
    solutionBody:
      'Orsay installed AIS-140 certified GPS units across the fleet, built a driver-scorecard programme tied to incentives, and provided the operations team with a live dashboard.',
    execution:
      'Eight-week installation sweep. Driver onboarding and scorecard briefings across three hubs.',
    outcome:
      '11% fuel variance reduction in six months. Reportable accidents down 34%. Insurance premium renegotiated 9% lower.',
    metrics: [
      { label: 'Fuel variance', value: '−11%' },
      { label: 'Accidents', value: '−34%' },
      { label: 'Insurance', value: '−9%' },
    ],
  },
]

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug)
}
