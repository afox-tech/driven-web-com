export const footerType = {
  name: 'footer',
  title: 'Footer',
  type: 'document',
  options: {
    singleton: true,
  },
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'link',
      title: 'Link',
      type: 'link',
    },
    {
      name: 'leftLinks',
      title: 'Left Links',
      type: 'linksGroup',
    },
    {
      name: 'rightLinks',
      title: 'Right Links',
      type: 'linksGroup',
    },
  ],
};
