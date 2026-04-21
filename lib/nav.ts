export type NavItem = {
  label: string
  href: string
  description?: string
  children?: NavItem[]
}

export const primaryNav: NavItem[] = [
  {
    label: 'Solutions',
    href: '/solutions',
    children: [
      {
        label: 'Sourcing & Representation',
        href: '/solutions/sourcing-representation',
        description: 'Your India agent, on the ground.',
      },
      {
        label: 'eSourcing Pro',
        href: '/solutions/esourcing-pro',
        description: 'Reverse & forward auctions built for India procurement.',
      },
      {
        label: 'Spend Management',
        href: '/solutions/spend-management',
        description: 'Every rupee spent, one dashboard, one truth.',
      },
      {
        label: 'Warehouse Management',
        href: '/solutions/warehouse-management',
        description: 'Live inventory visibility across your India stock.',
      },
      {
        label: 'Proconnect ERP',
        href: '/solutions/proconnect-erp',
        description: 'The business suite your India entity actually needs.',
      },
      {
        label: 'PHRMS',
        href: '/solutions/phrms',
        description: 'India payroll without the panic.',
      },
      {
        label: 'Telematics / VTS',
        href: '/solutions/telematics-vts',
        description: 'Fleet and asset visibility, AIS-140 compliant.',
      },
    ],
  },
  {
    label: 'Industries',
    href: '/industries',
    children: [
      { label: 'Railways & Rolling Stock', href: '/industries/railways-rolling-stock' },
      { label: 'Power & Energy', href: '/industries/power-energy' },
      { label: 'Heavy Engineering', href: '/industries/heavy-engineering' },
      { label: 'Logistics & SCM', href: '/industries/logistics-scm' },
      { label: 'PSU & Government', href: '/industries/psu-government' },
    ],
  },
  {
    label: 'Case Studies',
    href: '/case-studies',
  },
  {
    label: 'Resources',
    href: '/resources',
    children: [
      { label: 'Blog', href: '/resources/blog' },
      { label: 'Whitepapers', href: '/resources/whitepapers' },
      { label: 'Webinars', href: '/resources/webinars' },
    ],
  },
  {
    label: 'About',
    href: '/about',
    children: [
      { label: 'Company', href: '/about' },
      { label: 'Leadership', href: '/about/leadership' },
      { label: 'Partners', href: '/about/partners' },
      { label: 'Certifications', href: '/about/certifications' },
      { label: 'Offices', href: '/about/offices' },
    ],
  },
]

export const footerNav = {
  solutions: [
    { label: 'Sourcing & Representation', href: '/solutions/sourcing-representation' },
    { label: 'eSourcing Pro', href: '/solutions/esourcing-pro' },
    { label: 'Spend Management', href: '/solutions/spend-management' },
    { label: 'Warehouse Management', href: '/solutions/warehouse-management' },
    { label: 'Proconnect ERP', href: '/solutions/proconnect-erp' },
    { label: 'PHRMS', href: '/solutions/phrms' },
    { label: 'Telematics / VTS', href: '/solutions/telematics-vts' },
  ],
  company: [
    { label: 'About', href: '/about' },
    { label: 'Leadership', href: '/about/leadership' },
    { label: 'Partners', href: '/about/partners' },
    { label: 'Certifications', href: '/about/certifications' },
    { label: 'Offices', href: '/about/offices' },
    { label: 'Careers', href: '/careers' },
  ],
  resources: [
    { label: 'Blog', href: '/resources/blog' },
    { label: 'Whitepapers', href: '/resources/whitepapers' },
    { label: 'Webinars', href: '/resources/webinars' },
    { label: 'Case Studies', href: '/case-studies' },
  ],
  engage: [
    { label: 'Contact', href: '/contact' },
    { label: 'Partner Programme', href: '/partners' },
    { label: 'Investor Relations', href: '/investors' },
    { label: 'Trust Centre', href: '/trust' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Use', href: '/terms' },
    { label: 'DPDPA & GDPR', href: '/dpdpa-gdpr' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Accessibility', href: '/accessibility' },
  ],
}
