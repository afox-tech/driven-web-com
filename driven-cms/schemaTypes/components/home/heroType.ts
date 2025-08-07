import {defineType, defineField} from 'sanity';

export const heroType = defineType({
  name: 'hero',
  title: 'Hero',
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
      validation: (Rule) => Rule.max(500).required(),
    }),
    defineField({
      title: 'Background Video',
      name: 'backgroundVideo',
      type: 'file',
      validation: (Rule) => Rule.required().assetRequired(),
    }),
    defineField({
      title: 'Hero Video',
      name: 'heroVideo',
      type: 'file',
      validation: (Rule) => Rule.required().assetRequired(),
    }),
    defineField({
      name: 'signupLink',
      title: 'Signup Link',
      type: 'link',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'watchLink',
      title: 'Watch Link',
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
