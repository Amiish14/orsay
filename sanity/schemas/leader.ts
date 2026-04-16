import { defineType, defineField } from 'sanity'

export const leader = defineType({
  name: 'leader',
  title: 'Leader',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'name' } }),
    defineField({ name: 'title', type: 'string' }),
    defineField({ name: 'bio', type: 'text', rows: 6 }),
    defineField({ name: 'photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'linkedin', type: 'url' }),
    defineField({ name: 'order', type: 'number' }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'order',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
})
