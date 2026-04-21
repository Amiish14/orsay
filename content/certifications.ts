export interface Certification {
  name: string
  scope: string
  body: string
  renewal: string
}

export const certifications: Certification[] = [
  {
    name: 'ISO 9001:2015',
    scope:
      'Integrated procurement, sourcing, and digital services delivery across all Orsay offices.',
    body: 'Quality Management System certification issued by an accredited certification body. Surveillance audits are conducted annually; full re-certification every three years.',
    renewal: '3-year cycle, annual surveillance.',
  },
  {
    name: 'IATA',
    scope:
      'International air freight forwarding within our associated logistics operations.',
    body: 'Accreditation by the International Air Transport Association, enabling Orsay-supported shipments on global air-cargo networks under standard IATA documentation.',
    renewal: 'Annual.',
  },
  {
    name: 'MTO',
    scope: 'Multimodal transport operations within and from India.',
    body: 'Licensed Multimodal Transport Operator under the Indian Multimodal Transportation of Goods Act, supporting integrated sea-road-rail carriage under a single document.',
    renewal: 'Periodic renewal per Indian regulation.',
  },
  {
    name: 'EcoVadis',
    scope:
      'Sustainability rating covering environment, labour & human rights, ethics, and sustainable procurement.',
    body: 'External sustainability assessment. Orsay publishes its score in response to qualified buyer requests under NDA.',
    renewal: 'Annual assessment.',
  },
  {
    name: 'ICS — Madras Branch',
    scope:
      'Institutional membership of the Institute of Chartered Shipbrokers, Madras Branch.',
    body: 'Orsay leadership serves on the Madras Branch committee and contributes to regional maritime training and industry forums.',
    renewal: 'Annual.',
  },
]
