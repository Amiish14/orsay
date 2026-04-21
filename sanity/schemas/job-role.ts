import { defineType, defineField } from 'sanity'

export const jobRole = defineType({
  name: 'jobRole',
  title: 'Job role',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'team', type: 'string' }),
    defineField({ name: 'location', type: 'string' }),
    defineField({ name: 'type', type: 'string' }),
    defineField({ name: 'level', type: 'string' }),
    defineField({ name: 'compensation', type: 'string' }),
    defineField({ name: 'summary', type: 'text' }),
    defineField({ name: 'responsibilities', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'requirements', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'applyUrl', type: 'url' }),
    defineField({ name: 'active', type: 'boolean', initialValue: true }),
  ],
})
