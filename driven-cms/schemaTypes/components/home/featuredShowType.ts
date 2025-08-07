import {defineField, defineType} from 'sanity';

export const featuredShowType = defineType({
  name: 'featuredShow',
  title: 'Featured Show',
  type: 'object',
  validation: (Rule) => Rule.required(),
  fields: [
    defineField({
      name: 'backgroundImage',
      title: 'Background Image',
      type: 'image',
      validation: (Rule) => Rule.required(),
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'emphasisText',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'show',
      title: 'Show',
      type: 'reference',
      to: [{type: 'show'}],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'description',
      media: 'backgroundImage',
    },
    prepare({title, media}) {
      return {
        title: 'Featured Series',
        subtitle: title,
        media,
      };
    },
  },
});
