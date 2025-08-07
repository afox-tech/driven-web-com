import {defineType, defineField} from 'sanity';

export const faqType = defineField({
  name: 'faq',
  title: 'FAQ',
  type: 'array',
  validation: (Rule) => Rule.required(),
  of: [
    {
      type: 'object',
      fields: [
        defineField({
          name: 'question',
          title: 'Question',
          type: 'string',
          validation: (Rule) => Rule.required(),
        }),
        defineField({
          name: 'answer',
          title: 'Answer',
          type: 'text',
          validation: (Rule) => Rule.required(),
        }),
      ],
    },
  ],
});
