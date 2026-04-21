import { defineType, defineField } from 'sanity'

export const office = defineType({
  name: 'office',
  title: 'Office',
  type: 'document',
  fields: [
    defineField({ name: 'city', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'label', type: 'string' }),
    defineField({ name: 'role', type: 'string' }),
    defineField({ name: 'address', type: 'text', rows: 2 }),
    defineField({ name: 'phone', type: 'string' }),
    defineField({ name: 'email', type: 'string' }),
    defineField({
      name: 'geo',
      type: 'geopoint',
    }),
    defineField({ name: 'order', type: 'number' }),
  ],
})
