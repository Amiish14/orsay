import { defineType, defineField } from 'sanity'

export const solution = defineType({
  name: 'solution',
  title: 'Solution',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'tagline', type: 'string' }),
    defineField({ name: 'eyebrow', type: 'string' }),
    defineField({
      name: 'heroImage',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({ name: 'heroAlt', type: 'string' }),
    defineField({ name: 'whoFor', type: 'array', of: [{ type: 'string' }] }),
    defineField({
      name: 'features',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', type: 'string' },
            { name: 'body', type: 'text' },
            { name: 'icon', type: 'string' },
          ],
        },
      ],
    }),
    defineField({ name: 'howItWorks', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'integrations', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'security', type: 'array', of: [{ type: 'string' }] }),
    defineField({
      name: 'pricing',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'tier', type: 'string' },
            { name: 'price', type: 'string' },
            { name: 'features', type: 'array', of: [{ type: 'string' }] },
          ],
        },
      ],
    }),
    defineField({
      name: 'faqs',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'q', type: 'string' },
            { name: 'a', type: 'text' },
          ],
        },
      ],
    }),
    defineField({
      name: 'caseStudy',
      type: 'reference',
      to: [{ type: 'caseStudy' }],
    }),
    defineField({ name: 'seo', type: 'seoMeta' }),
  ],
})
