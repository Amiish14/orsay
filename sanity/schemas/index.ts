import { type SchemaTypeDefinition } from 'sanity'
import { siteSettings } from './site-settings'
import { page } from './page'
import { solution } from './solution'
import { industry } from './industry'
import { caseStudy } from './case-study'
import { post } from './post'
import { whitepaper } from './whitepaper'
import { leader } from './leader'
import { office } from './office'
import { jobRole } from './job-role'
import { testimonial } from './testimonial'
import { certification } from './certification'
import { partner } from './partner'
import { navItem } from './nav-item'
import { seoMeta } from './seo-meta'

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  page,
  solution,
  industry,
  caseStudy,
  post,
  whitepaper,
  leader,
  office,
  jobRole,
  testimonial,
  certification,
  partner,
  navItem,
  seoMeta,
]
