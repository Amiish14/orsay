export interface SolutionFeature {
  title: string
  body: string
}

export interface Solution {
  slug: string
  title: string
  tagline: string
  eyebrow?: string
  hero: {
    title: string
    subtitle: string
    primaryCta?: { label: string; href: string }
    secondaryCta?: { label: string; href: string }
  }
  whoFor: string[]
  whatItDoes: SolutionFeature[]
  howItWorks?: string[]
  why?: string[]
  security?: string[]
  engagement?: SolutionFeature[]
  closing?: string
}

export const solutions: Solution[] = [
  {
    slug: 'sourcing-representation',
    title: 'Sourcing & Representation',
    tagline: 'Your India agent, on the ground.',
    hero: {
      title: 'Your India agent, on the ground.',
      subtitle:
        'Orsay acts as the single point of accountability between a global buyer and the Indian supplier ecosystem — from identifying qualified vendors, to negotiating commercials, to running inspections, to resolving disputes.',
      primaryCta: { label: 'Request a sourcing assessment', href: '/contact' },
      secondaryCta: { label: 'See case studies', href: '/case-studies' },
    },
    whoFor: [
      'Global OEMs who want to source components from India but don’t have a local team.',
      'EPC contractors who need India-made equipment for overseas projects.',
      'Procurement heads consolidating low-cost country sourcing into a single managed partner.',
    ],
    whatItDoes: [
      {
        title: 'Supplier discovery',
        body: 'We identify qualified manufacturers across India’s industrial clusters.',
      },
      {
        title: 'Technical qualification',
        body: 'Engineering review of drawings, tolerances, and certifications.',
      },
      {
        title: 'Commercial negotiation',
        body: 'Pricing, payment terms, Incoterms, lead times.',
      },
      {
        title: 'Quality inspection',
        body: 'In-process and pre-shipment inspection by our engineers.',
      },
      {
        title: 'Logistics coordination',
        body: 'Shipping, customs, documentation through our partner network.',
      },
      {
        title: 'Ongoing representation',
        body: 'We remain the client’s India voice for the life of the contract.',
      },
    ],
    howItWorks: [
      'Brief: You share the specification, volume, target price, and timeline.',
      'Assess: We evaluate feasibility within 5 working days and share a sourcing plan.',
      'Source: We shortlist 3-5 suppliers, vetted technically and commercially.',
      'Contract: We structure the contract in your name, with Orsay as agent.',
      'Deliver: We oversee production, QC, and shipment to your designated port.',
      'Maintain: Monthly governance reviews, exception management, renewal planning.',
    ],
    why: [
      '15+ years of India sourcing depth across heavy engineering, railways, power, and process industries.',
      'Engineering-led qualification — our reviewers are qualified mechanical, electrical, and electronics engineers.',
      'Independent of any single supplier — our incentive is your outcome, not a hidden commission.',
      'Documented methodology, audit-ready files, ISO 9001-governed process.',
    ],
  },
  {
    slug: 'esourcing-pro',
    title: 'eSourcing Pro',
    tagline: 'The auction engine that pays for itself in one category.',
    eyebrow: 'Flagship platform',
    hero: {
      title: 'The auction engine that pays for itself in one category.',
      subtitle:
        'eSourcing Pro is Orsay’s in-house e-auction and e-sourcing platform — used by procurement teams to run reverse and forward auctions, manage RFx events, and capture every negotiation in a single auditable trail.',
      primaryCta: { label: 'Request a demo', href: '/contact?topic=esourcing-pro' },
      secondaryCta: { label: 'See ROI calculator', href: '/solutions/esourcing-pro#roi' },
    },
    whoFor: [
      'Procurement heads running ₹50 Cr+ annual direct spend looking for category savings.',
      'PSU buyers needing tender-compliant, audit-trailed reverse auctions.',
      'SME SCM companies wanting enterprise auction capability without SAP-Ariba cost.',
    ],
    whatItDoes: [
      {
        title: 'All auction types',
        body: 'English reverse, Dutch, Japanese, sealed-bid, multi-parameter.',
      },
      {
        title: 'RFx management',
        body: 'RFI, RFP, RFQ with supplier response tracking.',
      },
      {
        title: 'Supplier onboarding',
        body: 'Self-service registration, document capture, qualification workflows.',
      },
      {
        title: 'Rules engine',
        body: 'Finance rules, timing rules, bidding rules, currency rules.',
      },
      {
        title: 'Multi-currency, multi-location',
        body: 'Run auctions across geographies with local rules.',
      },
      {
        title: 'Real-time analytics',
        body: 'Savings dashboards, supplier participation, bid histories.',
      },
    ],
    howItWorks: [
      'Category analysis — data-driven spend analysis identifies auction-ready categories.',
      'Supplier development — pre-qualified supplier panel for each category.',
      'Event setup — auction rules, lot structure, reserve prices configured on the platform.',
      'Auction day — live event with Orsay support, clear bidding rules, transparent outcome.',
      'Award — recommendation to buyer, contract execution, supplier onboarding.',
    ],
    engagement: [
      {
        title: 'Platform licence',
        body: 'You run your own auctions, we provide the software and support.',
      },
      {
        title: 'Managed service',
        body: 'We run the auction as a service. Outcome-based pricing available.',
      },
      {
        title: 'Full e-sourcing partnership',
        body: 'We function as part of your procurement team under service-level agreement.',
      },
    ],
    security: [
      'TLS 1.3 in transit, AES-256 at rest.',
      'Role-based access control with MFA.',
      'Full audit trail, immutable event log.',
      'DPDPA 2023 aligned, GDPR-aware architecture.',
      'SOC 2 Type II — roadmap, target 2026.',
    ],
  },
  {
    slug: 'spend-management',
    title: 'Spend Management',
    tagline: 'Every rupee spent. One dashboard. One truth.',
    hero: {
      title: 'Every rupee spent. One dashboard. One truth.',
      subtitle:
        'Orsay’s Spend Management suite ingests data from your ERPs, invoices, and card systems, classifies it to a standard taxonomy, and gives procurement leadership a single view of spend across entities, geographies, and categories.',
      primaryCta: { label: 'Book a consultation', href: '/contact?topic=spend-management' },
    },
    whoFor: [
      'CFOs who want maverick spend eliminated and compliance improved.',
      'CPOs running category strategy across multiple business units.',
      'Shared Services heads consolidating visibility across legal entities.',
    ],
    whatItDoes: [
      {
        title: 'Spend ingestion',
        body: 'Automated pulls from SAP, Oracle, Tally, and flat files.',
      },
      {
        title: 'Classification',
        body: 'AI-assisted tagging to a client-specific or standard (UNSPSC) taxonomy.',
      },
      {
        title: 'Analytics',
        body: 'Spend cube, supplier concentration, price variance, payment terms.',
      },
      {
        title: 'Savings tracking',
        body: 'Before/after view on categories that have gone through auction.',
      },
      {
        title: 'Maverick spend detection',
        body: 'Flags purchases outside preferred suppliers or contracts.',
      },
    ],
    howItWorks: [
      'Data connection — we connect to your finance and procurement systems (API or scheduled file feed).',
      'Classification — spend is mapped to your taxonomy within 4 weeks of go-live.',
      'Dashboard delivery — role-based dashboards for CFO, CPO, category managers.',
      'Ongoing governance — monthly reviews with an Orsay analyst embedded in your category strategy.',
    ],
  },
  {
    slug: 'warehouse-management',
    title: 'Warehouse Management System',
    tagline: 'Your India inventory. Live. Accurate. Accountable.',
    hero: {
      title: 'Your India inventory. Live. Accurate. Accountable.',
      subtitle:
        'Orsay WMS — part of the Proconnect suite — tracks every SKU from inbound gate to outbound dispatch across single-site and multi-site warehouse operations.',
      primaryCta: { label: 'Request a walkthrough', href: '/contact?topic=wms' },
    },
    whoFor: [
      'Global OEMs with India inventory sitting at third-party warehouses they don’t own.',
      '3PL operators managing multiple client SKUs under one roof.',
      'Industrial buyers running consignment stock at supplier locations.',
    ],
    whatItDoes: [
      { title: 'Inbound', body: 'Gate entry, ASN matching, quality hold, put-away rules.' },
      { title: 'Storage', body: 'Bin-level tracking, FIFO/LIFO/FEFO logic, cycle counting.' },
      { title: 'Outbound', body: 'Pick/pack/ship, wave planning, load scheduling.' },
      { title: 'Visibility', body: 'Client portal with live stock, ageing, shrinkage reports.' },
      { title: 'Mobile', body: 'Android handheld scanner application.' },
      { title: 'Integration', body: 'ERP sync, e-way bill, GST-ready invoicing.' },
    ],
  },
  {
    slug: 'proconnect-erp',
    title: 'Proconnect ERP',
    tagline: 'The business suite your India entity actually needs.',
    hero: {
      title: 'The business suite your India entity actually needs.',
      subtitle:
        'Proconnect is Orsay’s in-house generic resource planning platform — CRM, Project Management, HR, Payroll, Assets, Inventory, Contracts & POs, Finance, and Knowledge Management, delivered on a single modular architecture.',
      primaryCta: { label: 'Request a demo', href: '/contact?topic=proconnect' },
    },
    whoFor: [
      'Global companies standing up a 50–500 user India operation.',
      'Mid-market industrial firms outgrowing Tally and Excel.',
      'Groups consolidating legacy silos into one modern platform.',
    ],
    whatItDoes: [
      { title: 'CRM', body: 'Leads, opportunities, accounts, activities.' },
      { title: 'Project Management', body: 'WBS, milestones, resource allocation, time tracking.' },
      { title: 'HR & Payroll', body: 'Employee master, attendance, payroll, statutory compliance.' },
      { title: 'Asset Management', body: 'Fixed assets register, depreciation, maintenance.' },
      { title: 'Inventory & Warehouse', body: 'Stock, BOM, transfers, cycle counts.' },
      { title: 'Contract & PO', body: 'Approval workflows, vendor records, ageing.' },
      { title: 'Financial Management', body: 'GL, AP, AR, reconciliations, reporting.' },
      { title: 'Knowledge Management', body: 'SOPs, document control, audit trails.' },
    ],
    why: [
      'India-first — GST, TDS, PF, ESI, e-way bill, e-invoicing out of the box.',
      'Modular — turn on only the modules you need; pay only for what you use.',
      'TCO — typically 40–60% lower than Tier-1 ERP for sub-500 user deployments.',
      'In-house — customisations owned by Orsay’s development team, no third-party dependencies.',
    ],
  },
  {
    slug: 'phrms',
    title: 'PHRMS',
    tagline: 'India payroll, without the panic.',
    hero: {
      title: 'India payroll, without the panic.',
      subtitle:
        'PHRMS is Orsay’s human resources and payroll platform — purpose-built for Indian statutory complexity, compliance-first from day one.',
      primaryCta: { label: 'Request a demo', href: '/contact?topic=phrms' },
    },
    whoFor: [
      'Global companies running a 50–500 headcount India operation.',
      'Indian SMEs moving off Excel-based payroll.',
      'Fast-growing startups preparing for audit and due diligence.',
    ],
    whatItDoes: [
      {
        title: 'Employee lifecycle',
        body: 'Onboarding, confirmation, transfer, exit.',
      },
      {
        title: 'Payroll',
        body: 'Monthly processing, arrears, full & final settlement.',
      },
      {
        title: 'Statutory',
        body: 'PF, ESI, PT, TDS, LWF, gratuity — all auto-computed, return-ready.',
      },
      {
        title: 'Leave & attendance',
        body: 'Policy engine, biometric integration, regularisation.',
      },
      {
        title: 'New Labour Codes',
        body: 'Ready for Wage Code, Social Security, IR, OSH implementation.',
      },
      {
        title: 'Self-service',
        body: 'Mobile-first employee portal, digital payslips, IT declarations.',
      },
      {
        title: 'Manager dashboards',
        body: 'Headcount, cost, attrition, diversity.',
      },
    ],
  },
  {
    slug: 'telematics-vts',
    title: 'Telematics / VTS',
    tagline:
      'Your fleet, visible. Your drivers, accountable. Your fuel, protected.',
    hero: {
      title:
        'Your fleet, visible. Your drivers, accountable. Your fuel, protected.',
      subtitle:
        'Orsay Telematics / Vehicle Tracking System combines GPS hardware, driver-behaviour analytics, and a fleet operations dashboard — deployed, integrated, and supported end-to-end.',
      primaryCta: { label: 'Request a demo', href: '/contact?topic=telematics' },
    },
    whoFor: [
      'Fleet operators running 20–500 commercial vehicles.',
      '3PL companies needing client-facing live visibility.',
      'Industrial buyers monitoring owned or contracted yard movements.',
    ],
    whatItDoes: [
      { title: 'Live GPS tracking', body: 'Geofencing, route history.' },
      {
        title: 'Driver behaviour',
        body: 'Harsh braking, over-speeding, idling.',
      },
      {
        title: 'Fuel analytics',
        body: 'Theft detection, refuelling reconciliation.',
      },
      {
        title: 'Trip automation',
        body: 'Auto start/stop, duty logs, POD capture.',
      },
      {
        title: 'Regulatory',
        body: 'AIS-140 compliance for commercial vehicles in India.',
      },
      {
        title: 'Integration',
        body: 'Feeds into Proconnect ERP and WMS for end-to-end chain visibility.',
      },
    ],
  },
]

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug)
}
