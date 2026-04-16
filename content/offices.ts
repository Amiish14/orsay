export interface Office {
  city: string
  label: string
  role: string
  description?: string
  address?: string
  phone?: string
  email: string
  geo: { lat: number; lng: number }
}

export const offices: Office[] = [
  {
    city: 'Delhi',
    label: 'Delhi — Registered Office',
    role: 'Headquarters',
    description:
      'Registered office, investor relations, and central client-services desk.',
    address:
      '319-320, 3rd Floor, Somdutt Chambers II, Bhikaji Cama Place, New Delhi 110066, India',
    phone: '+91-124-4873302',
    email: 'delhi@orsayinternational.com',
    geo: { lat: 28.5692, lng: 77.1868 },
  },
  {
    city: 'Kolkata',
    label: 'Kolkata',
    role: 'East India regional office',
    description:
      'Regional office covering East India — rolling stock, metals, and heavy engineering corridors.',
    email: 'kolkata@orsayinternational.com',
    geo: { lat: 22.5726, lng: 88.3639 },
  },
  {
    city: 'Chennai',
    label: 'Chennai',
    role: 'South India regional office',
    description:
      'Regional office covering South India — auto ancillary, railway workshops, and port-linked industrial activity.',
    email: 'chennai@orsayinternational.com',
    geo: { lat: 13.0827, lng: 80.2707 },
  },
  {
    city: 'Hyderabad',
    label: 'Hyderabad',
    role: 'Telangana & Andhra Pradesh regional office',
    description:
      'Regional office covering Telangana and Andhra Pradesh — power equipment, pharmaceuticals, and electronics.',
    email: 'hyderabad@orsayinternational.com',
    geo: { lat: 17.385, lng: 78.4867 },
  },
  {
    city: 'Baroda',
    label: 'Baroda (Vadodara)',
    role: 'Gujarat regional office',
    description:
      'Regional office covering Gujarat — chemicals, petrochemicals, heavy fabrication, and the Savli-Manjusar industrial belt.',
    email: 'baroda@orsayinternational.com',
    geo: { lat: 22.3072, lng: 73.1812 },
  },
  {
    city: 'Mumbai',
    label: 'Mumbai',
    role: 'West India regional office',
    description:
      'Regional office covering West India — port logistics, project cargo, and financial services corridor.',
    email: 'mumbai@orsayinternational.com',
    geo: { lat: 19.076, lng: 72.8777 },
  },
]
