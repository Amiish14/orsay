import { defineType, defineField } from 'sanity'

export const navItem = defineType({
  name: 'navItem',
  title: 'Nav item',
  type: 'document',
  fields: [
    defineField({ name: 'label', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'href', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'description', type: 'string' }),
    defineField({
      name: 'children',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'navItem' }] }],
    }),
  ],
})
