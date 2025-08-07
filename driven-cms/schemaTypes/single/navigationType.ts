import {defineField} from 'sanity';

export const navigationType = {
  name: 'navigation',
  title: 'Navigation',
  type: 'document',
  options: {
    singleton: true,
  },
  fields: [
    defineField({
      name: 'homeItem',
      title: 'Home Link',
      type: 'link',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'menuItems',
      title: 'Menu Items',
      type: 'array',
      of: [{type: 'menuItem'}],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Links',
      type: 'array',
      of: [{type: 'iconLink'}],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: {
      title: 'homeItem.text',
      media: 'hero.image',
    },
  },
};
