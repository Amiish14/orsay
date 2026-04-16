export interface Job {
  slug: string
  title: string
  team: string
  location: string
  type: string
  level: string
  compensation: string
  summary: string
  responsibilities: string[]
  requirements: string[]
}

export const jobs: Job[] = [
  {
    slug: 'head-of-technology',
    title: 'Head of Technology',
    team: 'Technology',
    location: 'Kolkata / Remote (India)',
    type: 'Full-time',
    level: 'Leadership — 12+ years',
    compensation: 'Competitive + ESOP',
    summary:
      'Own the Orsay digital product stack — eSourcing Pro, Proconnect, PHRMS — as technical lead for a 10–15 person engineering team. Report to the Director.',
    responsibilities: [
      'Set and execute the three-product roadmap across eSourcing Pro, Proconnect, PHRMS.',
      'Lead and grow a 10–15 person engineering team across product, platform, and QA.',
      'Own production reliability, security posture, and cost envelope.',
      'Partner with Sourcing and Client Services to translate field insight into product.',
      'Represent the technology function in client, investor, and audit conversations.',
    ],
    requirements: [
      '12+ years in software engineering with at least 4 in leadership.',
      'Deep hands-on in Next.js or a comparable modern web stack, Node.js, PostgreSQL, AWS.',
      'History of shipping a B2B SaaS product at scale; procurement or ERP experience a strong plus.',
      'Security-aware — familiar with SSDLC, SOC 2, ISO 27001.',
      'Excellent written communication; comfortable in board-level forums.',
    ],
  },
  {
    slug: 'senior-category-manager-heavy-eng',
    title: 'Senior Category Manager — Heavy Engineering',
    team: 'Sourcing & Representation',
    location: 'Delhi or Pune',
    type: 'Full-time',
    level: 'Senior — 10+ years',
    compensation: 'Competitive + variable',
    summary:
      'Lead sourcing engagements across castings, fabrications, and machined components. Own the full cycle from supplier discovery to post-award governance.',
    responsibilities: [
      'Own category strategy for at least four client engagements.',
      'Qualify suppliers across Pune, Coimbatore, Rajkot, Faridabad clusters.',
      'Run e-sourcing events on eSourcing Pro, partnering with the platform team.',
      'Negotiate commercial terms and structure contracts under Orsay representation.',
      'Run monthly governance reviews with clients.',
    ],
    requirements: [
      '10+ years in procurement, engineering buying, or heavy-industry sales.',
      'Demonstrable history of closed-loop category outcomes.',
      'Mechanical engineering background preferred.',
      'Comfortable on a shop floor and in a C-suite conversation.',
    ],
  },
  {
    slug: 'bdm-europe-desk',
    title: 'Business Development Manager — Europe desk',
    team: 'Client Services',
    location: 'Delhi / Remote Europe',
    type: 'Full-time',
    level: 'Senior — 8+ years',
    compensation: 'Competitive + variable + ESOP',
    summary:
      'Build pipeline of European OEMs and EPC contractors seeking India sourcing, representation, and procurement technology.',
    responsibilities: [
      'Own Europe pipeline generation, qualification, and conversion.',
      'Represent Orsay at European trade events and partner conferences.',
      'Partner with Sourcing leads to scope technical engagements.',
      'Build the Orsay Europe narrative in collaboration with marketing.',
    ],
    requirements: [
      '8+ years enterprise sales, procurement BPO, or India-inbound advisory.',
      'Track record of six-figure EUR deal closures.',
      'German or French fluency a strong plus.',
      'Willing to travel across EMEA and to India quarterly.',
    ],
  },
  {
    slug: 'implementation-consultant-proconnect',
    title: 'Implementation Consultant — Proconnect ERP',
    team: 'Technology — Delivery',
    location: 'Delhi / Hyderabad',
    type: 'Full-time',
    level: 'Mid-senior — 5+ years',
    compensation: 'Competitive',
    summary:
      'Deploy ERP modules at client sites, train users, own go-live — from kick-off to stabilisation.',
    responsibilities: [
      'Run module discovery workshops with client finance, HR, operations.',
      'Configure Proconnect modules to client requirements.',
      'Lead data migration, UAT, and go-live.',
      'Provide two-week hypercare post-go-live.',
    ],
    requirements: [
      '5+ years implementing an ERP (SAP, Oracle, MS Dynamics, NetSuite, or in-house).',
      'Strong process-mapping and documentation skills.',
      'Willingness to travel 30–40% within India.',
    ],
  },
  {
    slug: 'quality-engineer-supplier-audits',
    title: 'Quality Engineer — Supplier Audits',
    team: 'Sourcing & Representation',
    location: 'Mumbai / Baroda',
    type: 'Full-time',
    level: 'Mid-level — 5+ years',
    compensation: 'Competitive + travel allowance',
    summary:
      'Travel to supplier facilities, run in-process and pre-shipment inspections, write clean audit reports.',
    responsibilities: [
      'Conduct factory audits to Orsay and client standards.',
      'Perform dimensional, metallurgical, and functional checks.',
      'Author inspection reports with clear pass / hold / reject reasoning.',
      'Maintain the supplier quality database on Proconnect.',
    ],
    requirements: [
      'BE/B.Tech Mechanical Engineering.',
      '5+ years in supplier quality assurance or third-party inspection.',
      'Comfortable with GD&T, NDT basics, and heavy-engineering metallurgy.',
      'Willingness to travel 60%+ within India.',
    ],
  },
]

export function getJob(slug: string) {
  return jobs.find((j) => j.slug === slug)
}
