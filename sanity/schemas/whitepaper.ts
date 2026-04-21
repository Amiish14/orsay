import { defineType, defineField } from 'sanity'

export const whitepaper = defineType({
  name: 'whitepaper',
  title: 'Whitepaper',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'teaser', type: 'text' }),
    defineField({ name: 'topic', type: 'string' }),
    defineField({ name: 'pages', type: 'number' }),
    defineField({ name: 'pdf', type: 'file' }),
    defineField({ name: 'gated', type: 'boolean', initialValue: true }),
    defineField({ name: 'seo', type: 'seoMeta' }),
  ],
})
