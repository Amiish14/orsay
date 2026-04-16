import { defineType, defineField } from 'sanity'

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({ name: 'quote', type: 'text', validation: (r) => r.required() }),
    defineField({ name: 'authorName', type: 'string' }),
    defineField({ name: 'authorTitle', type: 'string' }),
    defineField({ name: 'authorCompany', type: 'string' }),
    defineField({
      name: 'caseStudy',
      type: 'reference',
      to: [{ type: 'caseStudy' }],
    }),
  ],
})
