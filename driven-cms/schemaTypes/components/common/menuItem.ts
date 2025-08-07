import {defineType, defineField} from 'sanity';

export const menuItemType = defineType({
  name: 'menuItem',
  title: 'Menu Item',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'linkedItems',
      title: 'Linked Items',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{type: 'creator'}, {type: 'show'}],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
});
