export const siteConfig = {
  name: 'Orsay International',
  legalName: 'Orsay International Pvt. Ltd.',
  tagline: 'Your India gateway for sourcing, procurement and digital operations.',
  description:
    'Orsay International handholds global companies through every step of their India journey — sourcing, procurement technology, and digital operations, under one contract.',
  url: 'https://orsayinternational.com',
  ogImage: '/og/default.svg',
  registered: 'Delhi, India',
  founded: 2010,
  email: {
    connect: 'connect@orsayinternational.com',
    privacy: 'privacy@orsayinternational.com',
    security: 'security@orsayinternational.com',
    accessibility: 'accessibility@orsayinternational.com',
    careers: 'careers@orsayinternational.com',
    media: 'media@orsayinternational.com',
    investors: 'investor-relations@orsayinternational.com',
  },
  phone: {
    landline: '+91-124-4873302',
    mobile: '+91-8800394601',
  },
  address: {
    line1: '319-320, 3rd Floor, Somdutt Chambers II',
    line2: 'Bhikaji Cama Place',
    city: 'New Delhi',
    state: 'Delhi',
    postalCode: '110066',
    country: 'India',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/orsay-international',
    youtube: '',
    twitter: '',
  },
} as const

export type SiteConfig = typeof siteConfig
