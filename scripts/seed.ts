/**
 * Seed the Sanity dataset with Orsay’s launch content: solutions, industries,
 * case studies, posts, offices, leaders, jobs, and certifications.
 *
 * Usage:
 *   SANITY_API_TOKEN=<write-token> \
 *   NEXT_PUBLIC_SANITY_PROJECT_ID=<id> \
 *   NEXT_PUBLIC_SANITY_DATASET=production \
 *   npm run seed
 *
 * The Sanity content is the same data served statically by the site today —
 * this script simply uploads it so editors can maintain it in Sanity Studio.
 */
import { createClient } from 'next-sanity'
import { solutions } from '../content/solutions'
import { industries } from '../content/industries'
import { caseStudies } from '../content/case-studies'
import { posts } from '../content/posts'
import { jobs } from '../content/jobs'
import { offices } from '../content/offices'
import { leaders } from '../content/leadership'
import { certifications } from '../content/certifications'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const token = process.env.SANITY_API_TOKEN

if (!projectId || !token) {
  console.error(
    'Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_TOKEN — cannot seed.',
  )
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: '2024-08-01',
  useCdn: false,
})

async function upsert(doc: Record<string, unknown>) {
  // @ts-expect-error — Sanity accepts arbitrary doc shape at runtime.
  await client.createOrReplace(doc)
}

async function main() {
  console.log('Seeding solutions…')
  for (const s of solutions) {
    await upsert({
      _type: 'solution',
      _id: `solution-${s.slug}`,
      title: s.title,
      slug: { current: s.slug, _type: 'slug' },
      tagline: s.tagline,
      eyebrow: s.eyebrow,
      whoFor: s.whoFor,
      features: s.whatItDoes.map((f) => ({
        _type: 'object',
        _key: f.title.replace(/\s+/g, '-').toLowerCase(),
        title: f.title,
        body: f.body,
      })),
      howItWorks: s.howItWorks ?? [],
      security: s.security ?? [],
    })
  }

  console.log('Seeding industries…')
  for (const i of industries) {
    await upsert({
      _type: 'industry',
      _id: `industry-${i.slug}`,
      title: i.title,
      slug: { current: i.slug, _type: 'slug' },
      tagline: i.tagline,
    })
  }

  console.log('Seeding case studies…')
  for (const c of caseStudies) {
    await upsert({
      _type: 'caseStudy',
      _id: `case-${c.slug}`,
      title: c.title,
      slug: { current: c.slug, _type: 'slug' },
      client: c.client,
      geography: c.geography,
      year: c.year,
      headline: c.headline,
      metrics: c.metrics.map((m, k) => ({
        _type: 'object',
        _key: `m-${k}`,
        ...m,
      })),
    })
  }

  console.log('Seeding posts…')
  for (const p of posts) {
    await upsert({
      _type: 'post',
      _id: `post-${p.slug}`,
      title: p.title,
      slug: { current: p.slug, _type: 'slug' },
      dek: p.dek,
      topic: p.topic,
      author: p.author,
      publishedAt: p.publishedAt,
      takeaways: p.takeaways ?? [],
    })
  }

  console.log('Seeding jobs…')
  for (const j of jobs) {
    await upsert({
      _type: 'jobRole',
      _id: `job-${j.slug}`,
      title: j.title,
      slug: { current: j.slug, _type: 'slug' },
      team: j.team,
      location: j.location,
      type: j.type,
      level: j.level,
      compensation: j.compensation,
      summary: j.summary,
      responsibilities: j.responsibilities,
      requirements: j.requirements,
      active: true,
    })
  }

  console.log('Seeding offices…')
  for (const o of offices) {
    await upsert({
      _type: 'office',
      _id: `office-${o.city.toLowerCase()}`,
      city: o.city,
      label: o.label,
      role: o.role,
      address: o.address ?? '',
      phone: o.phone ?? '',
      email: o.email,
      geo: { _type: 'geopoint', lat: o.geo.lat, lng: o.geo.lng },
    })
  }

  console.log('Seeding leaders…')
  for (const [i, l] of leaders.entries()) {
    await upsert({
      _type: 'leader',
      _id: `leader-${l.slug}`,
      name: l.name,
      slug: { current: l.slug, _type: 'slug' },
      title: l.title,
      bio: l.bio,
      order: i,
    })
  }

  console.log('Seeding certifications…')
  for (const c of certifications) {
    await upsert({
      _type: 'certification',
      _id: `cert-${c.name.replace(/\s+/g, '-').toLowerCase()}`,
      name: c.name,
      scope: c.scope,
      body: c.body,
      validity: c.renewal,
    })
  }

  console.log('Seed complete.')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
