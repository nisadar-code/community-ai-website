import { defineField, defineType } from 'sanity';

export const blogPage = defineType({
  name: 'blogPage',
  title: 'Blog Page',
  type: 'document',
  fields: [
    defineField({ name: 'heading', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'introduction', type: 'text', rows: 4, validation: (rule) => rule.required() }),
    defineField({ name: 'categories', type: 'array', of: [{ type: 'string' }] })
  ]
});
