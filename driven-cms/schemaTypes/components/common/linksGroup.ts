import {defineType, defineField} from 'sanity';

export const linksGroupType = defineType({
  name: 'linksGroup',
  title: 'Links Group',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'links',
      title: 'Links',
      type: 'array',
      of: [{type: 'link'}],
    }),
  ],
});
