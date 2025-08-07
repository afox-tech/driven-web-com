import {defineType, defineField} from 'sanity';

export const featuredCreatorsType = defineType({
  name: 'featuredCreators',
  title: 'Featured Creators',
  type: 'object',
  validation: (Rule) => Rule.required(),
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'emphasisText',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'link',
    }),
    defineField({
      name: 'creators',
      title: 'Creators',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{type: 'creator'}],
        },
      ],
      validation: (Rule) => Rule.required(),
    }),
  ],
});
