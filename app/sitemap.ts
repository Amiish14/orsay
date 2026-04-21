import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site'
import { solutions } from '@/content/solutions'
import { industries } from '@/content/industries'
import { caseStudies } from '@/content/case-studies'
import { posts } from '@/content/posts'
import { jobs } from '@/content/jobs'

const STATIC_ROUTES = [
  '',
  '/about',
  '/about/leadership',
  '/about/partners',
  '/about/certifications',
  '/about/offices',
  '/solutions',
  '/industries',
  '/case-studies',
  '/resources',
  '/resources/blog',
  '/resources/whitepapers',
  '/resources/webinars',
  '/careers',
  '/contact',
  '/partners',
  '/investors',
  '/trust',
  '/privacy',
  '/terms',
  '/dpdpa-gdpr',
  '/cookies',
  '/accessibility',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url
  const now = new Date()

  const staticEntries = STATIC_ROUTES.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: path === '' ? 1 : 0.7,
  }))

  const solutionEntries = solutions.map((s) => ({
    url: `${base}/solutions/${s.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const industryEntries = industries.map((i) => ({
    url: `${base}/industries/${i.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const caseEntries = caseStudies.map((c) => ({
    url: `${base}/case-studies/${c.slug}`,
    lastModified: new Date(`${c.year}-06-01`),
    changeFrequency: 'yearly' as const,
    priority: 0.6,
  }))

  const postEntries = posts.map((p) => ({
    url: `${base}/resources/blog/${p.slug}`,
    lastModified: new Date(p.publishedAt),
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }))

  const jobEntries = jobs.map((j) => ({
    url: `${base}/careers/${j.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.5,
  }))

  return [
    ...staticEntries,
    ...solutionEntries,
    ...industryEntries,
    ...caseEntries,
    ...postEntries,
    ...jobEntries,
  ]
}
