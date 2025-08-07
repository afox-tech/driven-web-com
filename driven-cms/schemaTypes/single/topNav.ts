export const topNavType = {
  name: 'topNav',
  title: 'Top Nav',
  type: 'document',
  options: {
    singleton: true,
  },
  fields: [
    {
      name: 'links',
      title: 'Links',
      type: 'array',
      of: [{type: 'link'}],
    },
  ],
  preview: {
    select: {
      title: 'links.0.text',
    },
  },
};
