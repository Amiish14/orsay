import { defineType, defineField } from 'sanity'

export const page = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'hero', type: 'object', fields: [
      { name: 'eyebrow', type: 'string' },
      { name: 'title', type: 'string' },
      { name: 'subtitle', type: 'text' },
      { name: 'image', type: 'image', options: { hotspot: true } },
    ] }),
    defineField({ name: 'body', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'seo', type: 'seoMeta' }),
  ],
})
