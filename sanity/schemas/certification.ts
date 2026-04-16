import { defineType, defineField } from 'sanity'

export const certification = defineType({
  name: 'certification',
  title: 'Certification',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'body', type: 'text' }),
    defineField({ name: 'scope', type: 'text' }),
    defineField({ name: 'validity', type: 'string' }),
    defineField({ name: 'logo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'pdf', type: 'file' }),
  ],
})
