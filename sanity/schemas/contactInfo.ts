import { defineField, defineType } from 'sanity';

export const contactInfo = defineType({
  name: 'contactInfo',
  title: 'Contact Information',
  type: 'document',
  fields: [
    defineField({ name: 'email', type: 'email', validation: (rule) => rule.required() }),
    defineField({ name: 'partnership', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'volunteer', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'speaking', type: 'string', validation: (rule) => rule.required() })
  ]
});
