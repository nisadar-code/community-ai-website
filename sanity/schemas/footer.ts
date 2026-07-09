import { defineField, defineType } from 'sanity';

export const footer = defineType({
  name: 'footer',
  title: 'Footer',
  type: 'document',
  fields: [
    defineField({ name: 'tagline', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'newsletterHeading', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'newsletterText', type: 'text', rows: 2, validation: (rule) => rule.required() })
  ]
});
