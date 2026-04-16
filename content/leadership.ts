export interface Leader {
  slug: string
  name: string
  title: string
  bio: string
  imagePrompt: string
  linkedin?: string
}

export const leaders: Leader[] = [
  {
    slug: 'nilesh-kumar-sinha',
    name: 'Nilesh Kumar Sinha',
    title: 'Director',
    bio: 'Nilesh is Director of Orsay International and a founder-director of the associated Procam Group. His career in project logistics, procurement, and industrial services spans from 1998, with earlier leadership roles at ABC India, Lee & Muirhead, Hyundai Rotem, and Allcargo Logistics before founding his own ventures. He serves as Honorary General Secretary of the Institute of Chartered Shipbrokers (Madras Branch), is an industry panellist at the Army Institute of Management Kolkata, and has been featured at HLPFI, Project Cargo Weekly, and on the Project Cargo Professionals podcast. Nilesh drives Orsay’s strategy, investor relationships, and its in-house digital product roadmap.',
    imagePrompt:
      'Professional corporate headshot of a senior Indian executive in his 50s, wearing a dark navy business suit with open-collar shirt, warm confident smile, photographed against a softly blurred modern office background, cinematic lighting, shallow depth of field, 4:5 portrait.',
  },
  {
    slug: 'tg-ramalingam',
    name: 'T.G. Ramalingam',
    title: 'Director',
    bio: 'T.G. Ramalingam brings decades of operational and commercial depth to Orsay. His background spans heavy engineering, project procurement, and partner management across the Indian subcontinent. He oversees Orsay’s sourcing execution, quality governance, and the development of the firm’s regional footprint in South India.',
    imagePrompt:
      'Professional corporate headshot of a senior Indian executive, dark suit, neutral background, confident expression, 4:5 portrait.',
  },
]
