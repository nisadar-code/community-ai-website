import { defineField, defineType } from 'sanity';
import { featureFields } from './shared';

export const homePage = defineType({
  name: 'homePage',
  title: 'Homepage',
  type: 'document',
  fields: [
    defineField({ name: 'headline', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'subheading', type: 'text', rows: 4, validation: (rule) => rule.required() }),
    defineField({
      name: 'features',
      type: 'array',
      of: [{ type: 'object', fields: featureFields }],
      validation: (rule) => rule.min(3).required()
    }),
    defineField({ name: 'cta', title: 'Call to action', type: 'text', rows: 3, validation: (rule) => rule.required() })
  ]
});
