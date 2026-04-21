import { defineType, defineField } from 'sanity'

export const seoMeta = defineType({
  name: 'seoMeta',
  title: 'SEO metadata',
  type: 'object',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.max(70) }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 3,
      validation: (r) => r.max(180),
    }),
    defineField({
      name: 'ogImage',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({ name: 'noindex', type: 'boolean' }),
  ],
})
