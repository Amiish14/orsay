export interface Industry {
  slug: string
  title: string
  tagline: string
  body: string
  highlights: string[]
  imagePrompt: string
}

export const industries: Industry[] = [
  {
    slug: 'railways-rolling-stock',
    title: 'Railways & Rolling Stock',
    tagline:
      'From coach interiors to signalling — India-depth for the rail ecosystem.',
    body: 'Orsay has served the Indian railway and rolling-stock ecosystem since its founding — across coaches, traction systems, signalling components, brake systems, and electricals. We understand the RDSO qualification framework, the PSU procurement rhythm, and the metro operators’ technical documentation standards. Typical engagements span component sourcing for overseas coach builders, representation for international signalling OEMs, and modernisation advisory for transit operators.',
    highlights: [
      'RDSO qualification framework navigated end-to-end.',
      'Pan-India supplier panel across ICF, RCF, MCF corridors.',
      'Metro technical documentation and homologation support.',
    ],
    imagePrompt:
      'Modern Indian metro train at a platform, clean architectural lines, evening lighting, 16:9.',
  },
  {
    slug: 'power-energy',
    title: 'Power & Energy',
    tagline:
      'Thermal, renewable, transmission, distribution — sourced and supervised.',
    body: 'From thermal and hydro equipment to renewable-power BOP components to transmission and distribution hardware — Orsay sources, inspects, and represents across the power value chain. Our engagements include high-voltage switchgear sourcing for utility clients, renewable-park BOP supplier management, and transmission-tower fabrication oversight.',
    highlights: [
      'High-voltage switchgear and transformer sourcing.',
      'Renewable-park BOP supplier management.',
      'Transmission and distribution hardware oversight.',
    ],
    imagePrompt:
      'Solar farm with transmission towers at sunrise in Indian desert landscape, 16:9.',
  },
  {
    slug: 'heavy-engineering',
    title: 'Heavy Engineering',
    tagline:
      'Precision machining, fabrication, castings — vetted across India’s clusters.',
    body: 'Precision machining, heavy fabrication, castings, forgings, and assemblies. Orsay’s supplier panel spans the Pune, Coimbatore, Rajkot, and Faridabad industrial clusters — vetted for dimensional accuracy, metallurgy, and delivery discipline. Clients include global OEMs in material handling, construction equipment, and mining.',
    highlights: [
      'Pune, Coimbatore, Rajkot, Faridabad supplier depth.',
      'Dimensional-accuracy and metallurgy qualification.',
      'Construction equipment, material handling, mining.',
    ],
    imagePrompt:
      'CNC machining centre cutting a large metal component with sparks, industrial, 16:9.',
  },
  {
    slug: 'logistics-scm',
    title: 'Logistics & Supply Chain',
    tagline: '3PL, warehousing, cold chain — the digital SCM backbone.',
    body: 'Orsay’s digital products — WMS, Telematics, Spend Management — are most densely deployed across third-party logistics, warehousing, and cold-chain operators. We also advise SCM leaders on network design, procurement, and digital maturity.',
    highlights: [
      '3PL and warehousing operators running on Orsay WMS.',
      'Fleet telematics across 180+ vehicle deployments.',
      'Network design and digital-maturity advisory.',
    ],
    imagePrompt: 'Aerial view of an Indian logistics park with warehouses and trucks, 16:9.',
  },
  {
    slug: 'psu-government',
    title: 'PSU & Government',
    tagline: 'Tender-ready, compliance-first, audit-grade.',
    body: 'Public-sector buyers have specific constraints — GFR 2017 compliance, CVC guidelines, GeM integration, tender formats. Orsay’s eSourcing Pro is built for these constraints, and our sourcing operations understand how to operate inside them without shortcuts.',
    highlights: [
      'GFR 2017 and CVC-guideline compliant workflows.',
      'GeM integration and tender-format alignment.',
      'Full audit trail, immutable event logs.',
    ],
    imagePrompt:
      'Indian government office corridor with classical columns, warm lighting, 16:9.',
  },
]

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug)
}
