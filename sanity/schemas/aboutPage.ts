import { defineField, defineType } from 'sanity';
import { featureFields } from './shared';

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({ name: 'intro', type: 'array', of: [{ type: 'text' }], validation: (rule) => rule.required() }),
    defineField({ name: 'mission', type: 'text', rows: 4, validation: (rule) => rule.required() }),
    defineField({ name: 'vision', type: 'text', rows: 4, validation: (rule) => rule.required() }),
    defineField({ name: 'whatWeDo', type: 'array', of: [{ type: 'object', fields: featureFields }] }),
    defineField({ name: 'values', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'audiences', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'join', type: 'array', of: [{ type: 'text' }] })
  ]
});
