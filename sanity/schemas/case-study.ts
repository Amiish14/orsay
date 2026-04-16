import { defineType, defineField } from 'sanity'

export const caseStudy = defineType({
  name: 'caseStudy',
  title: 'Case study',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'client', type: 'string' }),
    defineField({ name: 'industry', type: 'reference', to: [{ type: 'industry' }] }),
    defineField({ name: 'solution', type: 'reference', to: [{ type: 'solution' }] }),
    defineField({ name: 'geography', type: 'string' }),
    defineField({ name: 'year', type: 'number' }),
    defineField({ name: 'headline', type: 'text' }),
    defineField({ name: 'challenge', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'solutionBody', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'execution', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'outcome', type: 'array', of: [{ type: 'block' }] }),
    defineField({
      name: 'quote',
      type: 'object',
      fields: [
        { name: 'body', type: 'text' },
        { name: 'attribution', type: 'string' },
      ],
    }),
    defineField({
      name: 'metrics',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', type: 'string' },
            { name: 'value', type: 'string' },
          ],
        },
      ],
    }),
    defineField({ name: 'heroImage', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'seo', type: 'seoMeta' }),
  ],
})
