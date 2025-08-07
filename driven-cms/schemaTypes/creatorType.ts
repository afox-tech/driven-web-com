import {defineType, defineField} from 'sanity';

export const creatorType = defineType({
  name: 'creator',
  title: 'Creator',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'thumb',
      title: 'Thumb',
      type: 'image',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'bioShort',
      title: 'Bio Short',
      type: 'text',
    }),
    defineField({
      name: 'bioLong',
      title: 'Bio Long',
      type: 'text',
    }),
    defineField({
      name: 'shows',
      title: 'Shows',
      type: 'array',

      of: [
        {
          type: 'reference',
          to: [{type: 'show'}],
        },
      ],
    }),
    defineField({
      name: 'socialID',
      title: 'Social ID',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
        slugify: (input) =>
          input
            .toLowerCase()
            .replace(/\s+/g, '-')
            .slice(0, 96)
            .replace(/[^a-z0-9-]/g, ''),
      },
      validation: (Rule) => Rule.required(),
    }),
  ],
});
