import { defineType, defineField } from 'sanity'

export const industry = defineType({
  name: 'industry',
  title: 'Industry',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'tagline', type: 'string' }),
    defineField({ name: 'body', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'heroImage', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'clientTypes', type: 'array', of: [{ type: 'string' }] }),
    defineField({
      name: 'featuredCase',
      type: 'reference',
      to: [{ type: 'caseStudy' }],
    }),
    defineField({ name: 'seo', type: 'seoMeta' }),
  ],
})
