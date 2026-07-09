import { defineField } from 'sanity';

export const featureFields = [
  defineField({
    name: 'title',
    type: 'string',
    validation: (rule) => rule.required()
  }),
  defineField({
    name: 'description',
    type: 'text',
    rows: 3,
    validation: (rule) => rule.required()
  })
];
