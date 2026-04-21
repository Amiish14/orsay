import { defineType, defineField } from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', initialValue: 'Orsay International' }),
    defineField({ name: 'tagline', type: 'string' }),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    defineField({ name: 'logo', type: 'image', options: { hotspot: true } }),
    defineField({
      name: 'defaultOgImage',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'social',
      type: 'object',
      fields: [
        { name: 'linkedin', type: 'url' },
        { name: 'youtube', type: 'url' },
        { name: 'twitter', type: 'url' },
      ],
    }),
    defineField({
      name: 'primaryNav',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'navItem' }] }],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Site settings' }),
  },
})
