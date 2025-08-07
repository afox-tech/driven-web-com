import {defineType, defineField} from 'sanity';

export const carouselPanelType = defineType({
  name: 'carouselPanel',
  title: 'Carousel Panel',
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
      title: 'Carousel Video',
      name: 'carouselVideo',
      type: 'file',
      validation: (Rule) => Rule.required().assetRequired(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'link',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
  },
});
